import { describe, expect, it } from "vitest";

import type { AdapterContext } from "./contracts.js";
import {
  GRAYSON_COUNTY_KY_ADAPTER_KEY,
  GRAYSON_COUNTY_KY_CURRENT_SOURCE_URL,
  createGraysonCountyKySourceAdapter,
  parseCsv,
  parseGraysonRosterFiles,
  type GraysonRosterFiles
} from "./grayson-county-ky.js";
import { sourceAdapterRegistry } from "./registry.js";
import { runSourceAdapter } from "./runner.js";

const REQUESTED_AT = "2000-01-10T17:00:00.000Z";
const FRESH = "Mon, 10 Jan 2000 15:00:00 GMT";
const INMATE_HEADER =
  "InmateID,First,Middle,Last,Height,Weight,Sex,Race,Age,FrontPicture,bookedInDate";
const CHARGE_HEADER = "InmateID,OffenseID,Description,BondAmt,Date,Disposition";

type Person = Readonly<{
  id: string;
  first: string;
  middle?: string;
  last: string;
  booked: string;
  charges: readonly string[];
}>;

function filler(count: number): Person[] {
  return Array.from({ length: count }, (_, index) => ({
    id: String(500_000 + index),
    first: `FILLER${index}`,
    last: "TESTER",
    booked: "01-02-2000",
    charges: ["SYNTHETIC THEFT BY UNLAWFUL TAKING"]
  }));
}

const alpha: Person = {
  id: "123456",
  first: "ALPHA",
  middle: "Q",
  last: "TESTER",
  booked: "01-09-2000",
  charges: ["SYNTHETIC ASSAULT, 4TH DEGREE", 'SYNTHETIC "QUOTED" OFFENSE / PAROLE']
};

function files(people: readonly Person[], overrides: Partial<GraysonRosterFiles> = {}) {
  const quote = (value: string) => `"${value.replace(/"/g, '""')}"`;
  const inmates = people.map(
    (p) =>
      `${p.id},${p.first},${p.middle ?? ""},${p.last},"5' 10""",180,M,W,41,photo-${p.id}.jpg,${p.booked}`
  );
  const charges = people.flatMap((p) =>
    p.charges.map((c) => `${p.id},654321,${quote(c)},5000.0000,01/09/2000,NOT SENTENCED`)
  );
  return {
    inmatesCsv: [INMATE_HEADER, ...inmates].join("\r\n") + "\r\n",
    chargesCsv: [CHARGE_HEADER, ...charges].join("\r\n") + "\r\n",
    inmatesLastModified: FRESH,
    chargesLastModified: FRESH,
    ...overrides
  };
}

function context(): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000401",
    source: {
      id: "00000000-0000-4000-8000-000000000402",
      officialInstitutionId: "00000000-0000-4000-8000-000000000403",
      sourceUrl: GRAYSON_COUNTY_KY_CURRENT_SOURCE_URL,
      sourceType: "official_county",
      officialInstitutionUrl: "https://official.example.test/grayson/",
      relationshipEvidenceUrl: "https://official.example.test/grayson/listing/",
      evidenceDescription: "Synthetic Grayson County adapter test evidence.",
      verifiedAt: "2000-01-01T12:00:00.000Z",
      lastCheckedAt: null,
      lastSuccessAt: null,
      lastError: null,
      parserVersion: "1.0.0",
      sourceStatus: "verification_pending",
      custodyDataScope: ["current_custody"],
      retentionScope: { kind: "current_only", description: "Synthetic current-only scope." },
      adapterKey: GRAYSON_COUNTY_KY_ADAPTER_KEY,
      publicationApproved: false
    },
    requestedAt: REQUESTED_AT,
    traceId: "synthetic-grayson-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function adapter(input: GraysonRosterFiles) {
  let sequence = 1;
  const requested: string[] = [];
  const instance = createGraysonCountyKySourceAdapter({
    fetch: (url) => {
      requested.push(url);
      const inmates = url.endsWith("inmates.csv");
      const body = inmates ? input.inmatesCsv : input.chargesCsv;
      const modified = inmates ? input.inmatesLastModified : input.chargesLastModified;
      return Promise.resolve(
        new Response(body, {
          status: 200,
          headers: modified === null ? {} : { "last-modified": modified }
        })
      );
    },
    facilityId: "00000000-0000-4000-8000-000000000404",
    createId: () => `00000000-0000-4000-8000-${String(sequence++).padStart(12, "0")}`
  });
  return { instance, requested };
}

describe("Grayson County, KY detention center listing adapter", () => {
  it("is not enabled in the default registry", () => {
    expect(sourceAdapterRegistry.has(GRAYSON_COUNTY_KY_ADAPTER_KEY)).toBe(false);
  });

  it("reads quoted CSV cells", () => {
    expect(parseCsv('a,"b, c","d ""e"""\r\n1,,"x\ny"\n')).toEqual([
      ["a", "b, c", 'd "e"'],
      ["1", "", "x\ny"]
    ]);
  });

  it("joins the two files and keeps only names and charge text", async () => {
    const { instance, requested } = adapter(files([alpha, ...filler(250)]));
    const result = await runSourceAdapter(instance, context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(requested).toEqual([
      `${GRAYSON_COUNTY_KY_CURRENT_SOURCE_URL}data/inmates.csv`,
      `${GRAYSON_COUNTY_KY_CURRENT_SOURCE_URL}data/charges.csv`
    ]);
    expect(result.snapshot.recordCount).toBe(251);
    const first = result.snapshot.bookings[0]!;
    expect(first.person.displayName).toBe("TESTER, ALPHA Q");
    expect(first.charges.map((charge) => [charge.statuteCode, charge.description])).toEqual([
      [null, "SYNTHETIC ASSAULT, 4TH DEGREE"],
      [null, 'SYNTHETIC "QUOTED" OFFENSE / PAROLE']
    ]);
    expect(first.bondEntries).toEqual([]);
    const serialized = JSON.stringify(result.snapshot);
    for (const excluded of ["654321", "5000", "photo-", "NOT SENTENCED", "01-09-2000", "5' 10"]) {
      expect(serialized).not.toContain(excluded);
    }
  });

  it("reads past a stray row with no id and no charges", () => {
    const input = files([alpha, ...filler(250)]);
    const roster = parseGraysonRosterFiles(
      { ...input, inmatesCsv: `${input.inmatesCsv}x,x,x,x,x,x,x,x,x,x,x\r\n` },
      REQUESTED_AT
    );
    expect(roster.records).toHaveLength(251);
  });

  it("fails closed on stale, mismatched, short, or reshaped files", () => {
    const good = files([alpha, ...filler(250)]);
    const cases: [GraysonRosterFiles, string][] = [
      [files([alpha, ...filler(50)]), "Too small"],
      [files(filler(250)), "LIST_STALE"],
      [{ ...good, inmatesLastModified: "Wed, 05 Jan 2000 15:00:00 GMT" }, "FILES_OUT_OF_STEP"],
      [
        {
          ...good,
          inmatesLastModified: "Thu, 06 Jan 2000 15:00:00 GMT",
          chargesLastModified: "Thu, 06 Jan 2000 15:00:00 GMT"
        },
        "LIST_STALE"
      ],
      [{ ...good, chargesLastModified: null }, "FILE_TIME_MISSING"],
      [files([{ ...alpha, booked: "02-01-2000" }, ...filler(250)]), "BOOKING_DATE_IN_FUTURE"],
      [files([alpha, alpha, ...filler(250)]), "DUPLICATE_PERSON"],
      [files([{ ...alpha, last: "" }, ...filler(250)]), "NAME_UNREADABLE"],
      [files([{ ...alpha, charges: ["--"] }, ...filler(250)]), "CHARGE_UNREADABLE"],
      [
        files([alpha, ...filler(250).map((p, i) => (i < 6 ? { ...p, charges: [] } : p))]),
        "CHARGES_MISSING"
      ],
      [
        { ...good, chargesCsv: `${good.chargesCsv}999999,1,"SYNTHETIC",0,01/09/2000,X\r\n` },
        "CHARGE_WITHOUT_PERSON"
      ],
      [
        { ...good, inmatesCsv: good.inmatesCsv.replace("bookedInDate", "releaseDate") },
        "COLUMNS_CHANGED"
      ],
      [
        { ...good, chargesCsv: good.chargesCsv.replace("Disposition", "ReleaseDate") },
        "COLUMNS_CHANGED"
      ]
    ];
    for (const [input, message] of cases) {
      expect(() => parseGraysonRosterFiles(input, REQUESTED_AT), message).toThrow(message);
    }
  });
});
