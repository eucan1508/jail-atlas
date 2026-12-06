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

export const LICKING_COUNTY_OH_ADAPTER_KEY = "licking-county-oh-current-roster" as const;
export const LICKING_COUNTY_OH_CURRENT_SOURCE_URL =
  "https://apps.lickingcounty.gov/sheriff/InmateList/" as const;
export const LICKING_COUNTY_OH_SOURCE_HOST = "apps.lickingcounty.gov" as const;
export const LICKING_COUNTY_OH_PARSER_VERSION = "1.0.0" as const;

const MAX_RECORDS = 1_500;
const MAX_PAGE_BYTES = 3_000_000;
// The Justice Center holds a few hundred people; a list far below that means a broken page.
const MIN_RECORDS = 100;
// The list says when it was built ("Data as of 12/6/2026 9:54 AM"); older than this is stale.
const MAX_AGE_DAYS = 2;

const DATA_AS_OF = /Data as of (\d{1,2})\/(\d{1,2})\/(\d{4}) \d{1,2}:\d{2} [AP]M/;
const ROW = /<tr\b[^>]*>([\s\S]*?)<\/tr>/g;
const CELL = /<td\b[^>]*>([\s\S]*?)<\/td>/g;
const NAME_CELL = /<td class="text-bold">([^<]{2,250})<\/td>/;
const BOOKING_NUMBER = /Booking#<\/span>\s*<br \/>\s*(\d{4}-\d{4,10})\s*</;
// Each disposition ends with what it means for custody ("... / AWAIT TRIAL"). A charge whose latest
// disposition ends in "RELEASE" ("NO CHARGES FILED / RELEASE") no longer holds the person.
const RELEASED_DISPOSITION = /\/ RELEASE$/;

const ChargeSchema = z.object({ description: z.string().trim().min(2).max(300) });
const LickingRecordSchema = z.object({
  bookingId: z.string().regex(/^\d{4}-\d{4,10}$/),
  displayName: z.string().trim().min(2).max(250),
  charges: z.array(ChargeSchema).min(1).max(200)
});
const LickingRosterSchema = z.object({
  records: z.array(LickingRecordSchema).min(MIN_RECORDS).max(MAX_RECORDS)
});

export type LickingRoster = z.infer<typeof LickingRosterSchema>;
export type LickingRosterFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type LickingRosterIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge",
  sourceKey: string
) => string;

export interface LickingRosterAdapterOptions {
  readonly fetch: LickingRosterFetch;
  readonly facilityId: string;
  readonly createId: LickingRosterIdFactory;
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

function cellText(value: string): string {
  return decodeEntities(value.replace(/<[^>]*>/g, " "))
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
    publicMessage: "The approved Licking County jail list could not be processed safely.",
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `LICKING_COUNTY_OH_${code}`.slice(0, 100)
  };
}

interface OpenCharge {
  description: string;
  latestDisposition: string;
}

/**
 * Reads the Sheriff's Active Inmate Listing: everyone held in the Licking County Justice Center,
 * each charge with its dispositions. Only charges that still hold the person are kept. Housing,
 * beds, booking dates, arresting agencies, dockets, bonds, and release dates are read past and
 * never kept.
 */
export function parseLickingRosterHtml(html: string, requestedAt: string): LickingRoster {
  if (!/<\/html>\s*$/i.test(html)) throw new Error("RESPONSE_TRUNCATED");
  if (!html.includes("Licking County")) throw new Error("SOURCE_IDENTITY_MISMATCH");
  const asOf = html.match(DATA_AS_OF);
  if (!asOf) throw new Error("DATA_DATE_MISSING");
  const builtMs = Date.UTC(Number(asOf[3]), Number(asOf[1]) - 1, Number(asOf[2]));
  const ageDays = (Date.parse(requestedAt) - builtMs) / 86_400_000;
  if (!(ageDays < MAX_AGE_DAYS + 1) || ageDays < -1) throw new Error("LIST_STALE");

  const people: { bookingId: string; displayName: string; charges: OpenCharge[] }[] = [];
  for (const row of html.matchAll(ROW)) {
    const body = row[1]!;
    const name = body.match(NAME_CELL);
    if (name) {
      if (people.length >= MAX_RECORDS) throw new Error("TOO_MANY_RECORDS");
      const bookingId = body.match(BOOKING_NUMBER)?.[1];
      if (!bookingId) throw new Error("BOOKING_NUMBER_MISSING");
      people.push({ bookingId, displayName: cellText(name[1]!), charges: [] });
      continue;
    }
    const person = people.at(-1);
    if (!person) continue;
    const cells = [...body.matchAll(CELL)].map((cell) => cellText(cell[1]!));
    if (cells.length !== 3) throw new Error("CHARGE_ROW_SHAPE_CHANGED");
    const [, charge, disposition] = cells as [string, string, string];
    if (charge === "Charges" && disposition === "Dispositions") continue;
    if (charge) {
      person.charges.push({ description: charge, latestDisposition: disposition });
    } else {
      // A row with no charge adds a later disposition to the charge above it.
      const open = person.charges.at(-1);
      if (!open) throw new Error("DISPOSITION_WITHOUT_CHARGE");
      if (disposition) open.latestDisposition = disposition;
    }
  }

  const seen = new Set<string>();
  const records: LickingRoster["records"] = people.map((person) => {
    if (seen.has(person.bookingId)) throw new Error("DUPLICATE_BOOKING");
    seen.add(person.bookingId);
    if (!/^[^,]+, ?\S/.test(person.displayName)) throw new Error("NAME_UNREADABLE");
    const charges = person.charges
      .filter((charge) => !RELEASED_DISPOSITION.test(charge.latestDisposition))
      .map((charge) => ({ description: charge.description }));
    // Everyone on the list is still held on at least one charge.
    if (charges.length === 0) throw new Error("CHARGES_MISSING");
    return LickingRecordSchema.parse({ ...person, charges });
  });
  return LickingRosterSchema.parse({ records });
}

async function requestRoster(
  options: LickingRosterAdapterOptions,
  context: AdapterContext
): Promise<LickingRoster> {
  if (context.source.sourceUrl !== LICKING_COUNTY_OH_CURRENT_SOURCE_URL) {
    throw new Error("SOURCE_URL_MISMATCH");
  }
  const response = await options.fetch(LICKING_COUNTY_OH_CURRENT_SOURCE_URL, {
    method: "GET",
    redirect: "error",
    signal: context.signal,
    headers: { accept: "text/html", "accept-encoding": "identity" }
  });
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  const html = await response.text();
  if (!html || html.length > MAX_PAGE_BYTES) throw new Error("RESPONSE_SIZE");
  return parseLickingRosterHtml(html, context.requestedAt);
}

export function createLickingCountyOhSourceAdapter(
  options: LickingRosterAdapterOptions
): SourceAdapter<LickingRoster, LickingRoster, LickingRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  return {
    key: LICKING_COUNTY_OH_ADAPTER_KEY,
    adapterVersion: "1.0.0",
    parserVersion: LICKING_COUNTY_OH_PARSER_VERSION,
    async fetch(context): Promise<FetchResult<LickingRoster>> {
      try {
        return { ok: true, value: await requestRoster(options, context) };
      } catch (error) {
        return { ok: false, failure: classify(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<LickingRoster>> {
      const result = LickingRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<LickingRoster>> {
      const result = LickingRosterSchema.safeParse(payload);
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
            id: options.createId("charge", `${record.bookingId}|${sequence}|${charge.description}`),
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
