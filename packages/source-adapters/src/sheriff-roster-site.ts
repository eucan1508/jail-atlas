import {
  NormalizedCustodySnapshotSchema,
  type BondEntry,
  type Booking,
  type Charge
} from "@jail-atlas/domain";
import { load, type CheerioAPI } from "cheerio/slim";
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

/**
 * Sheriff websites that share one hosted roster template ("Inmate Roster (N)" heading, one card per
 * person with Booking #, Booking Date, Charges and Bond). Two URL layouts exist:
 *  - "roster-php": /roster.php?grp=20, profile links /roster_view.php?booking_num=...
 *  - "inmate-roster-path": /inmate-roster/filters/current/booking_time=desc/2, profile links
 *    /inmate-roster/<24 hex id>
 */
export type SheriffRosterLayout = "roster-php" | "inmate-roster-path";

export interface SheriffRosterSiteConfig {
  readonly adapterKey: string;
  /** Name that must appear on the official page, e.g. "Jefferson County". */
  readonly countyName: string;
  /** Prefix for diagnostic codes, e.g. "JEFFERSON_COUNTY_AR". */
  readonly diagnosticPrefix: string;
  readonly sourceUrl: string;
  readonly parserVersion: string;
  readonly layout: SheriffRosterLayout;
  /**
   * Read every person's charges from their profile page. For sites whose roster cards no longer
   * list charges (inmate-roster-path layout only).
   */
  readonly chargesFromProfile?: boolean;
  /**
   * Charge lines end with the bond amount and type ("DWI - ALCOHOL - 1500.00 - Cash Only"). Bonds
   * are not published, so the ending is removed; a line without it fails the run.
   */
  readonly chargeLinesEndWithBond?: boolean;
  /**
   * The site wraps long charges with a plain line break inside the text ("…35 GRAMS OR" then
   * "LESS OF MARIJUANA…"). Only <br> and block boundaries then separate values; a line break
   * inside text is read as a space.
   */
  readonly textLineBreaksAreSpaces?: boolean;
  /**
   * Some cards list a case's charges on one line, separated by semicolons ("569.120-001 - PROPERTY
   * DAMAGE - 2ND DEGREE; 565.056-004 - ASSAULT- 4TH DEGREE"). The line is split before each
   * Missouri statute code so every charge stays on its own.
   */
  readonly chargesJoinedBySemicolon?: boolean;
}

// Some sites list 10 people a page, so 1,000 records can take 100 pages.
const MAX_PAGES = 100;
const MAX_RECORDS = 1_000;
const MAX_PAGE_BYTES = 3_000_000;
const PAGE_SIZE = 20;
const ROSTER_PATH_PREFIX = "/inmate-roster/filters/current/booking_time=desc/";
// Cards with many charges end the list with "+ 2 more charges"; the profile page has them all.
const MORE_CHARGES = /^\+ ?(\d{1,3}) more charges?$/i;
const MAX_PROFILE_PAGES = 150;
const MIN_RECORDS_FOR_CHARGE_CHECK = 10;
const CHARGE_BOND_ENDING = / - \d[\d,]*\.\d{2} - [^-]+$/;
// A hold with no charge at all is listed as just the bond ending ("- 0.00 - 24 hour hold").
const BOND_ENDING_ONLY = /^- \d[\d,]*\.\d{2} - [^-]+$/;
// "; " followed by a Missouri statute code ("565.056-004 - ", "217.720 - ").
const JOINED_CHARGE_BOUNDARY = /; (?=\d{1,3}\.\d{2,4}(?:-\d{3})? - )/;

function withoutBondEnding(config: SheriffRosterSiteConfig, charge: string): string {
  if (!config.chargeLinesEndWithBond) return charge;
  if (!CHARGE_BOND_ENDING.test(charge)) throw new Error("CHARGE_BOND_FORMAT_CHANGED");
  return charge.replace(CHARGE_BOND_ENDING, "").trim();
}

const SheriffRosterRecordSchema = z.object({
  displayName: z.string().trim().min(1).max(250),
  bookingNumber: z.string().trim().min(1).max(100),
  bookingDateText: z.string().trim().min(1).max(100).nullable(),
  // One case can carry hundreds of counts (Cherokee County, AL lists 255 for one person).
  charges: z.array(z.string().trim().min(1).max(1_000)).max(400),
  bondText: z.string().trim().min(1).max(250).nullable()
});

const SheriffRosterSchema = z.object({
  records: z.array(SheriffRosterRecordSchema).max(MAX_RECORDS),
  validEmptyMarker: z.boolean()
});

export type SheriffRoster = z.infer<typeof SheriffRosterSchema>;
export type SheriffRosterFetch = (input: string, init?: RequestInit) => Promise<Response>;
export type SheriffRosterIdFactory = (
  kind: "snapshot" | "person" | "booking" | "charge" | "bond",
  sourceKey: string
) => string;

export interface SheriffRosterAdapterOptions {
  readonly fetch: SheriffRosterFetch;
  readonly facilityId: string;
  readonly createId: SheriffRosterIdFactory;
  readonly nowMs?: () => number;
}

function normalizeText(value: string): string {
  return value
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function classify(
  config: SheriffRosterSiteConfig,
  context: AdapterContext,
  stage: AdapterStage,
  error: unknown
): FailureClassification {
  const code =
    error instanceof Error ? error.message.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 80) : "UNKNOWN";
  return {
    stage,
    classification: stage === "fetch" || stage === "health_check" ? "network" : "parser",
    publicMessage: `The approved ${config.countyName} roster could not be processed safely.`,
    retryable: true,
    occurredAt: context.requestedAt,
    diagnosticCode: `${config.diagnosticPrefix}_${code}`.slice(0, 100)
  };
}

function rosterSite(config: SheriffRosterSiteConfig) {
  const sourceHost = new URL(config.sourceUrl).hostname;

  /** Canonical page URL, or null when the link is not a page of the current-custody roster. */
  function canonicalPageUrl(input: string): string | null {
    const url = new URL(input);
    if (
      url.protocol !== "https:" ||
      url.hostname !== sourceHost ||
      url.port !== "" ||
      url.username !== "" ||
      url.password !== ""
    ) {
      return null;
    }
    if (config.layout === "roster-php") {
      if (url.pathname !== "/roster.php") return null;
      const allowedParameters = new Set(["grp", "orderby", "sort"]);
      if ([...url.searchParams.keys()].some((key) => !allowedParameters.has(key))) return null;
      // Pager links repeat the parameter ("grp=140&grp=160"); the server uses the last value.
      const group = url.searchParams.getAll("grp").at(-1) ?? null;
      if (group === null) return config.sourceUrl;
      if (!/^\d{1,4}$/.test(group) || Number(group) > MAX_RECORDS) {
        throw new Error("INVALID_PAGE_OFFSET");
      }
      const canonical = new URL(config.sourceUrl);
      canonical.search = "";
      canonical.searchParams.set("grp", group);
      return canonical.href;
    }
    if (url.search !== "" || !url.pathname.startsWith(ROSTER_PATH_PREFIX)) return null;
    const page = url.pathname.slice(ROSTER_PATH_PREFIX.length);
    if (!/^\d{1,3}$/.test(page) || Number(page) < 1 || Number(page) > MAX_PAGES) {
      throw new Error("INVALID_PAGE_NUMBER");
    }
    return `https://${sourceHost}${ROSTER_PATH_PREFIX}${Number(page)}`;
  }

  function profileLinks($: CheerioAPI) {
    return config.layout === "roster-php"
      ? $("a[href*='roster_view.php'][href*='booking_num=']").toArray()
      : $("a[href^='/inmate-roster/']")
          .toArray()
          .filter((link) => /^\/inmate-roster\/[0-9a-f]{24}$/.test($(link).attr("href") ?? ""));
  }

  return { sourceHost, canonicalPageUrl, profileLinks };
}

function sourceIdentity($: CheerioAPI, config: SheriffRosterSiteConfig): void {
  const title = normalizeText($("title").first().text());
  const body = normalizeText($("body").text());
  if (!`${title} ${body}`.includes(config.countyName) || !body.includes("Inmate Roster")) {
    throw new Error("SOURCE_IDENTITY_MISMATCH");
  }
}

// Marks <br> and block boundaries when a line break inside text must not split a value.
const VALUE_BREAK = "\u0001";

function cardLines(
  $: CheerioAPI,
  cardInput: ReturnType<CheerioAPI>,
  textLineBreaksAreSpaces = false
): string[] {
  const card = cardInput.clone();
  const separator = textLineBreaksAreSpaces ? VALUE_BREAK : "\n";
  card.find("br").replaceWith(separator);
  card.find("div, dt, dd, p, h1, h2, h3, h4, h5, li, strong").each((_index, node) => {
    $(node).prepend(separator).append(separator);
  });
  const text = card.text();
  return (textLineBreaksAreSpaces ? text.split(VALUE_BREAK) : text.split(/\n+/))
    .map(normalizeText)
    .filter(Boolean);
}

// Some sites word the same fields differently ("Booking Number:", "Booking Time:", "Charge:").
const BOOKING_LABELS = ["Booking #:", "Booking Number:"];
const BOOKING_DATE_LABELS = ["Booking Date:", "Booking Time:"];
const CHARGE_LABELS = ["Charges:", "Charge:"];
const BOOKING_LABEL = /Booking (?:#|Number):/g;

function labelIndex(lines: readonly string[], label: string | readonly string[]): number {
  const labels = (typeof label === "string" ? [label] : label).map((value) => value.toLowerCase());
  return lines.findIndex((line) => labels.includes(line.toLowerCase()));
}

function valueAfter(lines: readonly string[], label: string | readonly string[]): string | null {
  const index = labelIndex(lines, label);
  const value = index >= 0 ? (lines[index + 1] ?? null) : null;
  return value !== null && /^[A-Za-z #()]+:$/.test(value) ? null : value;
}

const CARD_LABELS = [
  ...BOOKING_LABELS,
  "Age:",
  ...BOOKING_DATE_LABELS,
  ...CHARGE_LABELS,
  "Bond:",
  // Some cards follow the charge with grouped "Bond Amount:" and "Bond Type:" rows.
  "Bond Amount:",
  "Bond Type:",
  "SO #:",
  "Inmate ID (Commissary):",
  "Vine ID:"
];

function valuesBetween(
  lines: readonly string[],
  startLabel: string | readonly string[]
): readonly string[] {
  const start = labelIndex(lines, startLabel);
  if (start < 0) return [];
  const end = lines.findIndex(
    (line, index) =>
      index > start &&
      (CARD_LABELS.some((label) => label.toLowerCase() === line.toLowerCase()) ||
        /^view profile/i.test(line))
  );
  return lines.slice(start + 1, end < 0 ? lines.length : end);
}

function findRecordCard(profileLink: ReturnType<CheerioAPI>) {
  let node = profileLink.parent();
  for (let depth = 0; depth < 10 && node.length > 0; depth += 1) {
    const text = normalizeText(node.text());
    // Some cards leave out Booking Date, so the booking label alone marks the card boundary.
    const bookingLabels = text.match(BOOKING_LABEL)?.length ?? 0;
    if (bookingLabels > 0) {
      if (bookingLabels !== 1) throw new Error("RECORD_CARD_AMBIGUOUS");
      return node;
    }
    node = node.parent();
  }
  throw new Error("RECORD_CARD_NOT_FOUND");
}

interface TruncatedCharges {
  readonly bookingNumber: string;
  readonly profileUrl: string;
  readonly listed: readonly string[];
  /** Charges the profile must list, or null when the card listed none to compare against. */
  readonly expectedCount: number | null;
}

/**
 * The page's headings with every word but "Inmate", "Roster", and "Page" masked, so a changed
 * heading can be seen in the log without printing anyone's name.
 */
export function headingShapes(html: string): string[] {
  const $ = load(html);
  const shapes = new Set<string>();
  for (const element of $("h1, h2, h3, h4, h5, h6, title").toArray()) {
    const shape = normalizeText($(element).text())
      .replace(/[A-Za-z]+/g, (word) => (/^(?:inmates?|roster|page)$/i.test(word) ? word : "x"))
      .replace(/\d/g, "9")
      .slice(0, 80);
    if (shape) shapes.add(`${element.tagName}: ${shape}`);
    if (shapes.size >= 12) break;
  }
  const mask = (value: string): string =>
    value
      .replace(/[A-Za-z]+/g, (word) =>
        /^(?:inmates?|roster|page|no|not|found|current|results?|records?|error|total|booking|date|of|to|showing|unavailable|maintenance|temporarily)$/i.test(
          word
        )
          ? word
          : "x"
      )
      .replace(/\d/g, "9");
  const around = normalizeText($("body").text()).match(/.{0,120}Inmate Roster.{0,200}/i)?.[0];
  if (around) shapes.add(`body: ${mask(around)}`);
  shapes.add(
    `counts: profile links ${$('a[href*="roster_view.php"]').length}, tables ${$("table").length}, divs ${$("div").length}, bytes ${html.length}`
  );
  return [...shapes];
}

function parsePage(
  html: string,
  pageUrl: string,
  config: SheriffRosterSiteConfig,
  site: ReturnType<typeof rosterSite>
): {
  records: SheriffRoster["records"];
  pageUrls: readonly string[];
  declaredCount: number;
  truncated: readonly TruncatedCharges[];
} {
  const $ = load(html);
  sourceIdentity($, config);
  const headingText = $("h1, h2, h3, h4, h5")
    .toArray()
    .map((element) => normalizeText($(element).text()))
    .find((value) => /Inmate Roster\s*\(\d+\)/i.test(value));
  if (!headingText) throw new Error("ROSTER_HEADING_MISSING");
  const declaredCount = Number(headingText.match(/\((\d+)\)/)?.[1]);

  const recordsByBooking = new Map<string, SheriffRoster["records"][number]>();
  const truncated = new Map<string, TruncatedCharges>();
  for (const profileLink of site.profileLinks($)) {
    const href = $(profileLink).attr("href");
    if (!href) throw new Error("MISSING_PROFILE_URL");
    const profileUrl = new URL(href, pageUrl);
    if (profileUrl.hostname !== site.sourceHost) throw new Error("PROFILE_URL_BOUNDARY");

    const card = findRecordCard($(profileLink));
    const lines = cardLines($, card, config.textLineBreaksAreSpaces);
    const bookingNumber = normalizeText(valueAfter(lines, BOOKING_LABELS) ?? "");
    if (!bookingNumber) throw new Error("MISSING_BOOKING_NUMBER");
    if (
      config.layout === "roster-php" &&
      normalizeText(profileUrl.searchParams.get("booking_num") ?? "") !== bookingNumber
    ) {
      throw new Error("INVALID_RECORD_IDENTITY");
    }

    const altName = card
      .find("img[alt]")
      .toArray()
      .map((image) => normalizeText($(image).attr("alt") ?? ""))
      .find((alt) => /^Mugshot of /i.test(alt))
      ?.replace(/^Mugshot of /i, "");
    const sheriffOfficeLabelIndex = labelIndex(lines, "SO #:");
    const bookingLabelIndex = labelIndex(lines, BOOKING_LABELS);
    const nameBoundaryIndex =
      sheriffOfficeLabelIndex >= 0 ? sheriffOfficeLabelIndex : bookingLabelIndex;
    const displayName = normalizeText(
      altName ??
        lines
          .slice(0, nameBoundaryIndex < 0 ? 0 : nameBoundaryIndex)
          .filter((line) => !/^inmate roster/i.test(line) && !/^current inmates$/i.test(line))
          .at(-1) ??
        ""
    );
    const listedSheriffOfficeNumber = normalizeText(valueAfter(lines, "SO #:") ?? "");
    if (
      !displayName ||
      displayName === listedSheriffOfficeNumber ||
      displayName === bookingNumber ||
      /^[A-Za-z #]+:$/.test(displayName)
    ) {
      throw new Error("INVALID_RECORD_IDENTITY");
    }
    const listedCharges = valuesBetween(lines, CHARGE_LABELS);
    const moreCharges = listedCharges.at(-1)?.match(MORE_CHARGES);
    const charges = (moreCharges ? listedCharges.slice(0, -1) : listedCharges)
      .flatMap((charge) =>
        config.chargesJoinedBySemicolon ? charge.split(JOINED_CHARGE_BOUNDARY) : [charge]
      )
      // Such a line names no charge, so it is left out rather than shown as one.
      .filter((charge) => !(config.chargeLinesEndWithBond && BOND_ENDING_ONLY.test(charge)))
      .map((charge) => withoutBondEnding(config, charge));
    if (charges.some((charge) => MORE_CHARGES.test(charge))) throw new Error("CHARGE_LIST_CHANGED");
    if (moreCharges || config.chargesFromProfile) {
      truncated.set(bookingNumber, {
        bookingNumber,
        profileUrl: profileUrl.href,
        listed: charges,
        expectedCount: moreCharges
          ? charges.length + Number(moreCharges[1])
          : charges.length > 0
            ? charges.length
            : null
      });
    }
    const record = SheriffRosterRecordSchema.parse({
      displayName,
      bookingNumber,
      bookingDateText: valueAfter(lines, BOOKING_DATE_LABELS),
      charges,
      bondText: valueAfter(lines, "Bond:")
    });
    const previous = recordsByBooking.get(bookingNumber);
    if (previous && JSON.stringify(previous) !== JSON.stringify(record)) {
      throw new Error("CONFLICTING_DUPLICATE_BOOKING_NUMBER");
    }
    recordsByBooking.set(bookingNumber, record);
  }

  const records = [...recordsByBooking.values()];
  if (records.length === 0 && declaredCount !== 0) throw new Error("ROSTER_STRUCTURE_MISSING");
  if (records.length > PAGE_SIZE) throw new Error("PAGE_SIZE_EXCEEDED");

  const pageUrls = $("a[href]")
    .toArray()
    .map((link) => site.canonicalPageUrl(new URL($(link).attr("href") ?? "", pageUrl).href))
    .filter((url): url is string => url !== null)
    .filter((url, index, all) => all.indexOf(url) === index);
  return { records, pageUrls, declaredCount, truncated: [...truncated.values()] };
}

// Some roster.php pagers leave out the last page: "Inmate Roster (71)" in groups of 10 links grp=10
// through grp=70, while the 71st person is on grp=80. One page past the highest linked group is
// read when the crawl is still short of the declared total.
const MAX_UNLINKED_PAGES = 1;

function unlinkedRosterPhpPage(
  config: SheriffRosterSiteConfig,
  visited: ReadonlySet<string>,
  found: number,
  declaredTotal: number | null
): string | null {
  if (config.layout !== "roster-php" || declaredTotal === null || found >= declaredTotal) {
    return null;
  }
  const groups = [...visited]
    .map((url) => new URL(url).searchParams.get("grp"))
    .filter((group): group is string => group !== null)
    .map(Number)
    .sort((a, b) => a - b);
  if (groups.length < 2) return null;
  const step = groups[1]! - groups[0]!;
  if (step <= 0 || step > PAGE_SIZE || groups.some((group, i) => group !== groups[0]! + i * step)) {
    return null;
  }
  const next = groups.at(-1)! + step;
  if (next > MAX_RECORDS) return null;
  const url = new URL(config.sourceUrl);
  url.search = "";
  url.searchParams.set("grp", String(next));
  return visited.has(url.href) ? null : url.href;
}

/** Reads every charge from a person's profile page, which repeats a "Charge:" row per charge. */
export function parseProfileCharges(
  html: string,
  config: SheriffRosterSiteConfig,
  expected: TruncatedCharges
): string[] {
  const $ = load(html);
  const title = normalizeText($("title").first().text());
  if (!title.includes(config.countyName)) throw new Error("PROFILE_IDENTITY_MISMATCH");
  const lines = cardLines($, $("body"), config.textLineBreaksAreSpaces);
  if (normalizeText(valueAfter(lines, BOOKING_LABELS) ?? "") !== expected.bookingNumber) {
    throw new Error("PROFILE_IDENTITY_MISMATCH");
  }
  const charges = lines.flatMap((line, index) => {
    if (!CHARGE_LABELS.some((label) => label.toLowerCase() === line.toLowerCase())) return [];
    const next = lines[index + 1] ?? "";
    // A "Charges:" heading over a charge table is followed by the table's column names
    // ("Jurisdiction:Case Number:Statute:Charge:..."); each charge then has its own "Charge:" row.
    if (/^(?:[A-Za-z #()]+:){2,}$/.test(next)) return [];
    return [next];
  });
  if (
    (expected.expectedCount !== null && charges.length !== expected.expectedCount) ||
    charges.some((charge) => !charge || /^[A-Za-z #()]+:$/.test(charge)) ||
    expected.listed.some((charge, index) => charges[index] !== charge)
  ) {
    throw new Error("PROFILE_CHARGES_MISMATCH");
  }
  return charges;
}

const ROSTER_CHANGED = "ROSTER_CHANGED_DURING_CRAWL";
// Failures that a roster changing mid-crawl can cause; a fresh crawl usually succeeds.
const RETRYABLE_CRAWL_ERRORS = new Set([
  ROSTER_CHANGED,
  "RECORD_COUNT_MISMATCH",
  "CONFLICTING_DUPLICATE_BOOKING_NUMBER"
]);
const MAX_CRAWL_ATTEMPTS = 3;

async function crawlRoster(
  config: SheriffRosterSiteConfig,
  options: SheriffRosterAdapterOptions,
  context: AdapterContext
): Promise<SheriffRoster> {
  const site = rosterSite(config);
  const pending: string[] = [config.sourceUrl];
  const visited = new Set<string>();
  const recordsByBooking = new Map<string, SheriffRoster["records"][number]>();
  const truncatedByBooking = new Map<string, TruncatedCharges>();
  let declaredTotal: number | null = null;
  let unlinkedPages = 0;

  for (;;) {
    if (pending.length === 0) {
      const next = unlinkedRosterPhpPage(config, visited, recordsByBooking.size, declaredTotal);
      if (next === null || unlinkedPages >= MAX_UNLINKED_PAGES) break;
      unlinkedPages += 1;
      pending.push(next);
    }
    const currentUrl = site.canonicalPageUrl(pending.shift() ?? "");
    if (currentUrl === null || visited.has(currentUrl)) continue;
    if (visited.size >= MAX_PAGES) throw new Error("PAGE_LIMIT_REACHED");
    visited.add(currentUrl);
    const response = await options.fetch(currentUrl, {
      method: "GET",
      redirect: "error",
      signal: context.signal,
      headers: { accept: "text/html", "accept-encoding": "identity" }
    });
    if (!response.ok) throw new Error(`HTTP_${response.status}`);
    const html = await response.text();
    if (!html || html.length > MAX_PAGE_BYTES) throw new Error("RESPONSE_SIZE");
    let parsed: ReturnType<typeof parsePage>;
    try {
      parsed = parsePage(html, currentUrl, config, site);
    } catch (error) {
      if (error instanceof Error && error.message === "ROSTER_HEADING_MISSING") {
        context.logger.warn("sheriff_roster.heading_missing", {
          adapterKey: config.adapterKey,
          page: visited.size,
          shapes: headingShapes(html)
        });
      }
      throw error;
    }
    declaredTotal ??= parsed.declaredCount;
    // A booking or release while we page through shifts entries between pages.
    if (parsed.declaredCount !== declaredTotal) throw new Error(ROSTER_CHANGED);
    for (const record of parsed.records) {
      const previous = recordsByBooking.get(record.bookingNumber);
      if (previous && JSON.stringify(previous) !== JSON.stringify(record)) {
        throw new Error("CONFLICTING_DUPLICATE_BOOKING_NUMBER");
      }
      recordsByBooking.set(record.bookingNumber, record);
    }
    for (const entry of parsed.truncated) truncatedByBooking.set(entry.bookingNumber, entry);
    for (const pageUrl of parsed.pageUrls) {
      if (!visited.has(pageUrl) && !pending.includes(pageUrl)) pending.push(pageUrl);
    }
  }
  if (recordsByBooking.size > MAX_RECORDS) throw new Error("RECORD_LIMIT_REACHED");
  // The first page's "Inmate Roster (N)" heading is the source total; a short crawl must fail.
  if (declaredTotal === null || recordsByBooking.size !== declaredTotal) {
    throw new Error("RECORD_COUNT_MISMATCH");
  }
  if (truncatedByBooking.size > 0 && config.layout !== "inmate-roster-path") {
    throw new Error("CHARGES_TRUNCATED");
  }
  if (truncatedByBooking.size > MAX_PROFILE_PAGES) throw new Error("PROFILE_LIMIT_REACHED");
  for (const entry of truncatedByBooking.values()) {
    const record = recordsByBooking.get(entry.bookingNumber);
    if (!record) throw new Error("PROFILE_RECORD_MISSING");
    const response = await options.fetch(entry.profileUrl, {
      method: "GET",
      redirect: "error",
      signal: context.signal,
      headers: { accept: "text/html", "accept-encoding": "identity" }
    });
    // A person released while we read the roster no longer has a profile page.
    if (response.status === 404) throw new Error(ROSTER_CHANGED);
    if (!response.ok) throw new Error(`HTTP_${response.status}`);
    const html = await response.text();
    if (!html || html.length > MAX_PAGE_BYTES) throw new Error("RESPONSE_SIZE");
    recordsByBooking.set(entry.bookingNumber, {
      ...record,
      charges: parseProfileCharges(html, config, entry)
    });
  }
  const records = [...recordsByBooking.values()];
  // A roster of real size where nobody has a charge means the charge field moved or vanished.
  if (
    records.length >= MIN_RECORDS_FOR_CHARGE_CHECK &&
    records.every((r) => r.charges.length === 0)
  ) {
    throw new Error("CHARGES_MISSING");
  }
  return SheriffRosterSchema.parse({ records, validEmptyMarker: declaredTotal === 0 });
}

async function requestRoster(
  config: SheriffRosterSiteConfig,
  options: SheriffRosterAdapterOptions,
  context: AdapterContext
): Promise<SheriffRoster> {
  if (context.source.sourceUrl !== config.sourceUrl) throw new Error("SOURCE_URL_MISMATCH");
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await crawlRoster(config, options, context);
    } catch (error) {
      const retryable = error instanceof Error && RETRYABLE_CRAWL_ERRORS.has(error.message);
      if (!retryable || attempt >= MAX_CRAWL_ATTEMPTS) throw error;
    }
  }
}

function monetaryBond(
  text: string | null,
  bookingId: string,
  options: SheriffRosterAdapterOptions
) {
  if (!text) return [];
  const match = text.replace(/,/g, "").match(/^\$(\d+)(?:\.(\d{2}))?$/);
  if (!match) return [];
  const amountMinor = Number(match[1]) * 100 + Number(match[2] ?? "0");
  if (!Number.isSafeInteger(amountMinor) || amountMinor < 0) return [];
  const bond: BondEntry = {
    id: options.createId("bond", `${bookingId}|${text}`),
    bookingId,
    sequence: 0,
    sourceLabel: "Bond",
    note:
      amountMinor === 0 ? "The source displays $0.00; this is not interpreted as no bond." : null,
    state: "monetary",
    amountMinor,
    currency: "USD"
  };
  return [bond];
}

export function createSheriffRosterSiteAdapter(
  config: SheriffRosterSiteConfig,
  options: SheriffRosterAdapterOptions
): SourceAdapter<SheriffRoster, SheriffRoster, SheriffRoster> {
  const nowMs = options.nowMs ?? (() => Date.now());
  const fail = (context: AdapterContext, stage: AdapterStage, error: unknown) =>
    classify(config, context, stage, error);
  return {
    key: config.adapterKey,
    adapterVersion: "1.0.0",
    parserVersion: config.parserVersion,
    async fetch(context): Promise<FetchResult<SheriffRoster>> {
      try {
        return { ok: true, value: await requestRoster(config, options, context) };
      } catch (error) {
        return { ok: false, failure: fail(context, "fetch", error) };
      }
    },
    validate(payload, context): Promise<ValidationResult<SheriffRoster>> {
      const result = SheriffRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: fail(context, "validate", result.error) }
      );
    },
    parse(payload, context): Promise<ParseResult<SheriffRoster>> {
      const result = SheriffRosterSchema.safeParse(payload);
      return Promise.resolve(
        result.success
          ? { ok: true, value: result.data }
          : { ok: false, failure: fail(context, "parse", result.error) }
      );
    },
    interpretEmptyResult(payload): Promise<EmptyResultInterpretation> {
      return Promise.resolve(
        payload.records.length === 0 && payload.validEmptyMarker
          ? {
              kind: "valid_empty",
              recordCount: 0,
              evidence: `The official ${config.countyName} current-inmate roster explicitly reported zero records.`
            }
          : { kind: "not_empty", recordCount: payload.records.length }
      );
    },
    normalize(payload, emptyResult, context): Promise<NormalizationResult> {
      try {
        const snapshotId = options.createId("snapshot", `${context.source.id}|${context.runId}`);
        const bookings: Booking[] = payload.records.map((record, sourceOrder) => {
          const bookingId = options.createId("booking", record.bookingNumber);
          const charges: Charge[] = record.charges.map((description, sequence) => ({
            id: options.createId("charge", `${record.bookingNumber}|${sequence}|${description}`),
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
              id: options.createId("person", `${record.bookingNumber}|${record.displayName}`),
              snapshotId,
              displayName: record.displayName,
              sourceDisplayText: record.displayName
            },
            bookingIdentifier: {
              value: record.bookingNumber,
              sourceLabel: "Booking #",
              sourceIdentifiesAsBookingIdentifier: true
            },
            custodyScope: "current_custody" as const,
            bookedAt: null,
            releasedAt: null,
            facilityId: options.facilityId,
            charges,
            bondEntries: monetaryBond(record.bondText, bookingId, options),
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
        return Promise.resolve({ ok: false, failure: fail(context, "normalize", error) });
      }
    },
    async healthCheck(context): Promise<SourceHealth> {
      const started = nowMs();
      try {
        await requestRoster(config, options, context);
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
          failure: fail(context, "health_check", error)
        };
      }
    },
    classifyFailure(error, stage, context) {
      return fail(context, stage, error);
    }
  };
}
