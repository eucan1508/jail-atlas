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
  type PdfTextPage
} from "./pdf-text.js";

export const TUSCARAWAS_COUNTY_OH_ADAPTER_KEY = "tuscarawas-county-oh-current-roster" as const;
// The Sheriff's Jail Roster page embeds this PDF through the county site, which redirects here.
export const TUSCARAWAS_COUNTY_OH_CURRENT_SOURCE_URL =
  "https://cms3.revize.com/revize/tuscarawas/_assets_/files/Current_Inmates_list_for_TCSO_Website.pdf" as const;
export const TUSCARAWAS_COUNTY_OH_SOURCE_HOST = "cms3.revize.com" as const;
export const TUSCARAWAS_COUNTY_OH_PARSER_VERSION = "1.0.0" as const;

const MAX_RECORDS = 1_000;
const MAX_PDF_BYTES = 10_000_000;
// The jail holds about 90 people; a list far below that means a broken report.
const MIN_RECORDS = 30;
// The report says when it was printed; one older than this is stale.
const MAX_AGE_DAYS = 2;
// Column positions, in PDF points from the left edge, with some slack.
const NAME_X = 49;
const HOLD_X = 193;
const COLUMN_SLACK = 4;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
] as const;
const REPORT_TITLE = "Website - Current Inmates";
const PRINTED_ON = /^Printed on ([A-Z][a-z]+) (\d{1,2}), (\d{4})$/;
const PAGE_NUMBER = /^Page (\d{1,4}) of (\d{1,4})$/;
const TOTAL_RECORDS = /^Total Records: (\d{1,5})$/;
const BOOKED_AT = /^\d{2}\/\d{2}\/\d{2} \d{2}:\d{2}$/;
// "2903.11A1 - Felonious Assault _ victim seriously harmed", "2925.11 - Possession of Drugs - F5".
// A line that is only a degree ("- M1") or does not start with a section continues the line above.
const CHARGE_START = /^(\d{3,4}\.\d{1,4}[A-Za-z0-9]{0,8}) - (?!(?:[FM]\d|MM|UM)$)(\S.*)$/;
const DEGREE_SUFFIX = / - ([FM][1-5]|MM|UM)$/;

const ChargeSchema = z.object({
  statuteCode: z.string().min(3).max(20),
  description: z.string().trim().min(2).max(400)
});
const TuscarawasRecordSchema = z.object({
  key: z.string().min(3).max(300),
  displayName: z.string().trim().min(2).max(250),
  charges: z.array(ChargeSchema).max(200)
});
const TuscarawasRosterSchema = z.object({
  records: z.array(TuscarawasRecordSchema).min(MIN_RECORDS).max(MAX_RECORDS)
});

export type TuscarawasRoster = z.infer<typeof TuscarawasRosterSchema>;
export type TuscarawasRosterFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type TuscarawasRosterIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge",
  sourceKey: string
) => string;

export interface TuscarawasRosterAdapterOptions {
  readonly fetch: TuscarawasRosterFetch;
  readonly facilityId: string;
  readonly createId: TuscarawasRosterIdFactory;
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
    publicMessage: "The approved Tuscarawas County jail roster could not be processed safely.",
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `TUSCARAWAS_COUNTY_OH_${code}`.slice(0, 100)
  };
}

function inColumn(x: number, column: number): boolean {
  return Math.abs(x - column) <= COLUMN_SLACK;
}

/** Turns a joined hold reason into its Revised Code section and offense. */
export function formatTuscarawasCharge(text: string): z.infer<typeof ChargeSchema> {
  const match = text.match(CHARGE_START);
  if (!match) throw new Error("CHARGE_UNREADABLE");
  // The report uses an underscore as a dash ("Burglary _ trespass") and ends with the degree.
  const description = match[2]!.replace(/ _ /g, " - ").replace(DEGREE_SUFFIX, " ($1)").trim();
  if (!/[A-Za-z]{2}/.test(description)) throw new Error("CHARGE_UNREADABLE");
  return ChargeSchema.parse({ statuteCode: match[1]!, description });
}

/**
 * Reads the Sheriff's "Website - Current Inmates" report: each person in the Tuscarawas County
 * Jail with every hold reason. Booking times are used only to tell people apart; heights, sex,
 * birth dates, and ages are read past and never kept.
 */
export function parseTuscarawasRosterPages(
  pages: readonly PdfTextPage[],
  requestedAt: string
): TuscarawasRoster {
  if (pages.length === 0) throw new Error("PDF_EMPTY");
  const first = pages[0]!.map((item) => item.text);
  if (!first.includes(REPORT_TITLE)) throw new Error("SOURCE_IDENTITY_MISMATCH");
  const printed = first.map((text) => text.match(PRINTED_ON)).find(Boolean);
  const month = printed ? MONTHS.indexOf(printed[1] as (typeof MONTHS)[number]) : -1;
  if (!printed || month < 0) throw new Error("PRINT_DATE_MISSING");
  const ageDays =
    (Date.parse(requestedAt) - Date.UTC(Number(printed[3]), month, Number(printed[2]))) /
    86_400_000;
  if (!(ageDays < MAX_AGE_DAYS + 1) || ageDays < -1) throw new Error("REPORT_STALE");

  type Person = { displayName: string; bookedAt: string | null; lines: string[][] };
  const people: Person[] = [];
  let total: number | null = null;
  pages.forEach((page, index) => {
    // Every page is numbered "Page N of M"; a missing or short page means a cut-off report.
    const numbers = page.map((item) => item.text.match(PAGE_NUMBER)).find(Boolean);
    if (!numbers || Number(numbers[1]) !== index + 1 || Number(numbers[2]) !== pages.length) {
      throw new Error("PAGE_NUMBERS_BROKEN");
    }
    for (const item of readingOrder(page)) {
      if (inColumn(item.x, NAME_X)) {
        if (item.text === REPORT_TITLE) continue;
        // The last page ends with the report's own count ("Total Records: 92").
        const count = item.text.match(TOTAL_RECORDS);
        if (count) {
          total = Number(count[1]);
          continue;
        }
        if (people.length >= MAX_RECORDS) throw new Error("TOO_MANY_RECORDS");
        people.push({ displayName: item.text, bookedAt: null, lines: [] });
        continue;
      }
      if (!inColumn(item.x, HOLD_X)) continue;
      const person = people.at(-1);
      if (!person) throw new Error("HOLD_BEFORE_NAME");
      if (BOOKED_AT.test(item.text) && person.bookedAt === null && person.lines.length === 0) {
        person.bookedAt = item.text;
      } else if (CHARGE_START.test(item.text)) {
        person.lines.push([item.text]);
      } else {
        // A wrapped hold reason continues the one above it.
        const open = person.lines.at(-1);
        if (!open) throw new Error("CONTINUATION_WITHOUT_CHARGE");
        open.push(item.text);
      }
    }
  });

  if (total === null) throw new Error("TOTAL_MISSING");
  if (total !== people.length) throw new Error("ROSTER_COUNT_MISMATCH");
  const seen = new Set<string>();
  const records: TuscarawasRoster["records"] = people.map((person) => {
    if (!/^[^,]+, ?\S/.test(person.displayName)) throw new Error("NAME_UNREADABLE");
    if (!person.bookedAt) throw new Error("BOOKING_TIME_MISSING");
    const key = `${person.displayName}|${person.bookedAt}`;
    if (seen.has(key)) throw new Error("DUPLICATE_BOOKING");
    seen.add(key);
    const charges = person.lines.map((parts) => formatTuscarawasCharge(parts.join(" ")));
    return TuscarawasRecordSchema.parse({ key, displayName: person.displayName, charges });
  });
  // A fresh booking can show before its hold reasons are entered; many mean the report broke.
  const withoutCharges = records.filter((record) => record.charges.length === 0).length;
  if (withoutCharges > Math.max(2, records.length * 0.1)) throw new Error("CHARGES_MISSING");
  return TuscarawasRosterSchema.parse({ records });
}

async function requestRoster(
  options: TuscarawasRosterAdapterOptions,
  context: AdapterContext
): Promise<TuscarawasRoster> {
  if (context.source.sourceUrl !== TUSCARAWAS_COUNTY_OH_CURRENT_SOURCE_URL) {
    throw new Error("SOURCE_URL_MISMATCH");
  }
  const response = await options.fetch(TUSCARAWAS_COUNTY_OH_CURRENT_SOURCE_URL, {
    method: "GET",
    redirect: "error",
    signal: context.signal,
    headers: { accept: "application/pdf", "accept-encoding": "identity" }
  });
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_PDF_BYTES) throw new Error("RESPONSE_SIZE");
  if (new TextDecoder().decode(bytes.subarray(0, 5)) !== "%PDF-") throw new Error("NOT_A_PDF");
  const pages = await (options.extractPdfPages ?? extractPdfTextPages)(bytes);
  return parseTuscarawasRosterPages(pages, context.requestedAt);
}

export function createTuscarawasCountyOhSourceAdapter(
  options: TuscarawasRosterAdapterOptions
): SourceAdapter<TuscarawasRoster, TuscarawasRoster, TuscarawasRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  return {
    key: TUSCARAWAS_COUNTY_OH_ADAPTER_KEY,
    adapterVersion: "1.0.0",
    parserVersion: TUSCARAWAS_COUNTY_OH_PARSER_VERSION,
    async fetch(context): Promise<FetchResult<TuscarawasRoster>> {
      try {
        return { ok: true, value: await requestRoster(options, context) };
      } catch (error) {
        return { ok: false, failure: classify(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<TuscarawasRoster>> {
      const result = TuscarawasRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<TuscarawasRoster>> {
      const result = TuscarawasRosterSchema.safeParse(payload);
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
            id: options.createId(
              "charge",
              `${record.key}|${sequence}|${charge.statuteCode}|${charge.description}`
            ),
            bookingId,
            sequence,
            description: charge.description,
            sourceLabel: "Hold Reason",
            statuteCode: charge.statuteCode,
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
