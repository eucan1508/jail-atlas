import { describe, expect, it } from "vitest";

import type { AdapterContext } from "./contracts.js";
import {
  KNOX_COUNTY_OH_ADAPTER_KEY,
  KNOX_COUNTY_OH_CURRENT_SOURCE_URL,
  createKnoxCountyOhSourceAdapter,
  formatKnoxCharge,
  parseKnoxRosterPages
} from "./knox-county-oh.js";
import type { PdfTextItem, PdfTextPage } from "./pdf-text.js";
import { sourceAdapterRegistry } from "./registry.js";
import { runSourceAdapter } from "./runner.js";

type Person = Readonly<{
  name: string;
  arrested: string;
  hold: string;
  charges: readonly string[];
}>;

const item = (text: string, x: number, y: number): PdfTextItem => ({ text, x, y });

// Lays out people the way the report prints them, three to a page.
function report(
  people: readonly Person[],
  { printed = "Printed on January 1, 2000", total = people.length, chargesX = 565 } = {}
): PdfTextPage[] {
  const chunks: Person[][] = [];
  for (let index = 0; index < people.length; index += 3)
    chunks.push(people.slice(index, index + 3));
  return chunks.map((chunk, pageIndex) => {
    const items: PdfTextItem[] = [
      item(`Page ${pageIndex + 1} of ${chunks.length}`, 686, 39),
      item("Front Mugshot", 55, 558),
      item("Last, First Middle Name", 151, 558),
      item("Initial Arrest", 301, 558),
      item("Hold Reasons", 367, 558),
      item("Charges for All Hold Reasons - New Lines", chargesX, 558)
    ];
    if (pageIndex === 0) items.push(item("Website Inmate Info", 49, 590), item(printed, 599, 590));
    chunk.forEach((person, index) => {
      const top = 538 - index * 150;
      items.push(
        item(person.name, 151, top),
        item(person.arrested, 301, top),
        item(person.hold, 367, top)
      );
      person.charges.forEach((line, row) => items.push(item(line, chargesX, top - row * 9.5)));
    });
    if (pageIndex === chunks.length - 1) items.push(item(`Total Records: ${total}`, 49, 60));
    return items;
  });
}

function filler(count: number): Person[] {
  return Array.from({ length: count }, (_, index) => ({
    name: `TESTER, FILLER ${index}`,
    arrested: "12/31/99",
    hold: "Charge: 2913.02A1 - Synthetic Theft _",
    charges: ["2913.02A1 - Synthetic Theft _ without consent"]
  }));
}

const alpha: Person = {
  name: "TESTER, ALPHA",
  arrested: "12/30/99",
  hold: "Charge: 2903.13A - Synthetic Assault _",
  charges: [
    "2903.13A - Synthetic Assault _ knowingly cause harm to",
    "another\\'s unborn",
    "2919.27A2 - Synthetic Violating protection order - issued",
    "pursuant to section 2151.34, 2903.213, or 2903.214 of the",
    "Revised Code;",
    "2917.11 E3d - Synthetic DOC/P in a medical facility",
    "2921.12A1 - Synthetic Tampering w/ Evidence _ alter,"
  ]
};

function context(): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000401",
    source: {
      id: "00000000-0000-4000-8000-000000000402",
      officialInstitutionId: "00000000-0000-4000-8000-000000000403",
      sourceUrl: KNOX_COUNTY_OH_CURRENT_SOURCE_URL,
      sourceType: "official_county",
      officialInstitutionUrl: "https://official.example.test/knox/",
      relationshipEvidenceUrl: "https://official.example.test/knox/sheriff/",
      evidenceDescription: "Synthetic Knox County adapter test evidence.",
      verifiedAt: "2000-01-01T12:00:00.000Z",
      lastCheckedAt: null,
      lastSuccessAt: null,
      lastError: null,
      parserVersion: "1.0.0",
      sourceStatus: "verification_pending",
      custodyDataScope: ["current_custody"],
      retentionScope: { kind: "current_only", description: "Synthetic current-only scope." },
      adapterKey: KNOX_COUNTY_OH_ADAPTER_KEY,
      publicationApproved: false
    },
    requestedAt: "2000-01-01T12:00:00.000Z",
    traceId: "synthetic-knox-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function adapter(pages: PdfTextPage[]) {
  let sequence = 1;
  return createKnoxCountyOhSourceAdapter({
    fetch: () => Promise.resolve(new Response("%PDF-1.7 synthetic", { status: 200 })),
    facilityId: "00000000-0000-4000-8000-000000000404",
    createId: () => `00000000-0000-4000-8000-${String(sequence++).padStart(12, "0")}`,
    extractPdfPages: () => Promise.resolve(pages)
  });
}

describe("Knox County, OH inmate info report adapter", () => {
  it("is not enabled in the default registry", () => {
    expect(sourceAdapterRegistry.has(KNOX_COUNTY_OH_ADAPTER_KEY)).toBe(false);
  });

  it("splits the section from the offense and drops a cut-off detail", () => {
    expect(formatKnoxCharge("2925.11A - Synthetic Possession of Drugs")).toEqual({
      statuteCode: "2925.11A",
      description: "Synthetic Possession of Drugs"
    });
    expect(formatKnoxCharge("2919.25A - Synthetic Violence _ harm_Synthetic Assault")).toEqual({
      statuteCode: "2919.25A",
      description: "Synthetic Violence - harm - Synthetic Assault"
    });
    expect(formatKnoxCharge("Synthetic Warrant - Synthetic Warrant")).toEqual({
      statuteCode: null,
      description: "Synthetic Warrant"
    });
    expect(() => formatKnoxCharge("Synthetic Warrant - Other Thing")).toThrow("CHARGE_UNREADABLE");
    expect(() => formatKnoxCharge("synthetic offense")).toThrow("CHARGE_UNREADABLE");
    expect(() => formatKnoxCharge("2921.12A1 - Synthetic alter,")).toThrow("CHARGE_CUT_OFF");
  });

  it("reads the full charges column and keeps no arrest dates or cut hold reasons", async () => {
    const result = await runSourceAdapter(adapter(report([alpha, ...filler(40)])), context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.recordCount).toBe(41);
    const first = result.snapshot.bookings[0]!;
    expect(first.person.displayName).toBe("TESTER, ALPHA");
    expect(first.charges.map((charge) => [charge.statuteCode, charge.description])).toEqual([
      ["2903.13A", "Synthetic Assault - knowingly cause harm to another's unborn"],
      [
        "2919.27A2",
        "Synthetic Violating protection order - issued pursuant to section 2151.34, 2903.213, or 2903.214 of the Revised Code"
      ],
      ["2917.11 E3d", "Synthetic DOC/P in a medical facility"],
      ["2921.12A1", "Synthetic Tampering w/ Evidence"]
    ]);
    const serialized = JSON.stringify(result.snapshot);
    for (const excluded of ["12/30/99", "Charge: 2903.13A"]) {
      expect(serialized).not.toContain(excluded);
    }
  });

  it("reads a first hold that has no section, such as a warrant", () => {
    const warrant: Person = {
      ...alpha,
      charges: [
        "Synthetic Outstanding Warrant - Synthetic",
        "Outstanding Warrant",
        "2925.11A - Synthetic Possession of Drugs"
      ]
    };
    const roster = parseKnoxRosterPages(
      report([warrant, ...filler(40)]),
      "2000-01-01T12:00:00.000Z"
    );
    expect(roster.records[0]!.charges).toEqual([
      { statuteCode: null, description: "Synthetic Outstanding Warrant" },
      { statuteCode: "2925.11A", description: "Synthetic Possession of Drugs" }
    ]);
  });

  it("fails closed on a stale, cut-off, miscounted, or reshaped report", () => {
    const people = [alpha, ...filler(40)];
    const cases: [PdfTextPage[], string][] = [
      [report(people, { printed: "Printed on December 1, 1999" }), "REPORT_STALE"],
      [report(people, { printed: "Printed 1/1/2000" }), "PRINT_DATE_MISSING"],
      [report(people).slice(0, -1), "PAGE_NUMBERS_BROKEN"],
      [report(people, { total: 40 }), "ROSTER_COUNT_MISMATCH"],
      [report(people, { chargesX: 520 }), "COLUMNS_MOVED"],
      [report(filler(20)), "Too small"],
      [report([alpha, alpha, ...filler(40)]), "DUPLICATE_BOOKING"],
      [report([{ ...alpha, name: "TESTER ALPHA" }, ...filler(40)]), "NAME_UNREADABLE"],
      [report([{ ...alpha, arrested: "" }, ...filler(40)]), "ARREST_DATE_MISSING"],
      [
        report([{ ...alpha, charges: ["continued text"] }, ...filler(40)]),
        "CONTINUATION_WITHOUT_CHARGE"
      ],
      [
        report(
          filler(41).map((person, index) => (index < 6 ? { ...person, charges: [] } : person))
        ),
        "CHARGES_MISSING"
      ]
    ];
    for (const [pages, message] of cases) {
      expect(() => parseKnoxRosterPages(pages, "2000-01-01T12:00:00.000Z"), message).toThrow(
        message
      );
    }
  });
});
