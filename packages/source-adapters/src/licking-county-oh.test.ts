import { describe, expect, it } from "vitest";

import type { AdapterContext } from "./contracts.js";
import {
  LICKING_COUNTY_OH_ADAPTER_KEY,
  LICKING_COUNTY_OH_CURRENT_SOURCE_URL,
  createLickingCountyOhSourceAdapter,
  parseLickingRosterHtml
} from "./licking-county-oh.js";
import { sourceAdapterRegistry } from "./registry.js";
import { runSourceAdapter } from "./runner.js";

// Each charge with its dispositions, oldest first.
type Person = Readonly<{
  booking: string;
  name: string;
  charges: readonly (readonly [string, ...string[]])[];
}>;

function person(entry: Person): string {
  const rows = entry.charges.flatMap(([charge, ...dispositions]) =>
    dispositions.map(
      (disposition, index) =>
        `<tr><td>${index === 0 ? "00CR001" : ""}</td><td colspan="3">${index === 0 ? charge : ""}</td><td colspan="4">${disposition}</td></tr>`
    )
  );
  return `<tr class="heading"><td class="text-bold">${entry.name}</td>
<td><span class="text-underline">Booking#</span> <br />${entry.booking}</td>
<td><span class="text-underline">Housing Unit</span> <br />MOD_Z - Z1</td>
<td><span class="text-underline">Bed</span> <br />01 </td>
<td><span class="text-underline">In Date</span> <br />1/1/2000</td>
<td><span class="text-underline">Arresting Agency</span><br />SYNPD</td>
<td><span class="text-red">Release Date - TBD</span></td><td></td></tr>
<tr><td class="text-underline">Docket#</td><td class="text-underline" colspan="3">Charges</td><td class="text-underline" colspan="4">Dispositions</td></tr>
${rows.join("\n")}`;
}

function page(
  people: readonly Person[],
  { closed = true, asOf = "1/1/2000 9:54 AM" } = {}
): string {
  return `<!DOCTYPE html><html><head><title>Active Inmate Listing - Licking County Jail</title></head><body>
<p>Data as of ${asOf}</p>
<table class="inmates-table table-striped">
${people.map(person).join("\n")}
</table>
</body>${closed ? "\n</html>" : ""}`;
}

function filler(count: number): Person[] {
  return Array.from({ length: count }, (_, index) => ({
    booking: `2000-${String(10000 + index)}`,
    name: `TESTER, FILLER ${index}`,
    charges: [["Synthetic Theft (F5)", "INDICTMENT SERVED / BOND $1,000 / AWAIT TRIAL"]]
  }));
}

const alpha: Person = {
  booking: "2000-00001",
  name: "TESTER, ALPHA",
  charges: [
    [
      "Synthetic Abduction (F3)",
      "INDICTMENT SERVED / BOND $150,000 / AWAIT TRIAL",
      "N/G PLEA / BOND $150,000 / AWAIT TRIAL"
    ],
    [
      "Synthetic Assault (Misdemeanor)",
      "( M ) FIELD ARREST / RELEASE",
      "NO CHARGES FILED / RELEASE"
    ],
    [
      "Synthetic Rape - Victim &lt; 13 (F1)",
      "( F ) FIELD ARREST / RELEASE",
      "INDICTMENT SERVED / AWAIT TRIAL"
    ],
    ["Synthetic Contempt", "AWAIT RELEASE PAPERWORK"]
  ]
};

function context(): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000301",
    source: {
      id: "00000000-0000-4000-8000-000000000302",
      officialInstitutionId: "00000000-0000-4000-8000-000000000303",
      sourceUrl: LICKING_COUNTY_OH_CURRENT_SOURCE_URL,
      sourceType: "official_sheriff",
      officialInstitutionUrl: "https://official.example.test/licking/",
      relationshipEvidenceUrl: "https://official.example.test/licking/jail/",
      evidenceDescription: "Synthetic Licking County adapter test evidence.",
      verifiedAt: "2000-01-01T12:00:00.000Z",
      lastCheckedAt: null,
      lastSuccessAt: null,
      lastError: null,
      parserVersion: "1.0.0",
      sourceStatus: "verification_pending",
      custodyDataScope: ["current_custody"],
      retentionScope: { kind: "current_only", description: "Synthetic current-only scope." },
      adapterKey: LICKING_COUNTY_OH_ADAPTER_KEY,
      publicationApproved: false
    },
    requestedAt: "2000-01-01T12:00:00.000Z",
    traceId: "synthetic-licking-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function adapter(html: string) {
  let sequence = 1;
  return createLickingCountyOhSourceAdapter({
    fetch: () => Promise.resolve(new Response(html, { status: 200 })),
    facilityId: "00000000-0000-4000-8000-000000000304",
    createId: () => `00000000-0000-4000-8000-${String(sequence++).padStart(12, "0")}`
  });
}

describe("Licking County, OH active inmate listing adapter", () => {
  it("is not enabled in the default registry", () => {
    expect(sourceAdapterRegistry.has(LICKING_COUNTY_OH_ADAPTER_KEY)).toBe(false);
  });

  it("keeps only charges that still hold the person, and no dockets, dispositions, or bonds", async () => {
    const result = await runSourceAdapter(adapter(page([alpha, ...filler(120)])), context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.recordCount).toBe(121);
    const first = result.snapshot.bookings[0]!;
    expect(first.person.displayName).toBe("TESTER, ALPHA");
    expect(first.charges.map((charge) => charge.description)).toEqual([
      "Synthetic Abduction (F3)",
      "Synthetic Rape - Victim < 13 (F1)",
      "Synthetic Contempt"
    ]);
    const serialized = JSON.stringify(result.snapshot);
    for (const excluded of ["00CR001", "150,000", "AWAIT", "MOD_Z", "SYNPD", "2000-00001"]) {
      expect(serialized).not.toContain(excluded);
    }
  });

  it("fails closed on a cut-off, stale, short, or reshaped list", () => {
    const released: Person = {
      ...alpha,
      charges: [["Synthetic Assault", "NO CHARGES FILED / RELEASE"]]
    };
    const cases: [string, string][] = [
      [page([alpha, ...filler(120)], { closed: false }), "RESPONSE_TRUNCATED"],
      [page([alpha, ...filler(120)], { asOf: "12/25/1999 9:54 AM" }), "LIST_STALE"],
      [page([alpha, ...filler(120)]).replace("Data as of", "Data from"), "DATA_DATE_MISSING"],
      [page(filler(20)), "Too small"],
      [page([alpha, alpha, ...filler(120)]), "DUPLICATE_BOOKING"],
      [page([{ ...alpha, name: "TESTER ALPHA" }, ...filler(120)]), "NAME_UNREADABLE"],
      [page([released, ...filler(120)]), "CHARGES_MISSING"],
      [page([alpha, ...filler(120)]).replace("<td>00CR001</td>", ""), "CHARGE_ROW_SHAPE_CHANGED"],
      [
        page([alpha, ...filler(120)]).replaceAll("Licking County", "Other County"),
        "SOURCE_IDENTITY_MISMATCH"
      ]
    ];
    for (const [html, message] of cases) {
      expect(() => parseLickingRosterHtml(html, "2000-01-01T12:00:00.000Z"), message).toThrow(
        message
      );
    }
  });
});
