import { describe, expect, it } from "vitest";

import {
  CHEROKEE_COUNTY_GA_ADAPTER_KEY,
  CHEROKEE_COUNTY_GA_CURRENT_SOURCE_URL,
  createCherokeeCountyGaSourceAdapter,
  formatCherokeeCharge,
  parseCherokeeRosterHtml
} from "./cherokee-county-ga.js";
import type { AdapterContext } from "./contracts.js";
import { sourceAdapterRegistry } from "./registry.js";
import { runSourceAdapter } from "./runner.js";

type Person = Readonly<{ bookingId: string; name: string; charges: readonly string[] }>;

function page(people: readonly Person[], { filter = "", closed = true } = {}): string {
  const json = people.map((person, index) => ({
    InmateId: `P${String(index).padStart(8, "0")}`,
    BookingId: person.bookingId,
    Name: person.name,
    BookingDate: "2000-01-01",
    ArrestingAgency: "TEST"
  }));
  const json2 = people.flatMap((person) =>
    person.charges.map((charge) => ({
      BookingId: person.bookingId,
      Charges: charge,
      ChargeAmount: 0.0,
      BondType: "NO"
    }))
  );
  return `<!DOCTYPE html><html><head><title>Cherokee County | Jail List</title></head><body>
<div class="header">Inmates</div>
<script>json = \uFEFF${JSON.stringify(json, null, 4)}
</script>
<script>json2 = \uFEFF${JSON.stringify(json2, null, 4)}
</script>
<script>namesearched = "${filter}"</script>
</body>${closed ? "\r\n</html>" : ""}`;
}

// Fills the list past the size floor with numbered synthetic people.
function filler(count: number, charges: readonly string[] = ["SYNTHETIC OFFENSE (00SY0001)"]) {
  return Array.from({ length: count }, (_, index) => ({
    bookingId: String(900000 + index),
    name: `TESTER, FILLER ${index}`,
    charges
  }));
}

const alpha: Person = {
  bookingId: "100001",
  name: "TESTER,  ALPHA",
  charges: [
    "SYNTHETIC BATTERY-FAMILY VIOLENCE (1ST OFFENSE) (26SY1234)",
    "HOLD FOR ANOTHER AGENCY (SYNTHETIC PD) (CE0000001)"
  ]
};

function context(): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000301",
    source: {
      id: "00000000-0000-4000-8000-000000000302",
      officialInstitutionId: "00000000-0000-4000-8000-000000000303",
      sourceUrl: CHEROKEE_COUNTY_GA_CURRENT_SOURCE_URL,
      sourceType: "official_sheriff",
      officialInstitutionUrl: "https://official.example.test/cherokee/",
      relationshipEvidenceUrl: "https://official.example.test/cherokee/jail/",
      evidenceDescription: "Synthetic Cherokee County adapter test evidence.",
      verifiedAt: "2000-01-01T12:00:00.000Z",
      lastCheckedAt: null,
      lastSuccessAt: null,
      lastError: null,
      parserVersion: "1.0.0",
      sourceStatus: "verification_pending",
      custodyDataScope: ["current_custody"],
      retentionScope: { kind: "current_only", description: "Synthetic current-only scope." },
      adapterKey: CHEROKEE_COUNTY_GA_ADAPTER_KEY,
      publicationApproved: false
    },
    requestedAt: "2000-01-01T12:00:00.000Z",
    traceId: "synthetic-cherokee-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function adapter(html: string) {
  let sequence = 1;
  return createCherokeeCountyGaSourceAdapter({
    fetch: () => Promise.resolve(new Response(html, { status: 200 })),
    facilityId: "00000000-0000-4000-8000-000000000304",
    createId: () => `00000000-0000-4000-8000-${String(sequence++).padStart(12, "0")}`
  });
}

describe("Cherokee County, GA jail list adapter", () => {
  it("is not enabled in the default registry", () => {
    expect(sourceAdapterRegistry.has(CHEROKEE_COUNTY_GA_ADAPTER_KEY)).toBe(false);
  });

  it("drops the trailing case number but keeps other parentheses", () => {
    expect(formatCherokeeCharge("RAPE (26SY1286)")).toBe("RAPE");
    expect(formatCherokeeCharge("FAILURE TO APPEAR (STATE COURT)")).toBe(
      "FAILURE TO APPEAR (STATE COURT)"
    );
    expect(formatCherokeeCharge("SYNTHETIC BATTERY (1ST OFFENSE)")).toBe(
      "SYNTHETIC BATTERY (1ST OFFENSE)"
    );
  });

  it("joins each person with every charge and keeps no IDs, dates, agencies, or bonds", async () => {
    const result = await runSourceAdapter(adapter(page([alpha, ...filler(120)])), context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.recordCount).toBe(121);
    const first = result.snapshot.bookings[0]!;
    expect(first.person.displayName).toBe("TESTER, ALPHA");
    expect(first.charges.map((charge) => charge.description)).toEqual([
      "SYNTHETIC BATTERY-FAMILY VIOLENCE (1ST OFFENSE)",
      "HOLD FOR ANOTHER AGENCY (SYNTHETIC PD)"
    ]);
    expect(first.bondEntries).toEqual([]);
    const serialized = JSON.stringify(result.snapshot);
    for (const excluded of ["P00000000", "26SY1234", 'TEST"', "100001"]) {
      expect(serialized).not.toContain(excluded);
    }
  });

  it("fails closed on a filtered, cut-off, short, or reshaped list", () => {
    const cases: [string, string][] = [
      [page([alpha, ...filler(120)], { filter: "TESTER" }), "LIST_FILTERED"],
      [page([alpha, ...filler(120)], { closed: false }), "RESPONSE_TRUNCATED"],
      [page(filler(20)), "Too small"],
      [page([alpha, alpha, ...filler(120)]), "DUPLICATE_BOOKING"],
      [page([{ ...alpha, name: "TESTER ALPHA" }, ...filler(120)]), "NAME_UNREADABLE"],
      [page(filler(120, [])), "CHARGES_MISSING"],
      [page([alpha, ...filler(120)]).replace("json2 =", "jsonX ="), "CHARGE_LIST_MISSING"],
      [page([alpha, ...filler(120)]).replace('"BondType"', '"Bond"'), "CHARGE_LIST_SHAPE_CHANGED"]
    ];
    for (const [html, code] of cases) {
      expect(() => parseCherokeeRosterHtml(html), code).toThrow(code);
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
      expect(result.failure.diagnosticCode).toBe("CHEROKEE_COUNTY_GA_SOURCE_URL_MISMATCH");
    }
  });
});
