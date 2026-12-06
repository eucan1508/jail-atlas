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

export const CLERMONT_COUNTY_OH_ADAPTER_KEY = "clermont-county-oh-current-roster" as const;
export const CLERMONT_COUNTY_OH_CURRENT_SOURCE_URL =
  "https://clermontsheriff.org/jail-inmate-search" as const;
export const CLERMONT_COUNTY_OH_SOURCE_HOST = "clermontsheriff.org" as const;
export const CLERMONT_COUNTY_OH_PARSER_VERSION = "1.0.0" as const;

const MAX_RECORDS = 1_500;
const MAX_PAGE_BYTES = 3_000_000;
// The jail holds a few hundred people; a list far below that means a broken page.
const MIN_RECORDS = 100;
// The charge line is a fixed-width code column of 21 characters, then the offense.
const CODE_WIDTH = 21;

// "<h5>Doe, Jane Q - <a role="button" ... href="#tableHide12">Details"
const PERSON_HEADING = /<h5>([^<]{2,250}?) - <a role="button"[^>]*href="#tableHide\d+"/g;
// The first row of the "Inmate Information" table: DOB, sex, booking number, booking date.
const BOOKING_NUMBER =
  /<h5>Inmate Information<\/h5>[\s\S]*?<tbody>\s*<tr>\s*<td>[^<]*<\/td>\s*<td>[^<]*<\/td>\s*<td>\s*(\d{4,12})\s*<\/td>/;
// "<td style="border:0;" colspan="5"><b>7</b> - 2921.33              Resisting Arrest</td>"
const CHARGE_CELL = /<td style="border:0;" colspan="5"><b>\d{1,3}<\/b> - ([^<]*)<\/td>/g;
// Ohio Revised Code sections ("2921.33", "2921.331B", "2925.11(C)(1)", "4511.19A1A (1ST/10Y)").
const STATUTE = /^\d{1,4}\.\d{1,4}[\s\S]*$/;

const ChargeSchema = z.object({
  label: z.enum(["Charge", "Hold"]),
  statuteCode: z.string().min(1).max(40).nullable(),
  description: z.string().trim().min(2).max(300)
});
const ClermontRecordSchema = z.object({
  bookingId: z.string().regex(/^\d{4,12}$/),
  displayName: z.string().trim().min(2).max(250),
  charges: z.array(ChargeSchema).min(1).max(200)
});
const ClermontRosterSchema = z.object({
  records: z.array(ClermontRecordSchema).min(MIN_RECORDS).max(MAX_RECORDS)
});

export type ClermontRoster = z.infer<typeof ClermontRosterSchema>;
export type ClermontCharge = z.infer<typeof ChargeSchema>;
export type ClermontRosterFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type ClermontRosterIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge",
  sourceKey: string
) => string;

export interface ClermontRosterAdapterOptions {
  readonly fetch: ClermontRosterFetch;
  readonly facilityId: string;
  readonly createId: ClermontRosterIdFactory;
  readonly nowMs?: () => number;
}

function decodeEntities(value: string): string {
  return value
    .replace(/&#x([0-9a-f]{1,6});/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d{1,7});/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

function normalizeText(value: string): string {
  return decodeEntities(value)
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
    publicMessage: "The approved Clermont County jail list could not be processed safely.",
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `CLERMONT_COUNTY_OH_${code}`.slice(0, 100)
  };
}

/**
 * Reads one charge line: a code column 21 characters wide, then the offense. The code is an Ohio
 * Revised Code section, or a word such as "Holder" for a hold placed by another agency.
 */
export function parseClermontCharge(cell: string): ClermontCharge {
  const line = decodeEntities(cell).replace(/\u00a0/g, " ");
  if (line.length <= CODE_WIDTH || line[CODE_WIDTH - 1] !== " ") {
    throw new Error("CHARGE_UNREADABLE");
  }
  const code = line.slice(0, CODE_WIDTH).replace(/\s+/g, " ").trim();
  // Some offense names use an underscore as a dash ("Domestic Violence _ knowingly").
  const description = normalizeText(line.slice(CODE_WIDTH)).replace(/ _ /g, " - ");
  if (!code || !/[A-Za-z]{2}/.test(description)) throw new Error("CHARGE_UNREADABLE");
  if (/^hold(?:er)?$/i.test(code)) {
    return ChargeSchema.parse({ label: "Hold", statuteCode: null, description });
  }
  if (!STATUTE.test(code)) throw new Error("CHARGE_CODE_UNREADABLE");
  // "2913.02 (A)(1)" and "2913.02(A)(1)" are the same section.
  const statuteCode = code.replace(/ (?=\()/g, "").replace(/\( /g, "(");
  return ChargeSchema.parse({ label: "Charge", statuteCode, description });
}

/**
 * Reads the Sheriff's Jail Inmate Search page, which lists everyone held in the Clermont County Jail
 * with every charge. Birth dates, sex, booking dates, cases, courts, court dates, and bonds are read
 * past and never kept.
 */
export function parseClermontRosterHtml(html: string): ClermontRoster {
  if (!/<\/html>\s*$/i.test(html)) throw new Error("RESPONSE_TRUNCATED");
  if (!html.includes("Clermont County")) throw new Error("SOURCE_IDENTITY_MISMATCH");

  const headings = [...html.matchAll(PERSON_HEADING)];
  if (headings.length > MAX_RECORDS) throw new Error("TOO_MANY_RECORDS");
  const seen = new Set<string>();
  const records: ClermontRoster["records"] = [];
  headings.forEach((heading, index) => {
    const start = heading.index;
    const end = headings[index + 1]?.index ?? html.length;
    const block = html.slice(start, end);
    const displayName = normalizeText(heading[1]!);
    if (!/^[^,]+, ?\S/.test(displayName)) throw new Error("NAME_UNREADABLE");
    const bookingId = block.match(BOOKING_NUMBER)?.[1];
    if (!bookingId) throw new Error("BOOKING_NUMBER_MISSING");
    if (seen.has(bookingId)) throw new Error("DUPLICATE_BOOKING");
    seen.add(bookingId);
    const charges = [...block.matchAll(CHARGE_CELL)].map((match) => parseClermontCharge(match[1]!));
    // Every person on this list is held on at least one charge or hold.
    if (charges.length === 0) throw new Error("CHARGES_MISSING");
    records.push(ClermontRecordSchema.parse({ bookingId, displayName, charges }));
  });
  return ClermontRosterSchema.parse({ records });
}

async function requestRoster(
  options: ClermontRosterAdapterOptions,
  context: AdapterContext
): Promise<ClermontRoster> {
  if (context.source.sourceUrl !== CLERMONT_COUNTY_OH_CURRENT_SOURCE_URL) {
    throw new Error("SOURCE_URL_MISMATCH");
  }
  const response = await options.fetch(CLERMONT_COUNTY_OH_CURRENT_SOURCE_URL, {
    method: "GET",
    redirect: "error",
    signal: context.signal,
    headers: { accept: "text/html", "accept-encoding": "identity" }
  });
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  const html = await response.text();
  if (!html || html.length > MAX_PAGE_BYTES) throw new Error("RESPONSE_SIZE");
  return parseClermontRosterHtml(html);
}

export function createClermontCountyOhSourceAdapter(
  options: ClermontRosterAdapterOptions
): SourceAdapter<ClermontRoster, ClermontRoster, ClermontRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  return {
    key: CLERMONT_COUNTY_OH_ADAPTER_KEY,
    adapterVersion: "1.0.0",
    parserVersion: CLERMONT_COUNTY_OH_PARSER_VERSION,
    async fetch(context): Promise<FetchResult<ClermontRoster>> {
      try {
        return { ok: true, value: await requestRoster(options, context) };
      } catch (error) {
        return { ok: false, failure: classify(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<ClermontRoster>> {
      const result = ClermontRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<ClermontRoster>> {
      const result = ClermontRosterSchema.safeParse(payload);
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
          const charges: Charge[] = record.charges.map((charge, sequence) => ({
            id: options.createId(
              "charge",
              `${record.bookingId}|${sequence}|${charge.statuteCode ?? ""}|${charge.description}`
            ),
            bookingId,
            sequence,
            description: charge.description,
            sourceLabel: charge.label,
            statuteCode: charge.statuteCode,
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
