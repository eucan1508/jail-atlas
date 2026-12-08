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

export const KNOX_COUNTY_OH_ADAPTER_KEY = "knox-county-oh-current-roster" as const;
// The county's Sheriff page links this PDF, posted on the Clerk of Courts site.
export const KNOX_COUNTY_OH_CURRENT_SOURCE_URL =
  "https://www.clerkofcourts.co.knox.oh.us/jailroster/jailroster.pdf" as const;
export const KNOX_COUNTY_OH_SOURCE_HOST = "www.clerkofcourts.co.knox.oh.us" as const;
export const KNOX_COUNTY_OH_PARSER_VERSION = "1.0.0" as const;

const MAX_RECORDS = 1_000;
const MAX_PDF_BYTES = 10_000_000;
// The jail holds about 80 people; a list far below that means a broken report.
const MIN_RECORDS = 30;
// The report says when it was printed; one older than this is stale.
const MAX_AGE_DAYS = 2;
// Column positions, in PDF points from the left edge, with some slack.
const NAME_X = 151;
const ARREST_X = 301;
// The "Hold Reasons" column cuts each reason short; the last column has every charge in full.
const CHARGES_X = 565;
// The last page's count ("Total Records: 79") sits at the left margin.
const TOTAL_X = 49;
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
const REPORT_TITLE = "Website Inmate Info";
const NAME_HEADER = "Last, First Middle Name";
const CHARGES_HEADER = "Charges for All Hold Reasons - New Lines";
const PRINTED_ON = /^Printed on ([A-Z][a-z]+) (\d{1,2}), (\d{4})$/;
const PAGE_NUMBER = /^Page (\d{1,4}) of (\d{1,4})$/;
const TOTAL_RECORDS = /^Total Records: (\d{1,5})$/;
const ARRESTED_ON = /^\d{2}\/\d{2}\/\d{2}$/;
// "2903.13A - Assault _ knowingly cause or", "2917.11 E3d - DOC/P in a medical facility". A line
// that does not start with a section ("attempt to cause physical harm", "2151.34, 2903.213, or
// 2903.214 of the") continues the charge above it.
const CHARGE_START = /^(\d{3,4}\.\d{1,4}(?: ?[A-Za-z0-9]{1,8})?) - (\S.*)$/;
const PLAIN_CHARGE = /^([A-Z][A-Za-z ]{2,80}?)(?: - ([A-Z][A-Za-z ]{2,80}))?$/;

const ChargeSchema = z.object({
  statuteCode: z.string().min(3).max(20).nullable(),
  description: z.string().trim().min(2).max(1_000)
});
const KnoxRecordSchema = z.object({
  key: z.string().min(3).max(300),
  displayName: z.string().trim().min(2).max(250),
  charges: z.array(ChargeSchema).max(200)
});
const KnoxRosterSchema = z.object({
  records: z.array(KnoxRecordSchema).min(MIN_RECORDS).max(MAX_RECORDS)
});

export type KnoxRoster = z.infer<typeof KnoxRosterSchema>;
export type KnoxRosterFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type KnoxRosterIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge",
  sourceKey: string
) => string;

export interface KnoxRosterAdapterOptions {
  readonly fetch: KnoxRosterFetch;
  readonly facilityId: string;
  readonly createId: KnoxRosterIdFactory;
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
    publicMessage: "The approved Knox County jail roster could not be processed safely.",
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `KNOX_COUNTY_OH_${code}`.slice(0, 100)
  };
}

function inColumn(x: number, column: number): boolean {
  return Math.abs(x - column) <= COLUMN_SLACK;
}

/** Turns a joined charge into its Revised Code section and offense. */
export function formatKnoxCharge(text: string): z.infer<typeof ChargeSchema> {
  const match = text.match(CHARGE_START);
  if (!match) {
    // A hold with no section, such as a warrant, repeats its name ("Arrest on Outstanding Warrant
    // - Arrest on Outstanding Warrant").
    const plain = text.match(PLAIN_CHARGE);
    if (!plain) throw new Error("CHARGE_UNREADABLE");
    const name = plain[1]!.trim();
    if (plain[2] !== undefined && plain[2].trim() !== name) throw new Error("CHARGE_UNREADABLE");
    return ChargeSchema.parse({ statuteCode: null, description: name });
  }
  // The report uses an underscore as a dash ("Theft _ without consent", "harm_Aggravated
  // Assault"), escapes apostrophes ("another\\'s"), and sometimes ends a wrapped charge with a
  // semicolon.
  let description = match[2]!
    .replace(/\\'/g, "'")
    .replace(/\s*_\s*/g, " - ")
    .replace(/;$/, "")
    .trim();
  // A few long statute details are cut off mid-list ("Tampering w/ Evidence - alter,"). Only the
  // offense name before the detail is kept then, so no cut-off text is shown.
  if (description.endsWith(",")) {
    const name = description.split(" - ")[0]!;
    if (name === description) throw new Error("CHARGE_CUT_OFF");
    description = name;
  }
  if (!/[A-Za-z]{2}/.test(description)) throw new Error("CHARGE_UNREADABLE");
  return ChargeSchema.parse({ statuteCode: match[1]!, description });
}

/**
 * Reads the Sheriff's "Website Inmate Info" report: each person in the Knox County Jail with the
 * charges for all of their hold reasons. Arrest dates are used only to tell people apart; photos
 * are read past and never kept.
 */
export function parseKnoxRosterPages(
  pages: readonly PdfTextPage[],
  requestedAt: string
): KnoxRoster {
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

  type Person = { displayName: string; arrestedOn: string | null; lines: string[][] };
  const people: Person[] = [];
  let total: number | null = null;
  pages.forEach((page, index) => {
    // Every page is numbered "Page N of M"; a missing or short page means a cut-off report.
    const numbers = page.map((item) => item.text.match(PAGE_NUMBER)).find(Boolean);
    if (!numbers || Number(numbers[1]) !== index + 1 || Number(numbers[2]) !== pages.length) {
      throw new Error("PAGE_NUMBERS_BROKEN");
    }
    // Each page repeats the column headings; they must sit where the reader expects them.
    const headings = page.filter(
      (item) => item.text === NAME_HEADER || item.text === CHARGES_HEADER
    );
    if (
      !headings.some((item) => item.text === NAME_HEADER && inColumn(item.x, NAME_X)) ||
      !headings.some((item) => item.text === CHARGES_HEADER && inColumn(item.x, CHARGES_X))
    ) {
      throw new Error("COLUMNS_MOVED");
    }
    for (const item of readingOrder(page)) {
      if (inColumn(item.x, TOTAL_X)) {
        // The last page ends with the report's own count ("Total Records: 79").
        const count = item.text.match(TOTAL_RECORDS);
        if (count) total = Number(count[1]);
        continue;
      }
      if (inColumn(item.x, NAME_X)) {
        if (item.text === NAME_HEADER) continue;
        if (people.length >= MAX_RECORDS) throw new Error("TOO_MANY_RECORDS");
        people.push({ displayName: item.text, arrestedOn: null, lines: [] });
        continue;
      }
      const person = people.at(-1);
      if (inColumn(item.x, ARREST_X) && ARRESTED_ON.test(item.text)) {
        if (!person || person.arrestedOn !== null) throw new Error("ARREST_DATE_OUT_OF_PLACE");
        person.arrestedOn = item.text;
        continue;
      }
      if (!inColumn(item.x, CHARGES_X) || item.text === CHARGES_HEADER) continue;
      if (!person) throw new Error("CHARGE_BEFORE_NAME");
      if (CHARGE_START.test(item.text)) {
        person.lines.push([item.text]);
      } else {
        // A wrapped charge continues the one above it. A person's first line with no section opens
        // a hold that has none, such as a warrant.
        const open = person.lines.at(-1);
        if (open) open.push(item.text);
        else if (/^[A-Z]/.test(item.text)) person.lines.push([item.text]);
        else throw new Error("CONTINUATION_WITHOUT_CHARGE");
      }
    }
  });

  if (total === null) throw new Error("TOTAL_MISSING");
  if (total !== people.length) throw new Error("ROSTER_COUNT_MISMATCH");
  const seen = new Set<string>();
  const records: KnoxRoster["records"] = people.map((person) => {
    if (!/^[^,]+, ?\S/.test(person.displayName)) throw new Error("NAME_UNREADABLE");
    if (!person.arrestedOn) throw new Error("ARREST_DATE_MISSING");
    const key = `${person.displayName}|${person.arrestedOn}`;
    if (seen.has(key)) throw new Error("DUPLICATE_BOOKING");
    seen.add(key);
    const charges = person.lines.map((parts) => formatKnoxCharge(parts.join(" ")));
    return KnoxRecordSchema.parse({ key, displayName: person.displayName, charges });
  });
  // A fresh booking can show before its charges are entered; many mean the report broke.
  const withoutCharges = records.filter((record) => record.charges.length === 0).length;
  if (withoutCharges > Math.max(2, records.length * 0.1)) throw new Error("CHARGES_MISSING");
  return KnoxRosterSchema.parse({ records });
}

async function requestRoster(
  options: KnoxRosterAdapterOptions,
  context: AdapterContext
): Promise<KnoxRoster> {
  if (context.source.sourceUrl !== KNOX_COUNTY_OH_CURRENT_SOURCE_URL) {
    throw new Error("SOURCE_URL_MISMATCH");
  }
  const response = await options.fetch(KNOX_COUNTY_OH_CURRENT_SOURCE_URL, {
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
  return parseKnoxRosterPages(pages, context.requestedAt);
}

export function createKnoxCountyOhSourceAdapter(
  options: KnoxRosterAdapterOptions
): SourceAdapter<KnoxRoster, KnoxRoster, KnoxRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  return {
    key: KNOX_COUNTY_OH_ADAPTER_KEY,
    adapterVersion: "1.0.0",
    parserVersion: KNOX_COUNTY_OH_PARSER_VERSION,
    async fetch(context): Promise<FetchResult<KnoxRoster>> {
      try {
        return { ok: true, value: await requestRoster(options, context) };
      } catch (error) {
        return { ok: false, failure: classify(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<KnoxRoster>> {
      const result = KnoxRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<KnoxRoster>> {
      const result = KnoxRosterSchema.safeParse(payload);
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
            sourceLabel: "Charge",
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
