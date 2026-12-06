import { describe, expect, it } from "vitest";

import type { AdapterContext } from "./contracts.js";
import {
  LAKE_COUNTY_OH_ADAPTER_KEY,
  LAKE_COUNTY_OH_CURRENT_SOURCE_URL,
  createLakeCountyOhSourceAdapter,
  latestLakeReportDate,
  parseLakeCharges,
  parseLakeReportPages
} from "./lake-county-oh.js";
import type { PdfTextItem, PdfTextPage } from "./pdf-text.js";
import { sourceAdapterRegistry } from "./registry.js";
import { runSourceAdapter } from "./runner.js";

type Person = Readonly<{
  booking: string;
  group?: "A" | "J";
  names: readonly string[];
  charges: readonly string[];
}>;

const item = (text: string, x: number, y: number): PdfTextItem => ({ text, x, y });

// Lays out people the way the daily report prints them, four rows to a page.
function report(people: readonly Person[], { printed = "1/1/2000 5:56 AM" } = {}): PdfTextPage[] {
  const chunks: Person[][] = [];
  for (let index = 0; index < people.length; index += 4)
    chunks.push(people.slice(index, index + 4));
  return chunks.map((chunk, pageIndex) => {
    const items: PdfTextItem[] = [
      item("Lake County Adult Detention Facility", 299, 565),
      item(printed, 654, 566),
      item("Daily In Custody Report w/ Picture", 305, 538),
      item("Name", 23, 504),
      item("BK#", 256, 504),
      item(`Page ${pageIndex + 1}`, 630, 32)
    ];
    chunk.forEach((person, index) => {
      const top = 480 - index * 92;
      items.push(
        item(person.group ?? "A", 207, top),
        item("W M", 220, top),
        item(person.booking, 243, top),
        item("HOLDS LCSO", 207, top - 12),
        item("1/1/2000 10:20 AM", 634, top),
        item("2/1/2000 9:00 AM", 636, top - 12),
        item("3", 763, top)
      );
      person.names.forEach((name, line) => items.push(item(name, 23, top - 1 - line * 10)));
      items.push(
        item("DOB", 23, top - 14 - person.names.length * 10),
        item("01/01/1980", 53, top - 14 - person.names.length * 10)
      );
      person.charges.forEach((line, offset) => items.push(item(line, 327, top + 1 - offset * 10)));
    });
    return items;
  });
}

function filler(count: number): Person[] {
  return Array.from({ length: count }, (_, index) => ({
    booking: String(1999000000 + index),
    names: [`TESTER, FILLER ${index}`],
    charges: ["SYNTHETIC THEFT M/ IL/ 00CRB1/ $500.00/ CASS/ ACTI"]
  }));
}

const alpha: Person = {
  booking: "2000000001",
  names: ["TESTER-LONGNAME, ALPHA", "Junior"],
  charges: [
    "SYNTHETIC ASSAULT F/ IL/ 00CRA1/ $5,085.00/ CASS/ ACTI SYNTHETIC",
    "TRESPASS;KNOWINGLY ENTER / SENT/ 00CRB2/ $0.00/ NOBD/",
    "INAC SYNTHETIC CONDUCT _ INTOXICATED M/ AWST/ / / / ACTI"
  ]
};

function context(): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000301",
    source: {
      id: "00000000-0000-4000-8000-000000000302",
      officialInstitutionId: "00000000-0000-4000-8000-000000000303",
      sourceUrl: LAKE_COUNTY_OH_CURRENT_SOURCE_URL,
      sourceType: "official_sheriff",
      officialInstitutionUrl: "https://official.example.test/lake/",
      relationshipEvidenceUrl: "https://official.example.test/lake/jail/",
      evidenceDescription: "Synthetic Lake County adapter test evidence.",
      verifiedAt: "2000-01-01T12:00:00.000Z",
      lastCheckedAt: null,
      lastSuccessAt: null,
      lastError: null,
      parserVersion: "1.0.0",
      sourceStatus: "verification_pending",
      custodyDataScope: ["current_custody"],
      retentionScope: { kind: "current_only", description: "Synthetic current-only scope." },
      adapterKey: LAKE_COUNTY_OH_ADAPTER_KEY,
      publicationApproved: false
    },
    requestedAt: "2000-01-01T12:00:00.000Z",
    traceId: "synthetic-lake-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function adapter(
  pages: PdfTextPage[],
  listing = '<A HREF="/JailRoster/JailRosterFiles/1999-12-31_PICTURE.pdf">x</A><A HREF="/JailRoster/JailRosterFiles/2000-01-01_PICTURE.pdf">x</A>'
) {
  let sequence = 1;
  const requested: string[] = [];
  const created = createLakeCountyOhSourceAdapter({
    fetch: (input) => {
      requested.push(input);
      return Promise.resolve(
        input.endsWith(".pdf")
          ? new Response("%PDF-1.7 synthetic", { status: 200 })
          : new Response(listing, { status: 200 })
      );
    },
    facilityId: "00000000-0000-4000-8000-000000000304",
    createId: () => `00000000-0000-4000-8000-${String(sequence++).padStart(12, "0")}`,
    extractPdfPages: () => Promise.resolve(pages)
  });
  return { created, requested };
}

describe("Lake County, OH daily in-custody report adapter", () => {
  it("is not enabled in the default registry", () => {
    expect(sourceAdapterRegistry.has(LAKE_COUNTY_OH_ADAPTER_KEY)).toBe(false);
  });

  it("picks the newest daily report in the folder", () => {
    expect(
      latestLakeReportDate(
        '<A HREF="/JailRoster/JailRosterFiles/2000-01-02_PICTURE.pdf"><A HREF="/JailRoster/JailRosterFiles/2000-01-10_PICTURE.pdf"><A HREF="/JailRoster/JailRosterFiles/2010-Release.xls">'
      )
    ).toBe("2000-01-10");
    expect(() => latestLakeReportDate("<html></html>")).toThrow("DAILY_REPORT_MISSING");
  });

  it("splits the charge column into charges, with blank fields allowed", () => {
    expect(
      parseLakeCharges(
        "SYNTHETIC ASSAULT; CAUSE HARM / AWST/ / $5,000.00/ C/S/ SYNTHETIC ASSAULT / OTHR/ 00CR1/ $0.00/ 10PR/ POST"
      )
    ).toEqual([
      { description: "SYNTHETIC ASSAULT; CAUSE HARM" },
      { description: "SYNTHETIC ASSAULT" }
    ]);
    expect(() => parseLakeCharges("SYNTHETIC ASSAULT / AWST/ 00CR1")).toThrow("CHARGE_UNREADABLE");
  });

  it("reads the newest report, joins wrapped lines, and keeps no photos, dates, or bonds", async () => {
    const pages = report([
      alpha,
      { ...filler(1)[0]!, booking: "2000000002", group: "J" },
      ...filler(120)
    ]);
    const { created, requested } = adapter(pages);
    const result = await runSourceAdapter(created, context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(requested).toContain(
      "https://webapps.lakecountyohio.gov/JailRoster/JailRosterFiles/2000-01-01_PICTURE.pdf"
    );
    // The juvenile is left out.
    expect(result.snapshot.recordCount).toBe(121);
    const first = result.snapshot.bookings[0]!;
    expect(first.person.displayName).toBe("TESTER-LONGNAME, ALPHA Junior");
    expect(first.charges.map((charge) => charge.description)).toEqual([
      "SYNTHETIC ASSAULT (Felony)",
      "SYNTHETIC TRESPASS;KNOWINGLY ENTER",
      "SYNTHETIC CONDUCT - INTOXICATED (Misdemeanor)"
    ]);
    const serialized = JSON.stringify(result.snapshot);
    for (const excluded of ["2000000001", "01/01/1980", "00CRA1", "5,085", "LCSO", "10:20"]) {
      expect(serialized).not.toContain(excluded);
    }
  });

  it("refuses a stale folder before downloading the report", async () => {
    const { created, requested } = adapter(
      report(filler(120)),
      '<A HREF="/JailRoster/JailRosterFiles/1999-12-01_PICTURE.pdf">'
    );
    const result = await runSourceAdapter(created, context());
    expect(result.ok).toBe(false);
    expect(requested.some((url) => url.endsWith(".pdf"))).toBe(false);
  });

  it("fails closed on a stale, damaged, short, or reshaped report", () => {
    const people = [alpha, ...filler(120)];
    const pages = report(people);
    const cases: [PdfTextPage[], string][] = [
      [report(people, { printed: "12/1/1999 5:56 AM" }), "REPORT_STALE"],
      [[pages[0]!, pages[2]!], "PAGE_NUMBERS_BROKEN"],
      [
        pages.map((page) =>
          page.filter((entry) => entry.text !== "Daily In Custody Report w/ Picture")
        ),
        "SOURCE_IDENTITY_MISMATCH"
      ],
      [report(filler(20)), "Too small"],
      [report([alpha, alpha, ...filler(120)]), "DUPLICATE_BOOKING"],
      [report([{ ...alpha, names: ["TESTER ALPHA"] }, ...filler(120)]), "NAME_UNREADABLE"],
      [
        report([{ ...alpha, charges: ["SYNTHETIC ASSAULT F/ IL/ 00CRA1"] }, ...filler(120)]),
        "CHARGE_UNREADABLE"
      ],
      [
        report(
          filler(121).map((person, index) => (index < 14 ? { ...person, charges: [] } : person))
        ),
        "CHARGES_MISSING"
      ]
    ];
    for (const [input, message] of cases) {
      expect(() => parseLakeReportPages(input, "2000-01-01T12:00:00.000Z"), message).toThrow(
        message
      );
    }
  });
});
