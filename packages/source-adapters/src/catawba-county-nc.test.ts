import { describe, expect, it } from "vitest";

import {
  CATAWBA_COUNTY_NC_ADAPTER_KEY,
  CATAWBA_COUNTY_NC_CURRENT_SOURCE_URL,
  createCatawbaCountyNcSourceAdapter,
  parseCatawbaRosterHtml
} from "./catawba-county-nc.js";
import type { AdapterContext } from "./contracts.js";
import { sourceAdapterRegistry } from "./registry.js";
import { runSourceAdapter } from "./runner.js";

type Person = Readonly<{ name: string; confined: string; age: string; charges: readonly string[] }>;

const REQUESTED_AT = "2000-01-10T17:00:00.000Z";

function cell(text: string): string {
  return `<td><font color="#999999" size="9"><b>${text}</b></font></td>`;
}

function row(values: readonly string[]): string {
  return `<tr>${values.map(cell).join("")}</tr>`;
}

function person(entry: Person): string {
  return entry.charges
    .map((charge, index) =>
      index === 0
        ? row([
            `<img src="photo.jpg" alt="">`,
            entry.name,
            entry.confined,
            "",
            entry.age,
            charge,
            "5000",
            "1/20/2000",
            "00CR000001-180\n\nSynthetic District Court",
            "",
            "Synthetic Police Department"
          ])
        : row(["", "", "", "", "", charge, "", "", "00CR000002", "", "Synthetic Agency"])
    )
    .join("\n");
}

function page(people: readonly Person[], { closed = true } = {}): string {
  return `<!DOCTYPE html><html><head><title>
	Who's In Jail
</title></head><body><form method="post"><table>
<tr><th>Picture</th><th>Inmate Name</th><th>Date Confined</th><th></th><th>Age</th><th>Charge</th><th>Bond Amount</th><th>Court Date</th><th>Court Docket</th><th>WRIT</th><th>Agency</th></tr>
${people.map(person).join("\n")}
</table></form></body>${closed ? "\n</html>" : ""}`;
}

function filler(count: number): Person[] {
  return Array.from({ length: count }, (_, index) => ({
    name: `TESTER, FILLER ${index}`,
    confined: "1/2/2000",
    age: "30",
    charges: ["SYNTHETIC LARCENY"]
  }));
}

const alpha: Person = {
  name: "TESTER, ALPHA Q",
  confined: "1/9/2000",
  age: "41",
  charges: [
    "1ST FTA - SYNTHETIC POSSESSION",
    "SYNTHETIC ASSAULT &amp; BATTERY",
    "GJI-SYNTHETIC OFFENSE"
  ]
};

function context(): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000301",
    source: {
      id: "00000000-0000-4000-8000-000000000302",
      officialInstitutionId: "00000000-0000-4000-8000-000000000303",
      sourceUrl: CATAWBA_COUNTY_NC_CURRENT_SOURCE_URL,
      sourceType: "official_county",
      officialInstitutionUrl: "https://official.example.test/catawba/",
      relationshipEvidenceUrl: "https://official.example.test/catawba/jail/",
      evidenceDescription: "Synthetic Catawba County adapter test evidence.",
      verifiedAt: "2000-01-01T12:00:00.000Z",
      lastCheckedAt: null,
      lastSuccessAt: null,
      lastError: null,
      parserVersion: "1.0.0",
      sourceStatus: "verification_pending",
      custodyDataScope: ["current_custody"],
      retentionScope: { kind: "current_only", description: "Synthetic current-only scope." },
      adapterKey: CATAWBA_COUNTY_NC_ADAPTER_KEY,
      publicationApproved: false
    },
    requestedAt: REQUESTED_AT,
    traceId: "synthetic-catawba-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function adapter(html: string) {
  let sequence = 1;
  return createCatawbaCountyNcSourceAdapter({
    fetch: () => Promise.resolve(new Response(html, { status: 200 })),
    facilityId: "00000000-0000-4000-8000-000000000304",
    createId: () => `00000000-0000-4000-8000-${String(sequence++).padStart(12, "0")}`
  });
}

describe("Catawba County, NC jail list adapter", () => {
  it("is not enabled in the default registry", () => {
    expect(sourceAdapterRegistry.has(CATAWBA_COUNTY_NC_ADAPTER_KEY)).toBe(false);
  });

  it("keeps each person's name and every charge, and no ages, bonds, courts, or agencies", async () => {
    const result = await runSourceAdapter(adapter(page([alpha, ...filler(120)])), context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.recordCount).toBe(121);
    const first = result.snapshot.bookings[0]!;
    expect(first.person.displayName).toBe("TESTER, ALPHA Q");
    expect(first.charges.map((charge) => [charge.statuteCode, charge.description])).toEqual([
      [null, "1ST FTA - SYNTHETIC POSSESSION"],
      [null, "SYNTHETIC ASSAULT & BATTERY"],
      [null, "GJI-SYNTHETIC OFFENSE"]
    ]);
    expect(first.bondEntries).toEqual([]);
    const serialized = JSON.stringify(result.snapshot);
    for (const excluded of [
      "1/9/2000",
      "5000",
      "00CR",
      "District Court",
      "Police Department",
      "photo.jpg"
    ]) {
      expect(serialized).not.toContain(excluded);
    }
  });

  it("keeps a name the jail entered without a comma as printed", () => {
    const roster = parseCatawbaRosterHtml(
      page([{ ...alpha, name: "TESTER ALPHA Q" }, ...filler(120)]),
      REQUESTED_AT
    );
    expect(roster.records[0]?.displayName).toBe("TESTER ALPHA Q");
  });

  it("fails closed on a cut-off, stale, short, or reshaped list", () => {
    const good = page([alpha, ...filler(120)]);
    const cases: [string, string][] = [
      [page([alpha, ...filler(120)], { closed: false }), "RESPONSE_TRUNCATED"],
      [page([alpha, ...filler(20)]), "Too small"],
      [page(filler(120)), "LIST_STALE"],
      [page([{ ...alpha, confined: "2/1/2000" }, ...filler(120)]), "DATE_CONFINED_IN_FUTURE"],
      [page([alpha, alpha, ...filler(120)]), "DUPLICATE_PERSON"],
      [page([{ ...alpha, name: "TESTER" }, ...filler(120)]), "NAME_UNREADABLE"],
      [page([{ ...alpha, age: "16" }, ...filler(120)]), "AGE_UNREADABLE"],
      [page([{ ...alpha, charges: [""] }, ...filler(120)]), "CHARGE_MISSING"],
      [good.replace("<th>WRIT</th>", "<th>Release Date</th>"), "COLUMNS_CHANGED"],
      [good.replace("Who's In Jail", "Other Page"), "SOURCE_IDENTITY_MISMATCH"]
    ];
    for (const [html, message] of cases) {
      expect(() => parseCatawbaRosterHtml(html, REQUESTED_AT), message).toThrow(message);
    }
  });
});
