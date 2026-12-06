import { describe, expect, it } from "vitest";

import {
  CLERMONT_COUNTY_OH_ADAPTER_KEY,
  CLERMONT_COUNTY_OH_CURRENT_SOURCE_URL,
  createClermontCountyOhSourceAdapter,
  parseClermontCharge,
  parseClermontRosterHtml
} from "./clermont-county-oh.js";
import type { AdapterContext } from "./contracts.js";
import { sourceAdapterRegistry } from "./registry.js";
import { runSourceAdapter } from "./runner.js";

type Person = Readonly<{ booking: string; name: string; charges: readonly string[] }>;

// A code column 21 characters wide, then the offense, as the Sheriff's page prints it.
function line(code: string, offense: string): string {
  return `${code.padEnd(21, " ")}${offense}`;
}

function person(entry: Person, index: number): string {
  const charges = entry.charges
    .map(
      (charge, sequence) => `<table style="width:75%; border-top: 1px solid #ddd;"><tbody>
<tr style="border-bottom: 1px solid #ddd;"><td style="border:0;" colspan="5"><b>${sequence + 1}</b> - ${charge}</td></tr>
</tbody><thead><tr><th scope="col">Case Number</th><th scope="col">Court</th><th scope="col">Court Date</th><th scope="col">Bond Type</th><th scope="col">Bond Amount</th></tr></thead>
<tbody><tr><td>2000 CR 000001</td><td>SYNTHETIC ( Municipal Court )</td><td>01/01/2000 10:00 AM </td><td>C/PR </td><td>$5,000.00</td></tr></tbody></table>`
    )
    .join("\n");
  return `<h5>${entry.name} - <a role="button" data-bs-toggle="collapse" aria-expanded="false" aria-controls="tableHide${index}" href="#tableHide${index}">Details</a></h5>
<div class ="collapse" id="tableHide${index}"><h5>Inmate Information</h5>
<table style="width:75%;"><thead><tr><th scope="col">DOB</th><th scope="col">Sex</th><th scope="col">Booking Number</th><th scope="col">Booking Date</th></tr></thead>
<tbody><tr><td>01/01/1990</td><td>M</td><td>${entry.booking}</td><td>01/01/2000</td></tr></tbody></table>
<h5 style="margin-top: 10px;">Charges</h5>
${charges}
</div>`;
}

function page(people: readonly Person[], { closed = true } = {}): string {
  return `<!DOCTYPE html><html><head><title>Jail Inmate Search | Clermont County Sheriff</title></head><body>
${people.map(person).join("\n")}
<footer>Clermont County Sheriff's Office</footer>
</body>${closed ? "\n</html>" : ""}`;
}

function filler(count: number): Person[] {
  return Array.from({ length: count }, (_, index) => ({
    booking: String(90000000 + index),
    name: `Tester, Filler ${index}`,
    charges: [line("2913.02A1", "Synthetic Theft")]
  }));
}

const alpha: Person = {
  booking: "20000001",
  name: "Tester, Alpha",
  charges: [
    line("2903.13 (A)", "Synthetic Assault _ knowingly"),
    line("Holder", "Holder - Synthetic County Sheriff&#x27;s Office")
  ]
};

function context(): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000301",
    source: {
      id: "00000000-0000-4000-8000-000000000302",
      officialInstitutionId: "00000000-0000-4000-8000-000000000303",
      sourceUrl: CLERMONT_COUNTY_OH_CURRENT_SOURCE_URL,
      sourceType: "official_sheriff",
      officialInstitutionUrl: "https://official.example.test/clermont/",
      relationshipEvidenceUrl: "https://official.example.test/clermont/jail/",
      evidenceDescription: "Synthetic Clermont County adapter test evidence.",
      verifiedAt: "2000-01-01T12:00:00.000Z",
      lastCheckedAt: null,
      lastSuccessAt: null,
      lastError: null,
      parserVersion: "1.0.0",
      sourceStatus: "verification_pending",
      custodyDataScope: ["current_custody"],
      retentionScope: { kind: "current_only", description: "Synthetic current-only scope." },
      adapterKey: CLERMONT_COUNTY_OH_ADAPTER_KEY,
      publicationApproved: false
    },
    requestedAt: "2000-01-01T12:00:00.000Z",
    traceId: "synthetic-clermont-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function adapter(html: string) {
  let sequence = 1;
  return createClermontCountyOhSourceAdapter({
    fetch: () => Promise.resolve(new Response(html, { status: 200 })),
    facilityId: "00000000-0000-4000-8000-000000000304",
    createId: () => `00000000-0000-4000-8000-${String(sequence++).padStart(12, "0")}`
  });
}

describe("Clermont County, OH jail list adapter", () => {
  it("is not enabled in the default registry", () => {
    expect(sourceAdapterRegistry.has(CLERMONT_COUNTY_OH_ADAPTER_KEY)).toBe(false);
  });

  it("splits the code column from the offense", () => {
    expect(parseClermontCharge(line("2921.331B", "Synthetic Failure to Comply"))).toEqual({
      label: "Charge",
      statuteCode: "2921.331B",
      description: "Synthetic Failure to Comply"
    });
    expect(parseClermontCharge(line("2913.02 (A)(1)", "Synthetic Theft")).statuteCode).toBe(
      "2913.02(A)(1)"
    );
    expect(parseClermontCharge(line("HOLD", "RETURN TO SYNTHETIC COUNTY"))).toEqual({
      label: "Hold",
      statuteCode: null,
      description: "RETURN TO SYNTHETIC COUNTY"
    });
    for (const bad of ["2913.02 Theft", line("Warrant", "Synthetic"), line("2913.02", "12")]) {
      expect(() => parseClermontCharge(bad), bad).toThrow();
    }
  });

  it("keeps each person's name and charges, and no birth dates, cases, courts, or bonds", async () => {
    const result = await runSourceAdapter(adapter(page([alpha, ...filler(120)])), context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.recordCount).toBe(121);
    const first = result.snapshot.bookings[0]!;
    expect(first.person.displayName).toBe("Tester, Alpha");
    expect(first.charges.map((charge) => [charge.statuteCode, charge.description])).toEqual([
      ["2903.13(A)", "Synthetic Assault - knowingly"],
      [null, "Holder - Synthetic County Sheriff's Office"]
    ]);
    expect(first.bondEntries).toEqual([]);
    const serialized = JSON.stringify(result.snapshot);
    for (const excluded of ["01/01/1990", "2000 CR", "Municipal Court", "5,000", "20000001"]) {
      expect(serialized).not.toContain(excluded);
    }
  });

  it("fails closed on a cut-off, short, or reshaped list", () => {
    const cases: [string, string][] = [
      [page([alpha, ...filler(120)], { closed: false }), "RESPONSE_TRUNCATED"],
      [page(filler(20)), "Too small"],
      [page([alpha, alpha, ...filler(120)]), "DUPLICATE_BOOKING"],
      [page([{ ...alpha, name: "Tester Alpha" }, ...filler(120)]), "NAME_UNREADABLE"],
      [page([{ ...alpha, charges: [] }, ...filler(120)]), "CHARGES_MISSING"],
      [
        page([alpha, ...filler(120)]).replace(/<td>20000001<\/td>/, "<td>none</td>"),
        "BOOKING_NUMBER_MISSING"
      ],
      [
        page([alpha, ...filler(120)]).replaceAll("Clermont County", "Other County"),
        "SOURCE_IDENTITY_MISMATCH"
      ]
    ];
    for (const [html, message] of cases) {
      expect(() => parseClermontRosterHtml(html), message).toThrow(message);
    }
  });
});
