import { NormalizedCustodySnapshotSchema, type Booking, type Charge } from "@jail-atlas/domain";
import { load } from "cheerio/slim";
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

export const ATHENS_CLARKE_COUNTY_GA_ADAPTER_KEY =
  "athens-clarke-county-ga-current-roster" as const;
export const ATHENS_CLARKE_COUNTY_GA_CURRENT_SOURCE_URL =
  "https://enigma.accgov.com/photo/jailcurrent.asp" as const;
export const ATHENS_CLARKE_COUNTY_GA_SOURCE_HOST = "enigma.accgov.com" as const;
export const ATHENS_CLARKE_COUNTY_GA_PARSER_VERSION = "1.0.0" as const;

const MAX_RECORDS = 3_000;
const MAX_PAGE_BYTES = 3_000_000;
// The Clarke County Jail holds several hundred people; a list far below that means a broken page.
const MIN_RECORDS = 100;
const MAX_SHARE_WITHOUT_CHARGES = 0.1;
const EXPECTED_COLUMNS = [
  "MID#",
  "NAME",
  "SEX",
  "RACE",
  "BOOKING DATE",
  "CHARGE",
  "BOND AMOUNT",
  "CASE NUMBER",
  "POLICE CASE#",
  "YEAR OF BIRTH"
] as const;
// The list prints each person's first charge only, and says so in its heading.
const FIRST_CHARGE_ONLY = "CURRENT PRISONER LISTING-DISPLAYS FIRST CHARGE ONLY";
const BOOKING_LINK = /detailsNEW\.asp\?[^"']*\bbid=([0-9-]{6,20})/;
// Many charges end with a case or warrant number ("ARMED ROBBERY - SU26CR0106",
// "... W/IN 1,000 FT OF SCHOOLS - GA029015J"). It is dropped; an ending such as "- 1ST OFFENSE"
// has a space and stays. A parole serial number ("PAROLE VIOLATION - SERIAL NO. 123456") is
// dropped the same way.
const CASE_NUMBER_SUFFIX = /\s+-\s+(?:SERIAL NO\. \d{3,10}|(?=(?:[A-Z-]*\d){3})[A-Z0-9-]{6,20})$/;

const AthensRecordSchema = z.object({
  bookingKey: z.string().regex(/^[0-9-]{6,20}$/),
  displayName: z.string().trim().min(2).max(250),
  charges: z.array(z.string().trim().min(1).max(1_000)).max(1)
});
const AthensRosterSchema = z.object({
  records: z.array(AthensRecordSchema).min(MIN_RECORDS).max(MAX_RECORDS)
});

export type AthensRoster = z.infer<typeof AthensRosterSchema>;
export type AthensRosterFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type AthensRosterIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge",
  sourceKey: string
) => string;

export interface AthensRosterAdapterOptions {
  readonly fetch: AthensRosterFetch;
  readonly facilityId: string;
  readonly createId: AthensRosterIdFactory;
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
    publicMessage: "The approved Athens-Clarke County jail list could not be processed safely.",
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `ATHENS_CLARKE_COUNTY_GA_${code}`.slice(0, 100)
  };
}

export function formatAthensCharge(value: string): string {
  const text = normalizeText(value);
  const stripped = text.replace(CASE_NUMBER_SUFFIX, "");
  return stripped.length > 0 ? stripped : text;
}

/**
 * Reads the Clarke County Sheriff's current prisoner listing: one table row per person with the
 * first charge only. ID numbers, sex, race, booking dates, bonds, case numbers, and years of birth
 * are read past and never kept.
 */
export function parseAthensRosterHtml(html: string): AthensRoster {
  if (!/<\/TABLE>\s*$/i.test(html)) throw new Error("RESPONSE_TRUNCATED");
  if (!html.includes("Athens-Clarke County")) throw new Error("SOURCE_IDENTITY_MISMATCH");
  const $ = load(html);
  if (!normalizeText($("header").text()).includes(FIRST_CHARGE_ONLY)) {
    throw new Error("LIST_HEADING_CHANGED");
  }
  const headers = $("th")
    .toArray()
    .map((cell) => normalizeText($(cell).text()));
  if (JSON.stringify(headers) !== JSON.stringify(EXPECTED_COLUMNS)) {
    throw new Error("ROSTER_COLUMNS_CHANGED");
  }

  const seen = new Set<string>();
  const records: AthensRoster["records"] = [];
  $("tr").each((_index, row) => {
    const cells = $(row).children("td");
    if (cells.length === 0) return;
    if (cells.length !== EXPECTED_COLUMNS.length) throw new Error("ROW_STRUCTURE_CHANGED");
    const link = cells.eq(1).find("a").attr("href") ?? "";
    const bookingKey = link.match(BOOKING_LINK)?.[1];
    if (!bookingKey) throw new Error("BOOKING_LINK_MISSING");
    if (seen.has(bookingKey)) throw new Error("DUPLICATE_BOOKING");
    seen.add(bookingKey);
    const displayName = normalizeText(cells.eq(1).text());
    if (!/^[^,]+, ?\S/.test(displayName)) throw new Error("NAME_UNREADABLE");
    const charge = formatAthensCharge(cells.eq(5).text());
    records.push(
      AthensRecordSchema.parse({ bookingKey, displayName, charges: charge ? [charge] : [] })
    );
  });
  const withoutCharges = records.filter((record) => record.charges.length === 0).length;
  if (withoutCharges > records.length * MAX_SHARE_WITHOUT_CHARGES) {
    throw new Error("CHARGES_MISSING");
  }
  return AthensRosterSchema.parse({ records });
}

async function requestRoster(
  options: AthensRosterAdapterOptions,
  context: AdapterContext
): Promise<AthensRoster> {
  if (context.source.sourceUrl !== ATHENS_CLARKE_COUNTY_GA_CURRENT_SOURCE_URL) {
    throw new Error("SOURCE_URL_MISMATCH");
  }
  const response = await options.fetch(ATHENS_CLARKE_COUNTY_GA_CURRENT_SOURCE_URL, {
    method: "GET",
    redirect: "error",
    signal: context.signal,
    headers: { accept: "text/html", "accept-encoding": "identity" }
  });
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  const html = await response.text();
  if (!html || html.length > MAX_PAGE_BYTES) throw new Error("RESPONSE_SIZE");
  return parseAthensRosterHtml(html);
}

export function createAthensClarkeCountyGaSourceAdapter(
  options: AthensRosterAdapterOptions
): SourceAdapter<AthensRoster, AthensRoster, AthensRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  return {
    key: ATHENS_CLARKE_COUNTY_GA_ADAPTER_KEY,
    adapterVersion: "1.0.0",
    parserVersion: ATHENS_CLARKE_COUNTY_GA_PARSER_VERSION,
    async fetch(context): Promise<FetchResult<AthensRoster>> {
      try {
        return { ok: true, value: await requestRoster(options, context) };
      } catch (error) {
        return { ok: false, failure: classify(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<AthensRoster>> {
      const result = AthensRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<AthensRoster>> {
      const result = AthensRosterSchema.safeParse(payload);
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
          const bookingId = options.createId("booking", record.bookingKey);
          const charges: Charge[] = record.charges.map((description, sequence) => ({
            id: options.createId("charge", `${record.bookingKey}|${sequence}|${description}`),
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
              id: options.createId("person", record.bookingKey),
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
