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

export const CHEROKEE_COUNTY_GA_ADAPTER_KEY = "cherokee-county-ga-current-roster" as const;
export const CHEROKEE_COUNTY_GA_CURRENT_SOURCE_URL =
  "https://sheriff.cherokeecountyga.gov/jaillist/inmate-search-report.php" as const;
export const CHEROKEE_COUNTY_GA_SOURCE_HOST = "sheriff.cherokeecountyga.gov" as const;
export const CHEROKEE_COUNTY_GA_PARSER_VERSION = "1.0.0" as const;

const MAX_RECORDS = 3_000;
const MAX_CHARGES = 20_000;
const MAX_PAGE_BYTES = 3_000_000;
// The Adult Detention Center holds several hundred people; a list far below that means a broken
// page.
const MIN_RECORDS = 100;
const MAX_SHARE_WITHOUT_CHARGES = 0.1;

// The page's own script fills the list from two JSON arrays: one row per person ("json") and one
// per charge ("json2"), joined on the booking ID. Both start with a byte-order mark.
const PEOPLE_ARRAY = /<script>\s*json\s*=\s*\uFEFF?(\[[\s\S]*?\])\s*<\/script>/;
const CHARGES_ARRAY = /<script>\s*json2\s*=\s*\uFEFF?(\[[\s\S]*?\])\s*<\/script>/;
// The page filters the list by this value; it is empty when the whole list is shown.
const NAME_FILTER = /<script>\s*namesearched\s*=\s*"([^"]*)"\s*<\/script>/;
// Each charge ends with its case or warrant number in parentheses ("RAPE (26MW1286)",
// "WILLFUL OBSTRUCTION OF LEO OFFICERS ... - FELONY (CE0146904)"). The number is dropped.
const CASE_NUMBER_SUFFIX = /\s*\((?=[A-Z0-9-]*\d)[A-Z0-9-]{3,20}\)$/;

const PersonRowSchema = z.object({
  InmateId: z.string(),
  BookingId: z.string().regex(/^\d{1,12}$/),
  Name: z.string(),
  BookingDate: z.string(),
  ArrestingAgency: z.string()
});
const ChargeRowSchema = z.object({
  BookingId: z.string().regex(/^\d{1,12}$/),
  Charges: z.string(),
  ChargeAmount: z.number(),
  BondType: z.string()
});

const CherokeeRecordSchema = z.object({
  bookingId: z.string().regex(/^\d{1,12}$/),
  displayName: z.string().trim().min(2).max(250),
  charges: z.array(z.string().trim().min(1).max(1_000)).max(200)
});
const CherokeeRosterSchema = z.object({
  records: z.array(CherokeeRecordSchema).min(MIN_RECORDS).max(MAX_RECORDS)
});

export type CherokeeRoster = z.infer<typeof CherokeeRosterSchema>;
export type CherokeeRosterFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type CherokeeRosterIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge",
  sourceKey: string
) => string;

export interface CherokeeRosterAdapterOptions {
  readonly fetch: CherokeeRosterFetch;
  readonly facilityId: string;
  readonly createId: CherokeeRosterIdFactory;
  readonly nowMs?: () => number;
}

function normalizeText(value: string): string {
  return value
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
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
    publicMessage: "The approved Cherokee County jail list could not be processed safely.",
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `CHEROKEE_COUNTY_GA_${code}`.slice(0, 100)
  };
}

export function formatCherokeeCharge(value: string): string {
  const text = normalizeText(value);
  const stripped = text.replace(CASE_NUMBER_SUFFIX, "");
  return stripped.length > 0 ? stripped : text;
}

function readArray(html: string, pattern: RegExp, missing: string): unknown {
  const match = html.match(pattern);
  if (!match) throw new Error(missing);
  try {
    return JSON.parse(match[1]!) as unknown;
  } catch {
    throw new Error(missing);
  }
}

/**
 * Reads the Sheriff's Jail Inmate List: everyone in the Adult Detention Center with every charge.
 * Inmate IDs, booking dates, arresting agencies, and bond amounts are read past and never kept.
 */
export function parseCherokeeRosterHtml(html: string): CherokeeRoster {
  if (!/<\/html>\s*$/i.test(html)) throw new Error("RESPONSE_TRUNCATED");
  if (!html.includes("Cherokee County")) throw new Error("SOURCE_IDENTITY_MISMATCH");
  const filter = html.match(NAME_FILTER);
  if (!filter) throw new Error("NAME_FILTER_MISSING");
  // Only the page's unfiltered view is the full roster.
  if (filter[1] !== "") throw new Error("LIST_FILTERED");

  const people = z
    .array(PersonRowSchema)
    .max(MAX_RECORDS)
    .safeParse(readArray(html, PEOPLE_ARRAY, "PEOPLE_LIST_MISSING"));
  if (!people.success) throw new Error("PEOPLE_LIST_SHAPE_CHANGED");
  const chargeRows = z
    .array(ChargeRowSchema)
    .max(MAX_CHARGES)
    .safeParse(readArray(html, CHARGES_ARRAY, "CHARGE_LIST_MISSING"));
  if (!chargeRows.success) throw new Error("CHARGE_LIST_SHAPE_CHANGED");

  const chargesByBooking = new Map<string, string[]>();
  for (const row of chargeRows.data) {
    const description = formatCherokeeCharge(row.Charges);
    if (!description) throw new Error("CHARGE_UNREADABLE");
    const list = chargesByBooking.get(row.BookingId) ?? [];
    list.push(description);
    chargesByBooking.set(row.BookingId, list);
  }

  const seen = new Set<string>();
  const records: CherokeeRoster["records"] = [];
  for (const person of people.data) {
    if (seen.has(person.BookingId)) throw new Error("DUPLICATE_BOOKING");
    seen.add(person.BookingId);
    const displayName = normalizeText(person.Name);
    if (!/^[^,]+, ?\S/.test(displayName)) throw new Error("NAME_UNREADABLE");
    records.push(
      CherokeeRecordSchema.parse({
        bookingId: person.BookingId,
        displayName,
        charges: chargesByBooking.get(person.BookingId) ?? []
      })
    );
  }
  // A fresh booking can show before its charges are entered; many mean the list broke.
  const withoutCharges = records.filter((record) => record.charges.length === 0).length;
  if (withoutCharges > records.length * MAX_SHARE_WITHOUT_CHARGES) {
    throw new Error("CHARGES_MISSING");
  }
  return CherokeeRosterSchema.parse({ records });
}

async function requestRoster(
  options: CherokeeRosterAdapterOptions,
  context: AdapterContext
): Promise<CherokeeRoster> {
  if (context.source.sourceUrl !== CHEROKEE_COUNTY_GA_CURRENT_SOURCE_URL) {
    throw new Error("SOURCE_URL_MISMATCH");
  }
  const response = await options.fetch(CHEROKEE_COUNTY_GA_CURRENT_SOURCE_URL, {
    method: "GET",
    redirect: "error",
    signal: context.signal,
    headers: { accept: "text/html", "accept-encoding": "identity" }
  });
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  const html = await response.text();
  if (!html || html.length > MAX_PAGE_BYTES) throw new Error("RESPONSE_SIZE");
  return parseCherokeeRosterHtml(html);
}

export function createCherokeeCountyGaSourceAdapter(
  options: CherokeeRosterAdapterOptions
): SourceAdapter<CherokeeRoster, CherokeeRoster, CherokeeRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  return {
    key: CHEROKEE_COUNTY_GA_ADAPTER_KEY,
    adapterVersion: "1.0.0",
    parserVersion: CHEROKEE_COUNTY_GA_PARSER_VERSION,
    async fetch(context): Promise<FetchResult<CherokeeRoster>> {
      try {
        return { ok: true, value: await requestRoster(options, context) };
      } catch (error) {
        return { ok: false, failure: classify(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<CherokeeRoster>> {
      const result = CherokeeRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<CherokeeRoster>> {
      const result = CherokeeRosterSchema.safeParse(payload);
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
          const bookingId = options.createId("booking", record.bookingId);
          const charges: Charge[] = record.charges.map((description, sequence) => ({
            id: options.createId("charge", `${record.bookingId}|${sequence}|${description}`),
            bookingId,
            sequence,
            description,
            sourceLabel: "Charges",
            statuteCode: null,
            disposition: null
          }));
          return {
            id: bookingId,
            snapshotId,
            person: {
              id: options.createId("person", record.bookingId),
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
