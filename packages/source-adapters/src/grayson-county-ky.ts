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

export const GRAYSON_COUNTY_KY_ADAPTER_KEY = "grayson-county-ky-current-roster" as const;
export const GRAYSON_COUNTY_KY_CURRENT_SOURCE_URL =
  "https://jms.combinedpublic.net/graysonky/" as const;
export const GRAYSON_COUNTY_KY_SOURCE_HOST = "jms.combinedpublic.net" as const;
export const GRAYSON_COUNTY_KY_PARSER_VERSION = "1.0.0" as const;
// The listing app reads these two files; together they are the whole current list.
const INMATES_URL = `${GRAYSON_COUNTY_KY_CURRENT_SOURCE_URL}data/inmates.csv`;
const CHARGES_URL = `${GRAYSON_COUNTY_KY_CURRENT_SOURCE_URL}data/charges.csv`;

const MAX_RECORDS = 1_500;
const MAX_FILE_BYTES = 1_000_000;
// The detention centers hold several hundred people, most of them state inmates.
const MIN_RECORDS = 200;
// The files are rewritten through the day; older files mean the export stopped.
const MAX_FILE_AGE_MS = 2 * 86_400_000;
// Both files come from one export; a gap between them means a half-written update.
const MAX_FILE_GAP_MS = 60 * 60_000;
const MAX_NEWEST_BOOKING_AGE_DAYS = 4;
const JAIL_TIME_ZONE = "America/Chicago";
const INMATE_HEADER = [
  "InmateID",
  "First",
  "Middle",
  "Last",
  "Height",
  "Weight",
  "Sex",
  "Race",
  "Age",
  "FrontPicture",
  "bookedInDate"
] as const;
const CHARGE_HEADER = [
  "InmateID",
  "OffenseID",
  "Description",
  "BondAmt",
  "Date",
  "Disposition"
] as const;
const BOOKED = /^(\d{2})-(\d{2})-(\d{4})$/;
// A few people can be mid-booking with no charge entered yet.
const MAX_WITHOUT_CHARGES = 5;
// Rows that are not people (no numeric id and no charges) are read past; more means a new layout.
const MAX_IGNORED_ROWS = 2;

const ChargeSchema = z.object({
  description: z.string().trim().min(2).max(300)
});
const GraysonRecordSchema = z.object({
  recordKey: z.string().min(3).max(300),
  displayName: z.string().trim().min(2).max(250),
  charges: z.array(ChargeSchema).max(200)
});
const GraysonRosterSchema = z.object({
  records: z.array(GraysonRecordSchema).min(MIN_RECORDS).max(MAX_RECORDS)
});

export type GraysonRoster = z.infer<typeof GraysonRosterSchema>;
export type GraysonRosterFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type GraysonRosterIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge",
  sourceKey: string
) => string;

export interface GraysonRosterAdapterOptions {
  readonly fetch: GraysonRosterFetch;
  readonly facilityId: string;
  readonly createId: GraysonRosterIdFactory;
  readonly nowMs?: () => number;
}

export interface GraysonRosterFiles {
  readonly inmatesCsv: string;
  readonly chargesCsv: string;
  readonly inmatesLastModified: string | null;
  readonly chargesLastModified: string | null;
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
    publicMessage: "The approved Grayson County jail list could not be processed safely.",
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `GRAYSON_COUNTY_KY_${code}`.slice(0, 100)
  };
}

/** Splits CSV text into rows of cells: quoted cells may hold commas, doubled quotes, or newlines. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  let index = 0;
  const source = text.replace(/^\uFEFF/, "");
  while (index < source.length) {
    const char = source[index]!;
    if (quoted) {
      if (char === '"') {
        if (source[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else {
          quoted = false;
        }
      } else {
        cell += char;
      }
    } else if (char === '"') {
      if (cell !== "") throw new Error("CSV_UNREADABLE");
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && source[index + 1] === "\n") index += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
    index += 1;
  }
  if (quoted) throw new Error("CSV_UNREADABLE");
  if (cell !== "" || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((cells) => !(cells.length === 1 && cells[0]!.trim() === ""));
}

function clean(value: string): string {
  return value
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function dayNumber(year: number, month: number, day: number): number {
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

function localDayNumber(requestedAt: string): number {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: JAIL_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date(requestedAt));
  const part = (type: string): number => Number(parts.find((item) => item.type === type)?.value);
  return dayNumber(part("year"), part("month"), part("day"));
}

function fileTime(value: string | null): number {
  const time = value === null ? Number.NaN : Date.parse(value);
  if (!Number.isFinite(time)) throw new Error("FILE_TIME_MISSING");
  return time;
}

/**
 * Reads the Detention Center's listing files: one row per person in the inmates file and one row
 * per charge in the charges file, joined on the inmate id. Only the name and each charge's text
 * are kept; height, weight, sex, race, age, photos, booking dates, offense codes, bonds, charge
 * dates, and dispositions are read past.
 */
export function parseGraysonRosterFiles(
  files: GraysonRosterFiles,
  requestedAt: string
): GraysonRoster {
  const inmatesTime = fileTime(files.inmatesLastModified);
  const chargesTime = fileTime(files.chargesLastModified);
  if (Math.abs(inmatesTime - chargesTime) > MAX_FILE_GAP_MS) throw new Error("FILES_OUT_OF_STEP");
  const now = Date.parse(requestedAt);
  if (now - Math.min(inmatesTime, chargesTime) > MAX_FILE_AGE_MS) throw new Error("LIST_STALE");

  const inmates = parseCsv(files.inmatesCsv);
  const charges = parseCsv(files.chargesCsv);
  if (inmates.shift()?.join("|") !== INMATE_HEADER.join("|")) throw new Error("COLUMNS_CHANGED");
  if (charges.shift()?.join("|") !== CHARGE_HEADER.join("|")) throw new Error("COLUMNS_CHANGED");

  const chargesById = new Map<string, { description: string }[]>();
  for (const cells of charges) {
    if (cells.length !== CHARGE_HEADER.length) throw new Error("ROW_SHAPE_CHANGED");
    const id = cells[0]!.trim();
    if (!/^\d{1,9}$/.test(id)) throw new Error("CHARGE_WITHOUT_PERSON");
    const description = clean(cells[2]!);
    if (!/[A-Za-z]{2}/.test(description)) throw new Error("CHARGE_UNREADABLE");
    const list = chargesById.get(id) ?? [];
    list.push({ description });
    chargesById.set(id, list);
  }

  const seen = new Set<string>();
  const records: GraysonRoster["records"] = [];
  let ignored = 0;
  let withoutCharges = 0;
  let newestDay = -Infinity;
  for (const cells of inmates) {
    if (cells.length !== INMATE_HEADER.length) throw new Error("ROW_SHAPE_CHANGED");
    const id = cells[0]!.trim();
    if (!/^\d{1,9}$/.test(id)) {
      if (chargesById.has(id)) throw new Error("ROW_SHAPE_CHANGED");
      ignored += 1;
      continue;
    }
    if (seen.has(id)) throw new Error("DUPLICATE_PERSON");
    seen.add(id);
    const first = clean(cells[1]!);
    const middle = clean(cells[2]!);
    const last = clean(cells[3]!);
    if (!/[A-Za-z]/.test(first) || !/[A-Za-z]/.test(last)) throw new Error("NAME_UNREADABLE");
    const booked = cells[10]!.trim().match(BOOKED);
    if (!booked) throw new Error("BOOKING_DATE_UNREADABLE");
    newestDay = Math.max(
      newestDay,
      dayNumber(Number(booked[3]), Number(booked[1]), Number(booked[2]))
    );
    const personCharges = chargesById.get(id) ?? [];
    chargesById.delete(id);
    if (personCharges.length === 0) withoutCharges += 1;
    records.push({
      recordKey: `${id}|${cells[10]!.trim()}`,
      displayName: `${last}, ${first}${middle ? ` ${middle}` : ""}`,
      charges: personCharges
    });
  }
  if (chargesById.size > 0) throw new Error("CHARGE_WITHOUT_PERSON");
  if (ignored > MAX_IGNORED_ROWS) throw new Error("ROW_SHAPE_CHANGED");
  if (withoutCharges > MAX_WITHOUT_CHARGES) throw new Error("CHARGES_MISSING");
  if (records.length > MAX_RECORDS) throw new Error("TOO_MANY_RECORDS");
  const today = localDayNumber(requestedAt);
  if (newestDay > today + 1) throw new Error("BOOKING_DATE_IN_FUTURE");
  if (today - newestDay > MAX_NEWEST_BOOKING_AGE_DAYS) throw new Error("LIST_STALE");
  return GraysonRosterSchema.parse({ records });
}

async function readFile(
  options: GraysonRosterAdapterOptions,
  context: AdapterContext,
  url: string
): Promise<{ text: string; lastModified: string | null }> {
  const response = await options.fetch(url, {
    method: "GET",
    redirect: "error",
    signal: context.signal,
    headers: { accept: "text/csv", "accept-encoding": "identity" }
  });
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  const text = await response.text();
  if (!text || text.length > MAX_FILE_BYTES) throw new Error("RESPONSE_SIZE");
  return { text, lastModified: response.headers.get("last-modified") };
}

async function requestRoster(
  options: GraysonRosterAdapterOptions,
  context: AdapterContext
): Promise<GraysonRoster> {
  if (context.source.sourceUrl !== GRAYSON_COUNTY_KY_CURRENT_SOURCE_URL) {
    throw new Error("SOURCE_URL_MISMATCH");
  }
  const inmates = await readFile(options, context, INMATES_URL);
  const charges = await readFile(options, context, CHARGES_URL);
  return parseGraysonRosterFiles(
    {
      inmatesCsv: inmates.text,
      chargesCsv: charges.text,
      inmatesLastModified: inmates.lastModified,
      chargesLastModified: charges.lastModified
    },
    context.requestedAt
  );
}

export function createGraysonCountyKySourceAdapter(
  options: GraysonRosterAdapterOptions
): SourceAdapter<GraysonRoster, GraysonRoster, GraysonRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  return {
    key: GRAYSON_COUNTY_KY_ADAPTER_KEY,
    adapterVersion: "1.0.0",
    parserVersion: GRAYSON_COUNTY_KY_PARSER_VERSION,
    async fetch(context): Promise<FetchResult<GraysonRoster>> {
      try {
        return { ok: true, value: await requestRoster(options, context) };
      } catch (error) {
        return { ok: false, failure: classify(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<GraysonRoster>> {
      const result = GraysonRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<GraysonRoster>> {
      const result = GraysonRosterSchema.safeParse(payload);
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
          const bookingId = options.createId("booking", record.recordKey);
          const charges: Charge[] = record.charges.map((charge, sequence) => ({
            id: options.createId("charge", `${record.recordKey}|${sequence}|${charge.description}`),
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
              id: options.createId("person", record.recordKey),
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
