import { describe, expect, it } from "vitest";

import {
  ATHENS_CLARKE_COUNTY_GA_ADAPTER_KEY,
  ATHENS_CLARKE_COUNTY_GA_CURRENT_SOURCE_URL,
  createAthensClarkeCountyGaSourceAdapter,
  formatAthensCharge,
  parseAthensRosterHtml
} from "./athens-clarke-county-ga.js";
import type { AdapterContext } from "./contracts.js";
import { sourceAdapterRegistry } from "./registry.js";
import { runSourceAdapter } from "./runner.js";

type Person = Readonly<{ booking: string; name: string; charge: string }>;

const HEADERS = [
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
];

function page(
  people: readonly Person[],
  { heading = "CURRENT PRISONER LISTING-DISPLAYS FIRST CHARGE ONLY", closed = true } = {}
): string {
  const rows = people
    .map(
      (person, index) => `
<TR ALIGN=center VALIGN=middle>
<TD ALIGN=center><FONT SIZE=-1>${900000 + index}</FONT></TD>
<TD ALIGN=left nowrap="nowrap"><FONT SIZE=-1><a href="detailsNEW.asp?id=-${900000 + index}&bid=${person.booking}&pg=1&curr=yes&rw=2">${person.name}</a></FONT></TD>
<TD ALIGN=center><FONT SIZE=-1>SYNTHETIC</FONT></TD>
<TD ALIGN=center><FONT SIZE=-1>SYNTHETIC</FONT></TD>
<TD ALIGN=center><FONT SIZE=-1>1/1/2000 1:00:00 PM</FONT></TD>
<TD ALIGN=center width="300px"><FONT SIZE=-1>${person.charge}</FONT></TD>
<TD ALIGN=center><FONT SIZE=-1>$1,500.00</FONT></TD>
<TD ALIGN=center><FONT SIZE=-1>SY00CR0001</FONT></TD>
<TD ALIGN=center><FONT SIZE=-1>2000-00000001</FONT></TD>
<TD ALIGN=center><FONT SIZE=-1>1999</FONT></TD>
<!--<TD ALIGN=center><FONT SIZE=-1></FONT></TD>-->
</TR>`
    )
    .join("");
  return `<html lang="en"><head><title>Athens-Clarke County, GA - Official Website - Sheriff</title></head>
<header><h1><CAPTION ALIGN=top><FONT SIZE=+1><B>${heading}</B></FONT></CAPTION></h1></header>
<TABLE BORDER align=center>
<main>
<TR ALIGN=center VALIGN=middle>
${HEADERS.map((header) => `<TH><FONT SIZE=-1>${header}</FONT></TH>`).join("\n")}
</TR>
<TR ALIGN=center VALIGN=middle>
${rows}
</main>
${closed ? "</TABLE>\r\n" : ""}`;
}

function filler(count: number, charge = "SYNTHETIC OFFENSE") {
  return Array.from({ length: count }, (_, index) => ({
    booking: `2000-${String(index).padStart(8, "0")}`,
    name: `TESTER, FILLER ${index}`,
    charge
  }));
}

const alpha: Person = {
  booking: "1999-00000001",
  name: "TESTER,  ALPHA",
  charge: "SYNTHETIC BATTERY - FAMILY VIOLENCE - 1ST OFFENSE - ST00CR1792"
};

function context(): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000401",
    source: {
      id: "00000000-0000-4000-8000-000000000402",
      officialInstitutionId: "00000000-0000-4000-8000-000000000403",
      sourceUrl: ATHENS_CLARKE_COUNTY_GA_CURRENT_SOURCE_URL,
      sourceType: "official_sheriff",
      officialInstitutionUrl: "https://official.example.test/athens/",
      relationshipEvidenceUrl: "https://official.example.test/athens/jail/",
      evidenceDescription: "Synthetic Athens-Clarke County adapter test evidence.",
      verifiedAt: "2000-01-01T12:00:00.000Z",
      lastCheckedAt: null,
      lastSuccessAt: null,
      lastError: null,
      parserVersion: "1.0.0",
      sourceStatus: "verification_pending",
      custodyDataScope: ["current_custody"],
      retentionScope: { kind: "current_only", description: "Synthetic current-only scope." },
      adapterKey: ATHENS_CLARKE_COUNTY_GA_ADAPTER_KEY,
      publicationApproved: false
    },
    requestedAt: "2000-01-01T12:00:00.000Z",
    traceId: "synthetic-athens-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function adapter(html: string) {
  let sequence = 1;
  return createAthensClarkeCountyGaSourceAdapter({
    fetch: () => Promise.resolve(new Response(html, { status: 200 })),
    facilityId: "00000000-0000-4000-8000-000000000404",
    createId: () => `00000000-0000-4000-8000-${String(sequence++).padStart(12, "0")}`
  });
}

describe("Athens-Clarke County, GA jail list adapter", () => {
  it("is not enabled in the default registry", () => {
    expect(sourceAdapterRegistry.has(ATHENS_CLARKE_COUNTY_GA_ADAPTER_KEY)).toBe(false);
  });

  it("drops a trailing case or serial number but keeps an offense ending", () => {
    expect(formatAthensCharge("ARMED ROBBERY - SU00CR0106")).toBe("ARMED ROBBERY");
    expect(formatAthensCharge("SYNTHETIC OFFENSE - GA000015J")).toBe("SYNTHETIC OFFENSE");
    expect(formatAthensCharge("PAROLE VIOLATION - SERIAL NO. 123456")).toBe("PAROLE VIOLATION");
    expect(formatAthensCharge("SYNTHETIC BATTERY - 1ST OFFENSE")).toBe(
      "SYNTHETIC BATTERY - 1ST OFFENSE"
    );
    expect(formatAthensCharge("DUI - ALCOHOL - LESS SAFE")).toBe("DUI - ALCOHOL - LESS SAFE");
  });

  it("keeps each person's name and first charge and nothing else", async () => {
    const result = await runSourceAdapter(adapter(page([alpha, ...filler(120)])), context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.recordCount).toBe(121);
    const first = result.snapshot.bookings[0]!;
    expect(first.person.displayName).toBe("TESTER, ALPHA");
    expect(first.charges.map((charge) => charge.description)).toEqual([
      "SYNTHETIC BATTERY - FAMILY VIOLENCE - 1ST OFFENSE"
    ]);
    expect(first.bondEntries).toEqual([]);
    const serialized = JSON.stringify(result.snapshot);
    for (const excluded of ["900000", "1999", "SY00CR0001", "ST00CR1792", "$1,500", 'SYNTHETIC"']) {
      expect(serialized).not.toContain(excluded);
    }
  });

  it("fails closed on a changed, cut-off, short, or broken list", () => {
    const cases: [string, string][] = [
      [
        page([alpha, ...filler(120)], { heading: "CURRENT PRISONER LISTING" }),
        "LIST_HEADING_CHANGED"
      ],
      [page([alpha, ...filler(120)], { closed: false }), "RESPONSE_TRUNCATED"],
      [page(filler(20)), "Too small"],
      [page([alpha, alpha, ...filler(120)]), "DUPLICATE_BOOKING"],
      [page([{ ...alpha, name: "TESTER ALPHA" }, ...filler(120)]), "NAME_UNREADABLE"],
      [page(filler(120, "")), "CHARGES_MISSING"],
      [
        page([alpha, ...filler(120)]).replace("<TH><FONT SIZE=-1>SEX</FONT></TH>", ""),
        "ROSTER_COLUMNS_CHANGED"
      ]
    ];
    for (const [html, code] of cases) {
      expect(() => parseAthensRosterHtml(html), code).toThrow(code);
    }
  });

  it("refuses a source URL other than the approved list", async () => {
    const ctx = context();
    const result = await runSourceAdapter(adapter(page([alpha, ...filler(120)])), {
      ...ctx,
      source: { ...ctx.source, sourceUrl: "https://official.example.test/other" }
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.failure.diagnosticCode).toBe("ATHENS_CLARKE_COUNTY_GA_SOURCE_URL_MISMATCH");
    }
  });
});
