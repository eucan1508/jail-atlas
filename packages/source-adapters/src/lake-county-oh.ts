import { NormalizedCustodySnapshotSchema, type Booking, type Charge } from "@jail-atlas/domain";
import { z } from "zod";

import type {
  AdapterContext,
  AdapterStage,
  EmptyResultInterpretation,
  FailureClassification,
  FetchResult,
  NormalizationResult,
  ParseResult,
  SourceAdapter,
  SourceHealth,
  ValidationResult
} from "./contracts.js";
import {
  extractPdfTextPages,
  readingOrder,
  type PdfTextExtractor,
  type PdfTextItem,
  type PdfTextPage
} from "./pdf-text.js";

export const LAKE_COUNTY_OH_ADAPTER_KEY = "lake-county-oh-current-roster" as const;
// The Sheriff's Jail Roster page embeds this folder; each day's report is a dated PDF in it.
export const LAKE_COUNTY_OH_CURRENT_SOURCE_URL =
  "https://webapps.lakecountyohio.gov/JailRoster/JailRosterFiles/" as const;
export const LAKE_COUNTY_OH_SOURCE_HOST = "webapps.lakecountyohio.gov" as const;
export const LAKE_COUNTY_OH_PARSER_VERSION = "1.0.0" as const;

const SOURCE_ORIGIN = "https://webapps.lakecountyohio.gov";
const MAX_RECORDS = 1_500;
const MAX_LISTING_BYTES = 200_000;
// The daily report carries a photo of each person and runs about 20 MB.
const MAX_PDF_BYTES = 40_000_000;
// The facility holds a few hundred people; a report far below that means a broken file.
const MIN_RECORDS = 100;
// A report printed longer ago than this is stale.
const MAX_AGE_DAYS = 2;
// Column positions, in PDF points from the left edge, with some slack.
const NAME_X = 23;
const AGE_GROUP_X = 207;
const BOOKING_X = 243;
const CHARGE_X = 327;
// The booked and release times start here; the charge column runs up to it.
const TIMES_X = 625;
const COLUMN_SLACK = 6;
// Everything above this line on a page is the report header.
const HEADER_BOTTOM_Y = 500;

const REPORT_TITLE = "Daily In Custody Report w/ Picture";
const FACILITY_TITLE = "Lake County Adult Detention Facility";
const PRINTED_AT = /^(\d{1,2})\/(\d{1,2})\/(\d{4}) \d{1,2}:\d{2} [AP]M$/;
const DAILY_REPORT_LINK =
  /HREF="\/JailRoster\/JailRosterFiles\/(\d{4}-\d{2}-\d{2})_PICTURE\.pdf"/gi;
const BOOKING_NUMBER = /^\d{10}$/;
// Each charge reads "OFFENSE [level]/ court status/ docket/ $bond/ bond type/ status", and long
// ones wrap onto the next lines: "FELONIOUS ASSAULT F/ IL/ 26CRA2631/ $5,085.00/ CASS/ ACTI". The
// docket, bond, bond type, and status can each be blank.
const CHARGE_ENTRY =
  /\s*(\S.*?)\s?\/ [A-Z]{1,6}\/ [A-Z0-9-]*\/ (?:\$[\d,]+\.\d{2})?\/ [A-Z0-9/]{0,6}?\/(?: (?:ACTI|INAC|POST))?(?= |$)/y;
const LEVEL_SUFFIX = / ([FM])$/;

const ChargeSchema = z.object({ description: z.string().trim().min(2).max(400) });
const LakeRecordSchema = z.object({
  key: z.string().regex(/^\d{10}$/),
  displayName: z.string().trim().min(2).max(250),
  charges: z.array(ChargeSchema).max(200)
});
const LakeRosterSchema = z.object({
  records: z.array(LakeRecordSchema).min(MIN_RECORDS).max(MAX_RECORDS)
});

export type LakeRoster = z.infer<typeof LakeRosterSchema>;
export type LakeRosterFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type LakeRosterIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge",
  sourceKey: string
) => string;

export interface LakeRosterAdapterOptions {
  readonly fetch: LakeRosterFetch;
  readonly facilityId: string;
  readonly createId: LakeRosterIdFactory;
  readonly extractPdfPages?: PdfTextExtractor;
  readonly nowMs?: () => number;
}

function classify(
  context: AdapterContext,
  stage: AdapterStage,
  error: unknown
): FailureClassification {
  const code =
    error instanceof Error ? error.message.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 80) : "UNKNOWN";
  return {
    stage,
    classification: stage === "fetch" || stage === "health_check" ? "network" : "parser",
    publicMessage: "The approved Lake County jail report could not be processed safely.",
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `LAKE_COUNTY_OH_${code}`.slice(0, 100)
  };
}

function inColumn(item: PdfTextItem, column: number): boolean {
  return Math.abs(item.x - column) <= COLUMN_SLACK;
}

function ageDays(requestedAt: string, year: number, month: number, day: number): number {
  return (Date.parse(requestedAt) - Date.UTC(year, month - 1, day)) / 86_400_000;
}

/**
 * Splits a person's joined charge column into its charges. Every part of the text must belong to a
 * charge, so a changed layout fails instead of dropping or merging charges.
 */
export function parseLakeCharges(text: string): { description: string }[] {
  const charges: { description: string }[] = [];
  const source = text.trim();
  CHARGE_ENTRY.lastIndex = 0;
  while (CHARGE_ENTRY.lastIndex < source.length) {
    const start = CHARGE_ENTRY.lastIndex;
    const match = CHARGE_ENTRY.exec(source);
    if (!match || match.index !== start) throw new Error("CHARGE_UNREADABLE");
    // A level letter after the offense ("FELONIOUS ASSAULT F") is spelled out.
    // Some titles use an underscore as a dash, and some end with an empty subtitle ("...;").
    const description = match[1]!
      .trim()
      .replace(/ _ /g, " - ")
      .replace(/\s*;$/, "")
      .replace(LEVEL_SUFFIX, (_, level: string) =>
        level === "F" ? " (Felony)" : " (Misdemeanor)"
      );
    if (!/[A-Za-z]{3}/.test(description)) throw new Error("CHARGE_UNREADABLE");
    charges.push(ChargeSchema.parse({ description }));
  }
  return charges;
}

/** Joins text runs into lines (runs within 3 points of each other share a line), top to bottom. */
function joinLines(items: readonly PdfTextItem[]): string {
  const lines: PdfTextItem[][] = [];
  for (const item of [...items].sort((a, b) => b.y - a.y)) {
    const line = lines.at(-1);
    if (line && Math.abs(line[0]!.y - item.y) <= 3) line.push(item);
    else lines.push([item]);
  }
  return lines
    .map((line) =>
      line
        .sort((a, b) => a.x - b.x)
        .map((item) => item.text)
        .join(" ")
    )
    .join(" ");
}

/** Picks the newest daily report named in the folder listing. */
export function latestLakeReportDate(listing: string): string {
  const dates = [...listing.matchAll(DAILY_REPORT_LINK)].map((match) => match[1]!).sort();
  const latest = dates.at(-1);
  if (!latest) throw new Error("DAILY_REPORT_MISSING");
  return latest;
}

/**
 * Reads the Daily In Custody Report: everyone held in the Lake County Adult Detention Facility with
 * every charge. Juveniles are left out. Booking numbers are used only to tell people apart; birth
 * dates, race, sex, holding agencies, courts, dockets, bonds, booking and release times, days in
 * custody, and photos are read past and never kept.
 */
export function parseLakeReportPages(
  pages: readonly PdfTextPage[],
  requestedAt: string
): LakeRoster {
  if (pages.length === 0) throw new Error("PDF_EMPTY");
  type Person = {
    key: string;
    ageGroup: string | null;
    names: string[];
    charges: PdfTextItem[];
  };
  const people: Person[] = [];
  pages.forEach((page, index) => {
    const texts = page.map((item) => item.text);
    if (!texts.includes(REPORT_TITLE) || !texts.includes(FACILITY_TITLE)) {
      throw new Error("SOURCE_IDENTITY_MISMATCH");
    }
    // Every page is numbered "Page N" in order; a gap means a damaged report.
    if (!texts.includes(`Page ${index + 1}`)) throw new Error("PAGE_NUMBERS_BROKEN");
    if (index === 0) {
      const printed = texts.map((text) => text.match(PRINTED_AT)).find(Boolean);
      if (!printed) throw new Error("PRINT_DATE_MISSING");
      const age = ageDays(requestedAt, Number(printed[3]), Number(printed[1]), Number(printed[2]));
      if (!(age < MAX_AGE_DAYS + 1) || age < -1) throw new Error("REPORT_STALE");
    }
    const body = readingOrder(page).filter((item) => item.y < HEADER_BOTTOM_Y && item.y > 40);
    // Each row starts at its booking number; the name and first charge sit a point or two higher.
    const rows = body
      .filter((item) => inColumn(item, BOOKING_X) && BOOKING_NUMBER.test(item.text))
      .map((item) => {
        if (people.length >= MAX_RECORDS) throw new Error("TOO_MANY_RECORDS");
        const person: Person = { key: item.text, ageGroup: null, names: [], charges: [] };
        people.push(person);
        return { top: item.y + 3, person };
      });
    const carried = people.at(-(rows.length + 1));
    for (const item of body) {
      if (inColumn(item, BOOKING_X) && BOOKING_NUMBER.test(item.text)) continue;
      // The row an item belongs to is the lowest one starting above it; text above the page's
      // first row continues the last row of the previous page.
      const person = rows.filter((row) => row.top >= item.y).at(-1)?.person ?? carried;
      if (inColumn(item, NAME_X)) {
        if (!person) throw new Error("ROW_WITHOUT_BOOKING");
        if (item.text !== "DOB") person.names.push(item.text);
      } else if (item.x >= CHARGE_X - COLUMN_SLACK && item.x < TIMES_X) {
        if (!person) throw new Error("ROW_WITHOUT_BOOKING");
        // Keep each page's lines apart from the next page's.
        person.charges.push({ ...item, y: item.y - index * 10_000 });
      } else if (person && inColumn(item, AGE_GROUP_X) && /^[AJ]$/.test(item.text)) {
        if (person.ageGroup !== null) throw new Error("AGE_GROUP_REPEATED");
        person.ageGroup = item.text;
      }
    }
  });

  const seen = new Set<string>();
  const records: LakeRoster["records"] = [];
  for (const person of people) {
    if (seen.has(person.key)) throw new Error("DUPLICATE_BOOKING");
    seen.add(person.key);
    if (person.ageGroup === null) throw new Error("AGE_GROUP_MISSING");
    // Juveniles held at the facility are left out.
    if (person.ageGroup === "J") continue;
    const displayName = person.names.join(" ").replace(/\s+/g, " ").trim();
    if (!/^[^,]+, ?\S/.test(displayName)) throw new Error("NAME_UNREADABLE");
    const charges = parseLakeCharges(joinLines(person.charges));
    records.push(LakeRecordSchema.parse({ key: person.key, displayName, charges }));
  }
  // A fresh booking can show before its charges are entered; many mean the report broke.
  const withoutCharges = records.filter((record) => record.charges.length === 0).length;
  if (withoutCharges > Math.max(2, records.length * 0.1)) throw new Error("CHARGES_MISSING");
  return LakeRosterSchema.parse({ records });
}

async function requestRoster(
  options: LakeRosterAdapterOptions,
  context: AdapterContext
): Promise<LakeRoster> {
  if (context.source.sourceUrl !== LAKE_COUNTY_OH_CURRENT_SOURCE_URL) {
    throw new Error("SOURCE_URL_MISMATCH");
  }
  const listing = await options.fetch(LAKE_COUNTY_OH_CURRENT_SOURCE_URL, {
    method: "GET",
    redirect: "error",
    signal: context.signal,
    headers: { accept: "text/html", "accept-encoding": "identity" }
  });
  if (!listing.ok) throw new Error(`HTTP_${listing.status}`);
  const html = await listing.text();
  if (!html || html.length > MAX_LISTING_BYTES) throw new Error("LISTING_SIZE");
  const date = latestLakeReportDate(html);
  const [year, month, day] = date.split("-").map(Number) as [number, number, number];
  const age = ageDays(context.requestedAt, year, month, day);
  if (!(age < MAX_AGE_DAYS + 1) || age < -1) throw new Error("REPORT_STALE");
  const response = await options.fetch(
    `${SOURCE_ORIGIN}/JailRoster/JailRosterFiles/${date}_PICTURE.pdf`,
    {
      method: "GET",
      redirect: "error",
      signal: context.signal,
      headers: { accept: "application/pdf", "accept-encoding": "identity" }
    }
  );
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  const declared = Number(response.headers.get("content-length") ?? "0");
  if (declared > MAX_PDF_BYTES) throw new Error("RESPONSE_SIZE");
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_PDF_BYTES) throw new Error("RESPONSE_SIZE");
  if (new TextDecoder().decode(bytes.subarray(0, 5)) !== "%PDF-") throw new Error("NOT_A_PDF");
  const pages = await (options.extractPdfPages ?? extractPdfTextPages)(bytes);
  return parseLakeReportPages(pages, context.requestedAt);
}

export function createLakeCountyOhSourceAdapter(
  options: LakeRosterAdapterOptions
): SourceAdapter<LakeRoster, LakeRoster, LakeRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  return {
    key: LAKE_COUNTY_OH_ADAPTER_KEY,
    adapterVersion: "1.0.0",
    parserVersion: LAKE_COUNTY_OH_PARSER_VERSION,
    async fetch(context): Promise<FetchResult<LakeRoster>> {
      try {
        return { ok: true, value: await requestRoster(options, context) };
      } catch (error) {
        return { ok: false, failure: classify(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<LakeRoster>> {
      const result = LakeRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<LakeRoster>> {
      const result = LakeRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "parse", result.error) }
      );
    },
    interpretEmptyResult(payload): Promise<EmptyResultInterpretation> {
      // The schema refuses a near-empty list, so a valid payload is never empty.
      return Promise.resolve({ kind: "not_empty", recordCount: payload.records.length });
    },
    normalize(payload, emptyResult, context): Promise<NormalizationResult> {
      try {
        const snapshotId = options.createId("snapshot", `${context.source.id}|${context.runId}`);
        const bookings: Booking[] = payload.records.map((record, sourceOrder) => {
          const bookingId = options.createId("booking", record.key);
          const charges: Charge[] = record.charges.map((charge, sequence) => ({
            id: options.createId("charge", `${record.key}|${sequence}|${charge.description}`),
            bookingId,
            sequence,
            description: charge.description,
            sourceLabel: "Charge",
            statuteCode: null,
            disposition: null
          }));
          return {
            id: bookingId,
            snapshotId,
            person: {
              id: options.createId("person", record.key),
              snapshotId,
              displayName: record.displayName,
              sourceDisplayText: record.displayName
            },
            bookingIdentifier: null,
            custodyScope: "current_custody" as const,
            bookedAt: null,
            releasedAt: null,
            facilityId: options.facilityId,
            charges,
            bondEntries: [],
            sourceOrder
          };
        });
        return Promise.resolve({
          ok: true,
          value: NormalizedCustodySnapshotSchema.parse({
            id: snapshotId,
            sourceId: context.source.id,
            ingestRunId: context.runId,
            capturedAt: context.requestedAt,
            sourceLastUpdatedAt: null,
            custodyScope: "current_custody",
            recordCount: bookings.length,
            validEmptyResult: emptyResult.kind === "valid_empty",
            stale: false,
            expiresAt: null,
            bookings
          })
        });
      } catch (error) {
        return Promise.resolve({ ok: false, failure: classify(context, "normalize", error) });
      }
    },
    async healthCheck(context): Promise<SourceHealth> {
      const started = nowMs();
      try {
        await requestRoster(options, context);
        return {
          status: "healthy",
          checkedAt: context.requestedAt,
          latencyMs: Math.max(0, nowMs() - started),
          failure: null
        };
      } catch (error) {
        return {
          status: "unavailable",
          checkedAt: context.requestedAt,
          latencyMs: Math.max(0, nowMs() - started),
          failure: classify(context, "health_check", error)
        };
      }
    },
    classifyFailure(error, stage, context) {
      return classify(context, stage, error);
    }
  };
}
