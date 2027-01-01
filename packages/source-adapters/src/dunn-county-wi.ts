import { NormalizedCustodySnapshotSchema, type Booking, type Charge } from "@jail-atlas/domain";
import { z } from "zod";

import { assertFewWithoutCharges } from "./charge-gaps.js";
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

export const DUNN_COUNTY_WI_ADAPTER_KEY = "dunn-county-wi-current-roster" as const;
/**
 * The county's Jail page links "Current Inmate List" to this page, which links the day's list as a
 * PDF named for its date (for example uploads/1-1-27.pdf).
 */
export const DUNN_COUNTY_WI_CURRENT_SOURCE_URL =
  "https://dunncountywi.gov/index.asp?SEC=%7BEEB87EC6-720F-4C6F-BFDF-8994E563B26C%7D" as const;
export const DUNN_COUNTY_WI_PARSER_VERSION = "1.0.0" as const;

const ORIGIN = "https://dunncountywi.gov";
const UPLOADS = "/vertical/sites/%7B97C2FC1A-69D7-4F5C-BA23-79B5C833BED5%7D/uploads/";
// The link's address starts with an encoded line break and spaces; its text names the day's list.
const LIST_LINK =
  /<a\b[^>]*\bhref="(?:&#xA;|&#10;|\s)*(\/vertical\/sites\/(?:%7B|\{)97C2FC1A-69D7-4F5C-BA23-79B5C833BED5(?:%7D|\})\/uploads\/(\d{1,2}-\d{1,2}-\d{2})\.pdf)\s*"[^>]*>([\s\S]*?)<\/a>/gi;
const MAX_PAGE_BYTES = 1_000_000;
const MAX_PDF_BYTES = 6_000_000;
const MAX_RECORDS = 600;
// The jail holds about 90 people; a far shorter list means a broken export.
const MIN_RECORDS = 20;
// The county asks crawlers to leave ten seconds between requests.
const REQUEST_GAP_MS = 10_000;
// The list is posted each morning; after a long weekend it can be three days old.
const MAX_PRINT_AGE_MS = 4 * 24 * 60 * 60 * 1_000;

const TITLE = "Current Inmate List";
const PRINTED_ON = /^Printed on ([A-Z][a-z]+) (\d{1,2}), (\d{4})$/;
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
];
const HEADER_MARK = "Current Hold Reasons";
const HEADER = [
  "Booking Date",
  HEADER_MARK,
  "Holding Type",
  "Release Date",
  "Next Scheduled Check Out Type",
  "Last, First Name",
  "Is Currently Intake",
  "Age When Arrested"
];
const PAGE_NUMBER = /^Page (\d+) of (\d+)$/;
const TOTAL = /^Total Records: (\d+)$/;
const DATE = /^(\d{2})\/(\d{2})\/(\d{2})$/;

// Column positions on the printed list. Allow small offsets.
const COLUMN_SLACK = 6;
const SAME_ROW = 2;
const PHOTO_NAME_X = 49;
const PHOTO_DATE_X = 67;
const BOOKING_X = 163;
const HOLD_X = 247;
const TYPE_X = 439;
const RELEASE_X = 583;
const PERSON_X = 649;
// The age prints to the right of the name column, right-aligned.
const AGE_MIN_X = 720;
const AGE_MAX_X = 750;

/** The headings the jail's system prints before a hold reason. */
const HEADINGS = [
  "Charge",
  "Warrant Charge",
  "Warrant",
  "Sentenced",
  "Probation and Parole",
  "Probation Sanction"
] as const;
const HEADING = /^([A-Z][A-Za-z/]*(?: [A-Za-z/]+){0,4}): (\S.*)$/;
// "DOC Hold for Probation Parole": a hold printed without a heading.
const BARE_HOLD = /^\S.* Hold for \S/;
// "940.19(1) - Battery", "961.41(3g)(e) - ...", "346.63(1)(a)1 - ...": the statute comes first.
const STATUTE_FIRST = /^(\d[0-9A-Za-z.()]{2,30}) - (\S.*)$/;

const DunnChargeSchema = z.object({
  label: z.string().trim().min(1).max(100),
  statuteCode: z.string().trim().min(1).max(100).nullable(),
  description: z.string().trim().min(1).max(1_000)
});
const DunnRecordSchema = z.object({
  recordKey: z.string().min(3).max(400),
  displayName: z.string().trim().min(2).max(250),
  charges: z.array(DunnChargeSchema).max(100)
});
const DunnRosterSchema = z.object({
  records: z.array(DunnRecordSchema).min(MIN_RECORDS).max(MAX_RECORDS),
  printedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
});

export type DunnRoster = z.infer<typeof DunnRosterSchema>;
export type DunnRosterFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type DunnRosterIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge",
  sourceKey: string
) => string;

export interface DunnRosterAdapterOptions {
  readonly fetch: DunnRosterFetch;
  readonly facilityId: string;
  readonly createId: DunnRosterIdFactory;
  readonly extractPdfPages?: PdfTextExtractor;
  /** Waits between requests; replaced in tests. */
  readonly wait?: (ms: number) => Promise<void>;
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
    publicMessage: "The approved Dunn County jail list could not be processed safely.",
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `DUNN_COUNTY_WI_${code}`.slice(0, 100)
  };
}

function near(item: PdfTextItem, x: number): boolean {
  return Math.abs(item.x - x) <= COLUMN_SLACK;
}

/** Finds the day's list on the county's page: exactly one link whose text names the roster. */
export function findDunnListPath(html: string): string {
  const paths = new Set<string>();
  for (const match of html.matchAll(LIST_LINK)) {
    const text = match[3]!.replace(/<[^>]+>/g, " ");
    // The county spells it "inmate roaster".
    if (/inmate\s+roa?ster/i.test(text)) paths.add(`${UPLOADS}${match[2]!}.pdf`);
  }
  if (paths.size === 0) throw new Error("LIST_LINK_MISSING");
  if (paths.size > 1) throw new Error("LIST_LINK_AMBIGUOUS");
  return [...paths][0]!;
}

function parseCharge(entry: string): z.infer<typeof DunnChargeSchema> {
  const heading = entry.match(HEADING);
  if (!heading)
    return DunnChargeSchema.parse({ label: "Hold", statuteCode: null, description: entry });
  const [, label, rest] = heading as unknown as [string, string, string];
  if (label === "Charge" || label === "Warrant Charge") {
    const statute = rest.match(STATUTE_FIRST);
    if (statute) {
      return DunnChargeSchema.parse({ label, statuteCode: statute[1], description: statute[2] });
    }
  }
  return DunnChargeSchema.parse({ label, statuteCode: null, description: rest });
}

const NAME = /^[^,]+, ?\S/;
// A long name is cut off after the surname on the printed list ("Smith-Jones,"): the first name is
// not in the file at all. The surname is kept as printed; many such names mean the layout changed.
const SURNAME_ONLY = /^(\p{L}[\p{L}' .-]{1,80}),$/u;
const MAX_SHARE_SURNAME_ONLY = 0.05;

type Draft = {
  bookingDate: string | null;
  holdLines: string[];
  nameLines: string[];
  released: boolean;
  /** The date under the photo ends the printed block. */
  dated: boolean;
};

/**
 * Reads the printed "Current Inmate List". Each person is a block: a row with the name and the
 * intake flag, a row with the booking date and the first hold reason, more hold reasons below, and
 * the name again under the photo. Photos are never decoded; ages, booking dates, holding types,
 * and release dates are read past and never kept.
 */
export function parseDunnPages(pages: readonly PdfTextPage[]): DunnRoster {
  if (pages.length === 0) throw new Error("PDF_EMPTY");
  const drafts: Draft[] = [];
  let printedOn: string | null = null;
  let declaredTotal: number | null = null;
  let titleSeen = false;

  pages.forEach((page, pageIndex) => {
    const items = readingOrder(page);
    const mark = items.find((item) => item.text === HEADER_MARK && near(item, HOLD_X));
    if (!mark) {
      // The last page may hold only the total and the page number.
      if (items.some((item) => !PAGE_NUMBER.test(item.text) && !TOTAL.test(item.text))) {
        throw new Error("COLUMNS_CHANGED");
      }
    }
    // Each person's block starts on the row that carries the intake flag.
    const blockRows = items
      .filter((item) => near(item, PERSON_X) && /^(?:Yes|No)$/.test(item.text))
      .map((item) => item.y);
    let rowY: number | null = null;
    for (const item of items) {
      if (declaredTotal !== null && !PAGE_NUMBER.test(item.text))
        throw new Error("TEXT_AFTER_TOTAL");
      const pageNumber = item.text.match(PAGE_NUMBER);
      if (pageNumber) {
        if (Number(pageNumber[1]) !== pageIndex + 1 || Number(pageNumber[2]) !== pages.length) {
          throw new Error("PAGE_NUMBERS_INCONSISTENT");
        }
        continue;
      }
      if (mark && Math.abs(item.y - mark.y) <= SAME_ROW) {
        if (!HEADER.includes(item.text)) throw new Error("COLUMNS_CHANGED");
        continue;
      }
      if (mark && item.y > mark.y) {
        // Above the column header: the title and the print date, on the first page only.
        if (pageIndex !== 0) throw new Error("LAYOUT_CHANGED");
        const printed = item.text.match(PRINTED_ON);
        if (printed) {
          const month = MONTHS.indexOf(printed[1]!);
          if (month < 0) throw new Error("PRINT_DATE_UNREADABLE");
          printedOn = `${printed[3]!}-${String(month + 1).padStart(2, "0")}-${printed[2]!.padStart(2, "0")}`;
        } else if (item.text.includes(TITLE)) {
          titleSeen = true;
        } else {
          throw new Error("LAYOUT_CHANGED");
        }
        continue;
      }
      const total = item.text.match(TOTAL);
      if (total) {
        declaredTotal = Number(total[1]);
        continue;
      }

      if (near(item, PERSON_X) || (item.x >= AGE_MIN_X && item.x <= AGE_MAX_X)) {
        // The name column. The name itself is taken from under the photo, where it is printed
        // once; here a long name wraps onto rows of its own, which are read past.
        const startY = blockRows.find((y) => Math.abs(item.y - y) <= SAME_ROW);
        if (startY !== undefined && (rowY === null || Math.abs(startY - rowY) > SAME_ROW)) {
          rowY = startY;
          drafts.push({
            bookingDate: null,
            holdLines: [],
            nameLines: [],
            released: false,
            dated: false
          });
        }
        if (drafts.length === 0) throw new Error("LAYOUT_CHANGED");
        continue;
      }
      const current = drafts.at(-1);
      if (current === undefined) throw new Error("LAYOUT_CHANGED");
      if (near(item, BOOKING_X)) {
        if (!DATE.test(item.text) || current.bookingDate !== null)
          throw new Error("LAYOUT_CHANGED");
        current.bookingDate = item.text;
      } else if (near(item, HOLD_X)) {
        current.holdLines.push(item.text);
      } else if (near(item, TYPE_X)) {
        // Holding type: not kept.
      } else if (near(item, RELEASE_X)) {
        const date = item.text.match(DATE);
        if (!date) throw new Error("LAYOUT_CHANGED");
        // A release date that has already passed means the person is no longer held.
        if (printedOn !== null && `20${date[3]!}-${date[1]!}-${date[2]!}` < printedOn) {
          current.released = true;
        }
      } else if (near(item, PHOTO_DATE_X) && DATE.test(item.text)) {
        if (current.nameLines.length === 0 || current.dated) throw new Error("LAYOUT_CHANGED");
        current.dated = true;
      } else if (near(item, PHOTO_NAME_X)) {
        if (current.dated) throw new Error("LAYOUT_CHANGED");
        current.nameLines.push(item.text);
      } else {
        throw new Error("LAYOUT_CHANGED");
      }
    }
  });

  if (!titleSeen) throw new Error("SOURCE_IDENTITY_MISMATCH");
  if (printedOn === null) throw new Error("PRINT_DATE_MISSING");
  if (declaredTotal === null) throw new Error("LIST_TRUNCATED");
  if (drafts.some((draft) => !draft.dated)) throw new Error("LIST_TRUNCATED");
  if (drafts.length !== declaredTotal) throw new Error("TOTAL_MISMATCH");

  const seen = new Set<string>();
  const records: DunnRoster["records"] = [];
  let surnameOnly = 0;
  for (const draft of drafts) {
    if (draft.bookingDate === null) throw new Error("LAYOUT_CHANGED");
    const printedName = draft.nameLines.join(" ").replace(/\s+/g, " ").trim();
    const surname = printedName.match(SURNAME_ONLY)?.[1];
    if (surname !== undefined) surnameOnly += 1;
    else if (!NAME.test(printedName)) throw new Error("NAME_UNREADABLE");
    const displayName = surname ?? printedName;
    const entries: string[] = [];
    for (const line of draft.holdLines) {
      const heading = line.match(HEADING)?.[1];
      if (heading !== undefined && !(HEADINGS as readonly string[]).includes(heading)) {
        throw new Error("HOLD_HEADING_UNKNOWN");
      }
      if (entries.length === 0 || heading !== undefined || BARE_HOLD.test(line)) entries.push(line);
      else entries[entries.length - 1] = `${entries.at(-1)!} ${line}`;
    }
    const recordKey = `${displayName}|${draft.bookingDate}`;
    if (seen.has(recordKey)) throw new Error("DUPLICATE_PERSON");
    seen.add(recordKey);
    if (draft.released) continue;
    records.push({ recordKey, displayName, charges: entries.map(parseCharge) });
  }
  if (surnameOnly > Math.max(2, drafts.length * MAX_SHARE_SURNAME_ONLY)) {
    throw new Error("NAMES_CUT_OFF");
  }
  assertFewWithoutCharges(
    records.filter((record) => record.charges.length === 0).length,
    records.length
  );
  return DunnRosterSchema.parse({ records, printedOn });
}

/**
 * The headings of hold reasons the reader does not know, for the run log. Only the heading is
 * given, with digits masked; the text after it is never included.
 */
export function unknownDunnHeadings(pages: readonly PdfTextPage[]): string[] {
  const headings = new Set<string>();
  for (const page of pages) {
    for (const item of page) {
      if (!near(item, HOLD_X)) continue;
      const heading = item.text.match(HEADING)?.[1];
      if (heading !== undefined && !(HEADINGS as readonly string[]).includes(heading)) {
        headings.add(heading.replace(/\d/g, "9").slice(0, 60));
      }
      if (headings.size >= 10) return [...headings];
    }
  }
  return [...headings];
}

async function requestRoster(
  options: DunnRosterAdapterOptions,
  context: AdapterContext,
  pace: () => Promise<void>
): Promise<DunnRoster> {
  if (context.source.sourceUrl !== DUNN_COUNTY_WI_CURRENT_SOURCE_URL) {
    throw new Error("SOURCE_URL_MISMATCH");
  }
  await pace();
  const listing = await options.fetch(DUNN_COUNTY_WI_CURRENT_SOURCE_URL, {
    method: "GET",
    redirect: "error",
    signal: context.signal,
    headers: { accept: "text/html", "accept-encoding": "identity" }
  });
  if (!listing.ok) throw new Error(`HTTP_${listing.status}`);
  const html = await listing.text();
  if (!html || html.length > MAX_PAGE_BYTES) throw new Error("RESPONSE_SIZE");
  if (!html.includes("Current Inmate Listing")) throw new Error("SOURCE_IDENTITY_MISMATCH");
  const path = findDunnListPath(html);

  await pace();
  const response = await options.fetch(`${ORIGIN}${path}`, {
    method: "GET",
    redirect: "error",
    signal: context.signal,
    headers: { accept: "application/pdf", "accept-encoding": "identity" }
  });
  if (!response.ok) throw new Error(`HTTP_${response.status}`);
  const declaredLength = Number(response.headers.get("content-length") ?? "0");
  if (declaredLength > MAX_PDF_BYTES) throw new Error("RESPONSE_SIZE");
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length === 0 || bytes.length > MAX_PDF_BYTES) throw new Error("RESPONSE_SIZE");
  if (bytes[0] !== 0x25 || bytes[1] !== 0x50 || bytes[2] !== 0x44 || bytes[3] !== 0x46) {
    throw new Error("INVALID_PDF_SIGNATURE");
  }
  const pages = await (options.extractPdfPages ?? extractPdfTextPages)(bytes);
  let roster: DunnRoster;
  try {
    roster = parseDunnPages(pages);
  } catch (error) {
    if (error instanceof Error && error.message === "HOLD_HEADING_UNKNOWN") {
      context.logger.warn("dunn.hold_heading_unknown", { headings: unknownDunnHeadings(pages) });
    }
    throw error;
  }
  const ageMs = Date.parse(context.requestedAt) - Date.parse(`${roster.printedOn}T00:00:00Z`);
  if (ageMs > MAX_PRINT_AGE_MS) throw new Error("SOURCE_LIST_STALE");
  return roster;
}

export function createDunnCountyWiSourceAdapter(
  options: DunnRosterAdapterOptions
): SourceAdapter<DunnRoster, DunnRoster, DunnRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  const wait =
    options.wait ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
  // Every request, the health check's included, starts at least ten seconds after the one before.
  let lastRequestAt: number | null = null;
  const pace = async (): Promise<void> => {
    if (lastRequestAt !== null) {
      const remaining = lastRequestAt + REQUEST_GAP_MS - nowMs();
      if (remaining > 0) await wait(remaining);
    }
    lastRequestAt = nowMs();
  };
  return {
    key: DUNN_COUNTY_WI_ADAPTER_KEY,
    adapterVersion: "1.0.0",
    parserVersion: DUNN_COUNTY_WI_PARSER_VERSION,
    async fetch(context): Promise<FetchResult<DunnRoster>> {
      try {
        return { ok: true, value: await requestRoster(options, context, pace) };
      } catch (error) {
        return { ok: false, failure: classify(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<DunnRoster>> {
      const result = DunnRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<DunnRoster>> {
      const result = DunnRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: classify(context, "parse", result.error) }
      );
    },
    interpretEmptyResult(payload): Promise<EmptyResultInterpretation> {
      return Promise.resolve({ kind: "not_empty", recordCount: payload.records.length });
    },
    normalize(payload, emptyResult, context): Promise<NormalizationResult> {
      try {
        const snapshotId = options.createId("snapshot", `${context.source.id}|${context.runId}`);
        const bookings: Booking[] = payload.records.map((record, sourceOrder) => {
          const bookingId = options.createId("booking", record.recordKey);
          const charges: Charge[] = record.charges.map((charge, sequence) => ({
            id: options.createId(
              "charge",
              `${record.recordKey}|${sequence}|${charge.label}|${charge.description}`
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
              id: options.createId("person", record.recordKey),
              snapshotId,
              displayName: record.displayName,
              sourceDisplayText: record.displayName
            },
            // The list prints no booking number.
            bookingIdentifier: null,
            custodyScope: "current_custody" as const,
            bookedAt: null,
            releasedAt: null,
            facilityId: options.facilityId,
            charges,
            // The list prints no bond.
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
        await requestRoster(options, context, pace);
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
