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

export const CATAWBA_COUNTY_NC_ADAPTER_KEY = "catawba-county-nc-current-roster" as const;
export const CATAWBA_COUNTY_NC_CURRENT_SOURCE_URL =
  "https://injail.catawbacountync.gov/WhosInJail/" as const;
export const CATAWBA_COUNTY_NC_SOURCE_HOST = "injail.catawbacountync.gov" as const;
export const CATAWBA_COUNTY_NC_PARSER_VERSION = "1.0.0" as const;

const MAX_RECORDS = 1_000;
const MAX_PAGE_BYTES = 3_000_000;
// The jail holds a few hundred people; a list far below that means a broken page.
const MIN_RECORDS = 100;
// The page carries no update time, so the newest confinement date stands in for it: the jail
// books people every day, and a list whose newest booking is older than this is not current.
const MAX_NEWEST_BOOKING_AGE_DAYS = 4;
const JAIL_TIME_ZONE = "America/New_York";
const HEADER = [
  "Picture",
  "Inmate Name",
  "Date Confined",
  "",
  "Age",
  "Charge",
  "Bond Amount",
  "Court Date",
  "Court Docket",
  "WRIT",
  "Agency"
] as const;
const NAME = 1;
// "LAST, FIRST MIDDLE" as a rule; now and then the jail enters a name without the comma. The name
// is shown as printed either way.
const READABLE_NAME = /^(?:[^,]+, ?\S|[A-Za-z][A-Za-z'.-]*(?: [A-Za-z][A-Za-z'.-]*)+$)/;
const CONFINED = 2;
const AGE = 4;
const CHARGE = 5;
const DATE = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;

const ChargeSchema = z.object({
  description: z.string().trim().min(2).max(300)
});
const CatawbaRecordSchema = z.object({
  recordKey: z.string().min(3).max(300),
  displayName: z.string().trim().min(2).max(250),
  charges: z.array(ChargeSchema).min(1).max(200)
});
const CatawbaRosterSchema = z.object({
  records: z.array(CatawbaRecordSchema).min(MIN_RECORDS).max(MAX_RECORDS)
});

export type CatawbaRoster = z.infer<typeof CatawbaRosterSchema>;
export type CatawbaRosterFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type CatawbaRosterIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge",
  sourceKey: string
) => string;

export interface CatawbaRosterAdapterOptions {
  readonly fetch: CatawbaRosterFetch;
  readonly facilityId: string;
  readonly createId: CatawbaRosterIdFactory;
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
    publicMessage: "The approved Catawba County jail list could not be processed safely.",
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `CATAWBA_COUNTY_NC_${code}`.slice(0, 100)
  };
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

/**
 * Reads the Sheriff's "Who's In Jail" page: one table row per charge, where the first row of each
 * person carries the name, the date confined, and the age, and the rows below it carry only more
 * charges. Photos, ages, bonds, court dates, dockets, and agencies are read past and never kept.
 */
export function parseCatawbaRosterHtml(html: string, requestedAt: string): CatawbaRoster {
  if (!/<\/html>\s*$/i.test(html)) throw new Error("RESPONSE_TRUNCATED");
  if (!/<title>\s*Who's In Jail\s*<\/title>/i.test(html))
    throw new Error("SOURCE_IDENTITY_MISMATCH");

  const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((row) =>
    [...row[1]!.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((cell) => cellText(cell[1]!))
  );
  const header = rows.shift();
  if (!header || header.join("|") !== HEADER.join("|")) throw new Error("COLUMNS_CHANGED");

  const seen = new Set<string>();
  const records: Array<{
    recordKey: string;
    displayName: string;
    charges: { description: string }[];
  }> = [];
  let newestDay = -Infinity;
  for (const cells of rows) {
    if (cells.length !== HEADER.length) throw new Error("ROW_SHAPE_CHANGED");
    const description = cells[CHARGE]!;
    // Every row is one charge; a row without one means the layout changed.
    if (!/[A-Za-z]{2}/.test(description)) throw new Error("CHARGE_MISSING");
    const name = cells[NAME]!;
    if (!name) {
      // A row without a name carries another charge of the person above.
      if (cells[CONFINED] || cells[AGE]) throw new Error("ROW_SHAPE_CHANGED");
      const current = records.at(-1);
      if (!current) throw new Error("CHARGE_WITHOUT_PERSON");
      current.charges.push({ description });
      continue;
    }
    if (!READABLE_NAME.test(name)) throw new Error("NAME_UNREADABLE");
    const confined = cells[CONFINED]!.match(DATE);
    if (!confined) throw new Error("DATE_CONFINED_UNREADABLE");
    if (!/^\d{2,3}$/.test(cells[AGE]!) || Number(cells[AGE]) < 18)
      throw new Error("AGE_UNREADABLE");
    newestDay = Math.max(
      newestDay,
      dayNumber(Number(confined[3]), Number(confined[1]), Number(confined[2]))
    );
    const recordKey = `${name}|${cells[CONFINED]!}`;
    if (seen.has(recordKey)) throw new Error("DUPLICATE_PERSON");
    seen.add(recordKey);
    records.push({ recordKey, displayName: name, charges: [{ description }] });
  }
  if (records.length > MAX_RECORDS) throw new Error("TOO_MANY_RECORDS");
  const today = localDayNumber(requestedAt);
  if (newestDay > today + 1) throw new Error("DATE_CONFINED_IN_FUTURE");
  if (today - newestDay > MAX_NEWEST_BOOKING_AGE_DAYS) throw new Error("LIST_STALE");
  return CatawbaRosterSchema.parse({ records });
}

/**
 * The forms of the name and age cells the parser cannot read, with every letter and digit masked,
 * so a change in the jail's format can be seen in the log without printing anyone's name.
 */
export function unreadableCatawbaRowShapes(html: string): string[] {
  const shapes = new Set<string>();
  for (const row of html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...row[1]!.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((cell) =>
      cellText(cell[1]!)
    );
    const name = cells[NAME];
    if (cells.length !== HEADER.length || !name) continue;
    const age = cells[AGE]!;
    if (READABLE_NAME.test(name) && /^\d{2,3}$/.test(age) && Number(age) >= 18) continue;
    const mask = (value: string): string =>
      value
        .replace(/[A-Za-z]/g, "x")
        .replace(/\d/g, "9")
        .slice(0, 60);
    shapes.add(`${mask(name)} | age ${mask(age)}`);
    if (shapes.size >= 10) break;
  }
  return [...shapes];
}

async function requestRoster(
  options: CatawbaRosterAdapterOptions,
  context: AdapterContext
): Promise<CatawbaRoster> {
  if (context.source.sourceUrl !== CATAWBA_COUNTY_NC_CURRENT_SOURCE_URL) {
    throw new Error("SOURCE_URL_MISMATCH");
  }
  const response = await options.fetch(CATAWBA_COUNTY_NC_CURRENT_SOURCE_URL, {
    method: "GET",
    redirect: "error",
    signal: context.signal,
    headers: { accept: "text/html", "accept-encoding": "identity" }
  });
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  const html = await response.text();
  if (!html || html.length > MAX_PAGE_BYTES) throw new Error("RESPONSE_SIZE");
  try {
    return parseCatawbaRosterHtml(html, context.requestedAt);
  } catch (error) {
    const shapes = unreadableCatawbaRowShapes(html);
    if (shapes.length > 0) context.logger.warn("catawba.row_unreadable", { shapes });
    throw error;
  }
}

export function createCatawbaCountyNcSourceAdapter(
  options: CatawbaRosterAdapterOptions
): SourceAdapter<CatawbaRoster, CatawbaRoster, CatawbaRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  return {
    key: CATAWBA_COUNTY_NC_ADAPTER_KEY,
    adapterVersion: "1.0.0",
    parserVersion: CATAWBA_COUNTY_NC_PARSER_VERSION,
    async fetch(context): Promise<FetchResult<CatawbaRoster>> {
      try {
        return { ok: true, value: await requestRoster(options, context) };
      } catch (error) {
        return { ok: false, failure: classify(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<CatawbaRoster>> {
      const result = CatawbaRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<CatawbaRoster>> {
      const result = CatawbaRosterSchema.safeParse(payload);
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
