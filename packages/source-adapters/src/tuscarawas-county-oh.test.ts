import { describe, expect, it } from "vitest";

import type { AdapterContext } from "./contracts.js";
import type { PdfTextItem, PdfTextPage } from "./pdf-text.js";
import { sourceAdapterRegistry } from "./registry.js";
import { runSourceAdapter } from "./runner.js";
import {
  TUSCARAWAS_COUNTY_OH_ADAPTER_KEY,
  TUSCARAWAS_COUNTY_OH_CURRENT_SOURCE_URL,
  createTuscarawasCountyOhSourceAdapter,
  formatTuscarawasCharge,
  parseTuscarawasRosterPages
} from "./tuscarawas-county-oh.js";

type Person = Readonly<{ name: string; booked: string; holds: readonly string[] }>;

const item = (text: string, x: number, y: number): PdfTextItem => ({ text, x, y });

// Lays out people the way the report prints them, three to a page.
function report(
  people: readonly Person[],
  { printed = "Printed on January 1, 2000", total = people.length } = {}
): PdfTextPage[] {
  const chunks: Person[][] = [];
  for (let index = 0; index < people.length; index += 3)
    chunks.push(people.slice(index, index + 3));
  return chunks.map((chunk, pageIndex) => {
    const items: PdfTextItem[] = [item(`Page ${pageIndex + 1} of ${chunks.length}`, 506, 39)];
    if (pageIndex === 0)
      items.push(item("Website - Current Inmates", 49, 670), item(printed, 419, 670));
    chunk.forEach((person, index) => {
      const top = 638 - index * 155;
      items.push(
        item(person.name, 49, top),
        item("Booking Date/Time", 187, top - 12),
        item(person.booked, 193, top - 30),
        item("Male", 295, top - 30),
        item("01/01/80", 397, top - 30),
        item("Hold Reasons", 187, top - 54)
      );
      person.holds.forEach((hold, line) => items.push(item(hold, 193, top - 72 - line * 9)));
    });
    if (pageIndex === chunks.length - 1) items.push(item(`Total Records: ${total}`, 49, 60));
    return items;
  });
}

function filler(count: number): Person[] {
  return Array.from({ length: count }, (_, index) => ({
    name: `TESTER, FILLER ${index}`,
    booked: "12/31/99 10:00",
    holds: ["2913.02A1 - Synthetic Theft - M1"]
  }));
}

const alpha: Person = {
  name: "TESTER, ALPHA",
  booked: "12/30/99 08:15",
  holds: [
    "2903.11A1 - Synthetic Assault _ victim seriously harmed",
    "2911.12A1 - Synthetic Burglary _ trespass in an occupied structure when another person is",
    "present - F2",
    "2919.27A1 - Synthetic Violate Protection Order",
    "- M1"
  ]
};

function context(): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000301",
    source: {
      id: "00000000-0000-4000-8000-000000000302",
      officialInstitutionId: "00000000-0000-4000-8000-000000000303",
      sourceUrl: TUSCARAWAS_COUNTY_OH_CURRENT_SOURCE_URL,
      sourceType: "official_sheriff",
      officialInstitutionUrl: "https://official.example.test/tuscarawas/",
      relationshipEvidenceUrl: "https://official.example.test/tuscarawas/jail/",
      evidenceDescription: "Synthetic Tuscarawas County adapter test evidence.",
      verifiedAt: "2000-01-01T12:00:00.000Z",
      lastCheckedAt: null,
      lastSuccessAt: null,
      lastError: null,
      parserVersion: "1.0.0",
      sourceStatus: "verification_pending",
      custodyDataScope: ["current_custody"],
      retentionScope: { kind: "current_only", description: "Synthetic current-only scope." },
      adapterKey: TUSCARAWAS_COUNTY_OH_ADAPTER_KEY,
      publicationApproved: false
    },
    requestedAt: "2000-01-01T12:00:00.000Z",
    traceId: "synthetic-tuscarawas-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function adapter(pages: PdfTextPage[]) {
  let sequence = 1;
  return createTuscarawasCountyOhSourceAdapter({
    fetch: () => Promise.resolve(new Response("%PDF-1.7 synthetic", { status: 200 })),
    facilityId: "00000000-0000-4000-8000-000000000304",
    createId: () => `00000000-0000-4000-8000-${String(sequence++).padStart(12, "0")}`,
    extractPdfPages: () => Promise.resolve(pages)
  });
}

describe("Tuscarawas County, OH current inmates report adapter", () => {
  it("is not enabled in the default registry", () => {
    expect(sourceAdapterRegistry.has(TUSCARAWAS_COUNTY_OH_ADAPTER_KEY)).toBe(false);
  });

  it("splits the section from the offense and spells out the degree", () => {
    expect(formatTuscarawasCharge("2925.11 - Synthetic Possession of Drugs - F5")).toEqual({
      statuteCode: "2925.11",
      description: "Synthetic Possession of Drugs (F5)"
    });
    expect(() => formatTuscarawasCharge("Synthetic offense - F5")).toThrow("CHARGE_UNREADABLE");
  });

  it("joins wrapped hold reasons and keeps no booking times, sex, or birth dates", async () => {
    const result = await runSourceAdapter(adapter(report([alpha, ...filler(40)])), context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.recordCount).toBe(41);
    const first = result.snapshot.bookings[0]!;
    expect(first.person.displayName).toBe("TESTER, ALPHA");
    expect(first.charges.map((charge) => [charge.statuteCode, charge.description])).toEqual([
      ["2903.11A1", "Synthetic Assault - victim seriously harmed"],
      [
        "2911.12A1",
        "Synthetic Burglary - trespass in an occupied structure when another person is present (F2)"
      ],
      ["2919.27A1", "Synthetic Violate Protection Order (M1)"]
    ]);
    const serialized = JSON.stringify(result.snapshot);
    for (const excluded of ["12/30/99", "08:15", "Male", "01/01/80"]) {
      expect(serialized).not.toContain(excluded);
    }
  });

  it("fails closed on a stale, cut-off, miscounted, or reshaped report", () => {
    const people = [alpha, ...filler(40)];
    const cutOff = report(people).slice(0, -1);
    const cases: [PdfTextPage[], string][] = [
      [report(people, { printed: "Printed on December 1, 1999" }), "REPORT_STALE"],
      [report(people, { printed: "Printed 1/1/2000" }), "PRINT_DATE_MISSING"],
      [cutOff, "PAGE_NUMBERS_BROKEN"],
      [report(people, { total: 40 }), "ROSTER_COUNT_MISMATCH"],
      [report(filler(20)), "Too small"],
      [report([alpha, alpha, ...filler(40)]), "DUPLICATE_BOOKING"],
      [report([{ ...alpha, name: "TESTER ALPHA" }, ...filler(40)]), "NAME_UNREADABLE"],
      [
        report([{ ...alpha, holds: ["continued text - F5"] }, ...filler(40)]),
        "CONTINUATION_WITHOUT_CHARGE"
      ],
      [
        report(filler(41).map((person, index) => (index < 6 ? { ...person, holds: [] } : person))),
        "CHARGES_MISSING"
      ]
    ];
    for (const [pages, message] of cases) {
      expect(() => parseTuscarawasRosterPages(pages, "2000-01-01T12:00:00.000Z"), message).toThrow(
        message
      );
    }
  });
});
