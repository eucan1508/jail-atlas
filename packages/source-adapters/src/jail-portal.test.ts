import { describe, expect, it } from "vitest";

import type { AdapterContext } from "./contracts.js";
import { runSourceAdapter } from "./runner.js";
import { sourceAdapterRegistry } from "./registry.js";
import {
  CLINTON_COUNTY_JAIL_PORTAL,
  MARSHALL_COUNTY_JAIL_PORTAL,
  createJailPortalAdapter,
  jailPortal,
  jailPortalInitUrl,
  jailPortalListUrl,
  jailPortalSourceUrl,
  jailPortalTokenUrl,
  parseJailPortalHoldReason,
  parseJailPortalList,
  unreadableHoldReasonShapes,
  type JailPortalConfig,
  type JailPortalIdFactory
} from "./jail-portal.js";

type SyntheticRecord = {
  name: string;
  hold_reasons: string;
  is_juvenile: boolean;
  release_date: string | null;
  arrest_date: string | null;
  dob: number;
  mugshot: string;
  race: string;
  sex: string;
  cell_block: string;
  held_for_agency: string;
};

function record(overrides: Partial<SyntheticRecord> = {}): SyntheticRecord {
  return {
    name: "TESTER, ALPHA SYNTHETIC",
    hold_reasons:
      "Charge: 714.2(5) - Synthetic Theft 5th (Completed); Arrest Date 01/02/2000; Bond - Cash Only, $300.00; Set By Judge;",
    is_juvenile: false,
    release_date: null,
    arrest_date: "Sun, 02 Jan 2000 03:04:00 GMT",
    dob: 99,
    mugshot: "c3ludGhldGlj",
    race: "Unknown",
    sex: "Unknown",
    cell_block: "",
    held_for_agency: "Synthetic Police Department",
    ...overrides
  };
}

const roster: SyntheticRecord[] = [
  record(),
  record({
    name: "TESTER-DOE, BETA",
    arrest_date: "Mon, 03 Jan 2000 09:00:00 GMT",
    hold_reasons: [
      "Warrant: Bench warrant W0000001 issued by Clinton, IA (908.11 - Violation Of Probation - 1985); Arrest Date 01/03/2000; Bond - No Bond, $0.00; Set By Warrant;",
      "Warrant: Arrest warrant  (321J.2(2)(a) - Synthetic Operating (SRMS)); Bond - Cash / Multiple Cases; Set By Judge;",
      "Sentenced: Serving 4 days - Concurrent; Arrest Date 01/03/2000; Bond - $0.00;",
      "Hold-Out of County for SYNTHETIC COUNTY SHERIFF&#39;S OFFICE; Arrest Date 01/03/2000; Bond - No Bond;"
    ].join("<br />")
  }),
  record({ name: "TESTER, RELEASED", release_date: "Tue, 04 Jan 2000 13:11:00 GMT" }),
  record({ name: "TESTER, JUVENILE", is_juvenile: true })
];

function context(
  config: JailPortalConfig = CLINTON_COUNTY_JAIL_PORTAL,
  sourceUrl: string = jailPortalSourceUrl(config)
): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000a01",
    source: {
      id: "00000000-0000-4000-8000-000000000a02",
      officialInstitutionId: "00000000-0000-4000-8000-000000000a03",
      sourceUrl,
      sourceType: "officially_linked_vendor",
      officialInstitutionUrl: "https://sheriff.example.test/jail",
      relationshipEvidenceUrl: "https://sheriff.example.test/jail",
      evidenceDescription: "Synthetic jail portal adapter test evidence.",
      verifiedAt: "2000-01-01T12:00:00.000Z",
      lastCheckedAt: null,
      lastSuccessAt: null,
      lastError: null,
      parserVersion: "1.0.0",
      sourceStatus: "verification_pending",
      custodyDataScope: ["current_custody"],
      retentionScope: { kind: "current_only", description: "Synthetic current-only scope." },
      adapterKey: config.adapterKey,
      publicationApproved: false
    },
    // 03:00 UTC is still the evening before in Iowa.
    requestedAt: "2000-01-05T03:00:00.000Z",
    traceId: "synthetic-jail-portal-adapter-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function idFactory(): JailPortalIdFactory {
  const ids = new Map<string, string>();
  let sequence = 0xa10;
  return (kind, sourceKey) => {
    const key = `${kind}|${sourceKey}`;
    const existing = ids.get(key);
    if (existing) return existing;
    const id = `00000000-0000-4000-8000-${(sequence++).toString(16).padStart(12, "0")}`;
    ids.set(key, id);
    return id;
  };
}

type Request = { url: string; init: RequestInit | undefined };

function adapter(
  records: unknown[] = roster,
  options: {
    config?: JailPortalConfig;
    total?: number;
    setup?: unknown;
    requests?: Request[];
  } = {}
) {
  const config = options.config ?? CLINTON_COUNTY_JAIL_PORTAL;
  return createJailPortalAdapter(config, {
    fetch: async (input, init) => {
      options.requests?.push({ url: input, init });
      if (input === jailPortalTokenUrl(config)) {
        return new Response(JSON.stringify(options.setup ?? { message: "CSRF token set" }));
      }
      if (input === jailPortalInitUrl(config)) {
        return new Response(
          JSON.stringify(options.setup ?? { page_config: { dob_format: "age" } })
        );
      }
      return new Response(
        JSON.stringify({ records, total_record_count: options.total ?? records.length })
      );
    },
    facilityId: "00000000-0000-4000-8000-000000000a04",
    createId: idFactory(),
    nowMs: () => 1_000
  });
}

describe("jail portal source adapter", () => {
  it("is reviewable but not enabled in the default registry", () => {
    for (const config of [CLINTON_COUNTY_JAIL_PORTAL, MARSHALL_COUNTY_JAIL_PORTAL]) {
      expect(sourceAdapterRegistry.has(config.adapterKey)).toBe(false);
      expect(jailPortal(config.adapterKey)).toBe(config);
    }
    expect(jailPortal("woodbury-county-iowa-current-roster")).toBeUndefined();
    // The source rows record the Inmates page each sheriff's site links.
    expect(jailPortalSourceUrl(CLINTON_COUNTY_JAIL_PORTAL)).toBe(
      "https://portal.ia-clinton-so.centralsquarecloud.com/inmates"
    );
    expect(jailPortalSourceUrl(MARSHALL_COUNTY_JAIL_PORTAL)).toBe(
      "https://marshall-so-ia.zuercherportal.com/#/inmates"
    );
  });

  it("asks a session portal for today's custody list after setting the session token", async () => {
    const requests: Request[] = [];
    const result = await runSourceAdapter(adapter(roster, { requests }), context());
    expect(result.ok).toBe(true);
    expect(requests.map((request) => request.url)).toEqual([
      jailPortalTokenUrl(CLINTON_COUNTY_JAIL_PORTAL),
      jailPortalListUrl(CLINTON_COUNTY_JAIL_PORTAL)
    ]);
    expect(requests[1]?.init?.method).toBe("POST");
    expect(JSON.parse(String(requests[1]?.init?.body))).toEqual({
      paging: { start: 0, count: 900 },
      sorting: { sort_by_column_tag: "name", sort_descending: false },
      in_custody: "2000-01-04"
    });
  });

  it("asks an older portal with its full filter set and the current time", async () => {
    const requests: Request[] = [];
    const result = await runSourceAdapter(
      adapter(
        roster.map((item) => ({ ...item, release_date: item.release_date ?? "" })),
        { config: MARSHALL_COUNTY_JAIL_PORTAL, requests }
      ),
      context(MARSHALL_COUNTY_JAIL_PORTAL)
    );
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.snapshot.recordCount).toBe(2);
    expect(requests.map((request) => request.url)).toEqual([
      jailPortalInitUrl(MARSHALL_COUNTY_JAIL_PORTAL),
      jailPortalListUrl(MARSHALL_COUNTY_JAIL_PORTAL)
    ]);
    expect(JSON.parse(String(requests[1]?.init?.body))).toEqual({
      name: "",
      race: "all",
      sex: "all",
      cell_block: "all",
      held_for_agency: "any",
      in_custody: "2000-01-05T03:00:00.000Z",
      paging: { start: 0, count: 900 },
      sorting: { sort_by_column_tag: "name", sort_descending: false }
    });
  });

  it("keeps people still held with every hold reason and its bond", async () => {
    const result = await runSourceAdapter(adapter(), context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(
      result.snapshot.bookings.map((booking) => [
        booking.person.displayName,
        booking.charges.map((charge) => [
          charge.sourceLabel,
          charge.statuteCode,
          charge.description
        ]),
        booking.bondEntries.map((bond) => [
          bond.sequence,
          bond.state,
          bond.state === "monetary" ? bond.amountMinor : null,
          bond.note
        ])
      ])
    ).toEqual([
      [
        "TESTER, ALPHA SYNTHETIC",
        [["Charge", "714.2(5)", "Synthetic Theft 5th (Completed)"]],
        [[0, "monetary", 30_000, "Cash Only"]]
      ],
      [
        "TESTER-DOE, BETA",
        [
          ["Bench warrant", "908.11", "Violation Of Probation - 1985"],
          ["Arrest warrant", "321J.2(2)(a)", "Synthetic Operating (SRMS)"],
          ["Sentenced", null, "Serving 4 days - Concurrent"],
          ["Hold", null, "Hold-Out of County for SYNTHETIC COUNTY SHERIFF'S OFFICE"]
        ],
        [
          [0, "no_bond", null, null],
          [1, "unknown", null, "Cash / Multiple Cases"],
          [2, "monetary", 0, "The source displays $0.00; this is not interpreted as no bond."],
          [3, "no_bond", null, null]
        ]
      ]
    ]);
  });

  it("keeps a person held on more than two hundred separate hold reasons", async () => {
    const holds = Array.from(
      { length: 240 },
      (_, index) =>
        `Charge: 714.2(5) - Synthetic Theft ${index + 1}; Arrest Date 01/02/2000; Bond - Cash Only, $300.00; Set By Judge;`
    ).join("<br />");
    const result = await runSourceAdapter(adapter([record({ hold_reasons: holds })]), context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.bookings[0]?.charges).toHaveLength(240);
    expect(result.snapshot.bookings[0]?.charges.at(-1)?.description).toBe("Synthetic Theft 240");
  });

  it("drops age, photo, arrest dates, and other personal fields", async () => {
    const result = await runSourceAdapter(adapter(), context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const serialized = JSON.stringify(result.snapshot);
    for (const excluded of [
      "c3ludGhldGlj",
      "01/02/2000",
      "02 Jan 2000",
      "Synthetic Police Department",
      "Arrest Date",
      "Set By",
      "W0000001",
      "TESTER, RELEASED",
      "TESTER, JUVENILE"
    ]) {
      expect(serialized).not.toContain(excluded);
    }
  });

  it("reads a sentence under a longer Sentenced heading", () => {
    expect(
      parseJailPortalHoldReason("Sentenced To Jail: Serving 1095 Days - Synthetic; Bond - No Bond;")
    ).toMatchObject({
      label: "Sentenced To Jail",
      statuteCode: null,
      description: "Serving 1095 Days - Synthetic"
    });
    expect(
      parseJailPortalHoldReason("County Sentenced: Serving 30 Days - Synthetic; Bond - $0.00;")
    ).toMatchObject({ label: "County Sentenced", description: "Serving 30 Days - Synthetic" });
  });

  it("reads Iberville and Assumption parish code shapes", () => {
    const read = (entry: string) => parseJailPortalHoldReason(entry, { louisianaStatutes: true });
    expect(
      read(
        "Charge: 14:67/14:67.1 - SYNTHETIC THEFT / SYNTHETIC OF GOODS (FELONY) - 1 Count; Arrest Date 12/01/2026; Bond - Unspecified, $10000.00; Set By Judge Doe;"
      )
    ).toMatchObject({
      label: "Charge",
      statuteCode: "14:67/14:67.1",
      description: "SYNTHETIC THEFT / SYNTHETIC OF GOODS (FELONY) - 1 Count",
      bond: { type: "Unspecified", amountMinor: 1_000_000 }
    });
    expect(read("Charge: 14:27-14:30 - SYNTHETIC ATTEMPT - 1 Count;").statuteCode).toBe(
      "14:27-14:30"
    );
    expect(read("Charge: 40:966.A1 - SYNTHETIC POSSESSION;").statuteCode).toBe("40:966.A1");
    expect(
      read(
        "Charge: 14:95.1.E(1)(a) - SYNTHETIC FIREARM - FELONY - 10 Years; Arrest Date 12/01/2026; Bond - HOLD WITH OUT BOND; Set By Judge Doe;"
      )
    ).toMatchObject({
      statuteCode: "14:95.1.E(1)(a)",
      bond: { type: "HOLD WITH OUT BOND", amountMinor: null }
    });
    expect(read("Charge: 14.34.9.1 - SYNTHETIC BATTERY OF A PARTNER;")).toMatchObject({
      label: "Charge",
      statuteCode: "14.34.9.1",
      description: "SYNTHETIC BATTERY OF A PARTNER"
    });
    expect(
      read(
        "Warrant: Bench/Fugitive warrant WAR-IBV123-26 (City Court 123 - SYNTHETIC FAILURE TO APPEAR); Arrest Date 12/01/2026; Bond - $0.00;"
      )
    ).toMatchObject({
      label: "Bench/Fugitive warrant",
      statuteCode: null,
      description: "City Court 123 - SYNTHETIC FAILURE TO APPEAR"
    });
    expect(
      read(
        "Warrant: Bench/Fugitive warrant W2026-0001 issued by Synthetic, LA (15:574 - Fugitive Warrant Other Agency - SYNTHETIC); Arrest Date 12/01/2026; Bond - Unspecified;"
      )
    ).toMatchObject({
      label: "Bench/Fugitive warrant",
      statuteCode: "15:574",
      description: "Fugitive Warrant Other Agency - SYNTHETIC"
    });
    expect(
      read("St. Probation for La. Probation and & Parole; Arrest Date 12/01/2026;")
    ).toMatchObject({
      label: "Hold",
      statuteCode: null,
      description: "St. Probation for La. Probation and & Parole"
    });
  });

  it("reads Louisiana Revised Statutes, local codes, and headings", () => {
    const read = (entry: string) => parseJailPortalHoldReason(entry, { louisianaStatutes: true });
    expect(
      read(
        "Charge: 14:30.1 - SYNTHETIC SECOND DEGREE (FELONY); Arrest Date 12/01/2026; Bond - 10%, $50000.00; Set By Judge Doe;"
      )
    ).toMatchObject({
      label: "Charge",
      statuteCode: "14:30.1",
      description: "SYNTHETIC SECOND DEGREE (FELONY)",
      bond: { type: "10%", amountMinor: 5_000_000 }
    });
    expect(read("Charge: 40:966 A(1) - SYNTHETIC POSSESSION (FELONY);").statuteCode).toBe(
      "40:966 A(1)"
    );
    expect(read("Charge: 14:98A(1) - SYNTHETIC OPERATING (FELONY);").statuteCode).toBe("14:98A(1)");
    expect(read("Charge: 15:571.11.1 - SYNTHETIC SECTION (FELONY);").statuteCode).toBe(
      "15:571.11.1"
    );
    expect(read("Charge: 14:34-1.1 - SYNTHETIC RANGE (FELONY) - 2 COUNTS;").statuteCode).toBe(
      "14:34-1.1"
    );
    expect(read("Charge: 14:35.3 - 2ND DEGREE SYNTHETIC (FELONY);")).toMatchObject({
      statuteCode: "14:35.3",
      description: "2ND DEGREE SYNTHETIC (FELONY)"
    });
    expect(read("Charge: City Ord 123 - SYNTHETIC LOCAL; Arrest Date 12/01/2026;")).toMatchObject({
      label: "Charge",
      statuteCode: "City Ord 123",
      description: "SYNTHETIC LOCAL"
    });
    expect(read("Charge: . - SYNTHETIC NO CODE; Arrest Date 12/01/2026; Set By;")).toMatchObject({
      statuteCode: null,
      description: "SYNTHETIC NO CODE",
      bond: null
    });
    expect(
      read(
        "ONSITE CHARGE: 14:67 - SYNTHETIC THEFT (FELONY); Bond - SURETY, $5000.00; Set By A B C;"
      )
    ).toMatchObject({ label: "Charge", statuteCode: "14:67", bond: { type: "SURETY" } });
    expect(
      read("WARRANT: Art 899 - SYNTHETIC PROBATION; Bond - NO BOND; Set By A B;")
    ).toMatchObject({
      label: "Warrant",
      statuteCode: "Art 899",
      description: "SYNTHETIC PROBATION"
    });
    expect(read("P & P : 123 - SYNTHETIC HOLD; Bond - NO BOND; Set By A;")).toMatchObject({
      label: "P & P",
      statuteCode: "123",
      description: "SYNTHETIC HOLD"
    });
    expect(
      read("DISTRICT COURT: 14:35.3L - 14:35.3L SYNTHETIC (FELONY); Bond - SURETY; Set By A B C;")
    ).toMatchObject({ label: "District Court", statuteCode: "14:35.3L" });
    expect(read("CITY COURT: 14:67/B - SYNTHETIC (MISD); Bond - NO BOND;")).toMatchObject({
      label: "City Court",
      statuteCode: "14:67/B"
    });
    expect(
      read("HOLDING OTHER AGENCY: Art 99 - SYNTHETIC AGENCY HOLD; Bond - NO BOND;")
    ).toMatchObject({ label: "Holding Other Agency", statuteCode: "Art 99" });
    expect(
      read("WARRANT: LA RS 32-1(B) - SYNTHETIC TRAFFIC (12 A B 34 C); Bond - SURETY, $500.00;")
    ).toMatchObject({ label: "Warrant", statuteCode: "LA RS 32-1(B)" });
    expect(
      read("CITY COURT: 14:35.3 - 14:35.3 - SYNTHETIC; PART TWO; Bond - NO BOND; Set By A B C;")
    ).toMatchObject({ statuteCode: "14:35.3", description: "14:35.3 - SYNTHETIC; PART TWO" });
    expect(
      read(
        "Charge: Warrant - 29th JDC Bench Warrant; Arrest Date 12/01/2026; Bond - 10%; Set By Doe Bond;"
      )
    ).toMatchObject({
      label: "Charge",
      statuteCode: null,
      description: "Warrant - 29th JDC Bench Warrant",
      bond: { type: "10%", amountMinor: null }
    });
    expect(read("DOC Housing: Serving 1825 Days - Sentence; Bond - No Bond, $0.00;")).toMatchObject(
      { label: "DOC Housing", statuteCode: null, description: "Serving 1825 Days - Sentence" }
    );
    expect(
      read("Probation Revocation: Serving 365 Days - Sentence; Arrest Date 12/01/2026;")
    ).toMatchObject({ label: "Probation Revocation" });
    expect(
      read("Probation & Parole Detainer for State of Louisiana; Arrest Date 12/01/2026;")
    ).toMatchObject({
      label: "Detainer",
      statuteCode: null,
      description: "Probation & Parole Detainer for State of Louisiana",
      bond: null
    });
    expect(() => parseJailPortalHoldReason("Charge: 14:30.1 - SYNTHETIC;")).toThrow(
      "HOLD_REASON_UNREADABLE"
    );
  });

  it("reads Indiana Code sections and holds named by their heading", () => {
    const read = (entry: string) =>
      parseJailPortalHoldReason(entry, { chargesWithoutStatute: true });
    expect(
      read("Charge: 35-44.1-3-1 - L6-RESISTING LAW ENFORCEMENT; Bond - No Bond;")
    ).toMatchObject({
      label: "Charge",
      statuteCode: "35-44.1-3-1",
      description: "L6-RESISTING LAW ENFORCEMENT"
    });
    expect(
      read("Charge: 35-48-4-6.1(A) Possession of Synthetic (L6); Bond - Concurrent To;")
    ).toMatchObject({
      statuteCode: "35-48-4-6.1(A)",
      description: "Possession of Synthetic (L6)"
    });
    expect(
      read("Charge: 35-43-4-2(a)(1)(A)[12H] - L6-THEFT- SYNTHETIC (Warrant Arrest);")
    ).toMatchObject({
      statuteCode: "35-43-4-2(a)(1)(A)[12H]",
      description: "L6-THEFT- SYNTHETIC (Warrant Arrest)"
    });
    expect(read("Charge: 35-44.1-3-1 (c)(1) - L6-RESISTING SYNTHETIC;")).toMatchObject({
      statuteCode: "35-44.1-3-1 (c)(1)"
    });
    expect(
      read("Charge: 35-43-4-2(a)1(B) - L6-THEFT-MOTOR SYNTHETIC (Warrant Arrest);")
    ).toMatchObject({
      statuteCode: "35-43-4-2(a)1(B)",
      description: "L6-THEFT-MOTOR SYNTHETIC (Warrant Arrest)"
    });
    expect(
      read("Charge: 35-42 Synthetic Battery (L6-DOMESTIC BATTERY-W/ SYNTHETIC) (L6);")
    ).toMatchObject({
      statuteCode: "35-42",
      description: "Synthetic Battery (L6-DOMESTIC BATTERY-W/ SYNTHETIC) (L6)"
    });
    expect(read("Charge: 7.1-5-7-7 - SYNTHETIC MINOR OFFENSE (C);")).toMatchObject({
      statuteCode: "7.1-5-7-7"
    });
    expect(read("Charge: Operating While Intoxicated BAC .08 (L6);")).toMatchObject({
      statuteCode: null,
      description: "Operating While Intoxicated BAC .08 (L6)"
    });
    expect(read("72 Hour Hold : 72 hour hold; Bond - No Bond;")).toMatchObject({
      label: "72 Hour Hold",
      description: "72 hour hold"
    });
    expect(read("Parole Hold: Synthetic Parole; Arrest Date 12/01/2026;")).toMatchObject({
      label: "Parole Hold",
      description: "Synthetic Parole"
    });
    expect(
      read("Court Order : 35-44.1-3-1 - L6-OBSTRUCTION OF SYNTHETIC; Arrest Date 12/01/2026;")
    ).toMatchObject({
      label: "Court Order",
      statuteCode: "35-44.1-3-1",
      description: "L6-OBSTRUCTION OF SYNTHETIC"
    });
    expect(
      read(
        "Court Order : 9-30-5-1(b) Operating .08 BAC - Synthetic with.15% Or More; Arrest Date 12/01/2026; Bond - No Bond;"
      )
    ).toMatchObject({
      label: "Court Order",
      statuteCode: "9-30-5-1(b)",
      description: "Operating .08 BAC - Synthetic with.15% Or More"
    });
    expect(read("Court Order Sentenced: Serving 30 Days - Synthetic;")).toMatchObject({
      label: "Court Order Sentenced",
      description: "Serving 30 Days - Synthetic"
    });
  });

  it("reads a South Carolina hold that names only the other agency", () => {
    expect(
      parseJailPortalHoldReason(
        "Holding for Other Agency: Synthetic County Sheriff; Arrest Date 12/01/2026;",
        { chargesWithoutStatute: true }
      )
    ).toEqual({
      label: "Holding for Other Agency",
      statuteCode: null,
      description: "Synthetic County Sheriff",
      bond: null
    });
    expect(() =>
      parseJailPortalHoldReason("Holding for Other Agency: Synthetic County Sheriff;")
    ).toThrow("HOLD_REASON_UNREADABLE");
  });

  it("reads Tennessee local codes, slashed names, and slashed warrant types", () => {
    expect(
      parseJailPortalHoldReason(
        "Charge: PV-26-123 - Probation Violation Felony; Arrest Date 12/01/2026; Bond - Cash/Surety, $5000.00; Set By Other;"
      )
    ).toEqual({
      label: "Charge",
      statuteCode: null,
      description: "Probation Violation Felony",
      bond: { type: "Cash/Surety", noBond: false, conflicting: false, amountMinor: 500_000 }
    });
    expect(
      parseJailPortalHoldReason("Charge: RB-RB - Revoked Bond; Arrest Date 12/01/2026;")
    ).toMatchObject({
      label: "Charge",
      statuteCode: null,
      description: "Revoked Bond"
    });
    expect(
      parseJailPortalHoldReason("Charge: FTA / Failure to Appear; Arrest Date 12/01/2026;")
    ).toMatchObject({
      label: "Charge",
      statuteCode: null,
      description: "FTA / Failure to Appear"
    });
    expect(
      parseJailPortalHoldReason(
        "Warrant: Capias Pro / Fine Costs warrant W262000001; Arrest Date 12/01/2026;"
      )
    ).toMatchObject({ label: "Capias Pro / Fine Costs warrant", statuteCode: null });
    expect(() => parseJailPortalHoldReason("Charge: PV-26-123 - Probation: Violation")).toThrow(
      "HOLD_REASON_UNREADABLE"
    );
  });

  it("reads each kind of hold reason and refuses one it does not know", () => {
    expect(
      parseJailPortalHoldReason(
        "Warrant: Failure to Appear warrant W2600576 issued by Clinton, IA (321.561 - DRIVING WHILE BARRED); Arrest Date 10/24/2026; Bond - Cash/Surety, $2000.00; Set By Judge;"
      )
    ).toEqual({
      label: "Failure to Appear warrant",
      statuteCode: "321.561",
      description: "DRIVING WHILE BARRED",
      bond: { type: "Cash/Surety", noBond: false, conflicting: false, amountMinor: 200_000 }
    });
    expect(
      parseJailPortalHoldReason(
        "Warrant: Arrest warrant AGCR000001 issued by SYNTHETIC, IA; Arrest Date 10/05/2026; Bond - Cash/Surety, $2000.00; Set By Judge;"
      )
    ).toMatchObject({ label: "Arrest warrant", statuteCode: null, description: "Arrest warrant" });
    expect(
      parseJailPortalHoldReason("Charge: 453B.12 - Synthetic Stamp (Completed) - 4 Counts")
    ).toEqual({
      label: "Charge",
      statuteCode: "453B.12",
      description: "Synthetic Stamp (Completed) - 4 Counts",
      bond: null
    });
    expect(
      parseJailPortalHoldReason(
        "Charge: 708.2A(2)(b) - Synthetic Assault; 1st Off; Arrest Date 08/15/2026; Bond - Cash (in defendant's name only), $0.00; Set By Scheduled"
      )
    ).toEqual({
      label: "Charge",
      statuteCode: "708.2A(2)(b)",
      description: "Synthetic Assault; 1st Off",
      bond: {
        type: "Cash (in defendant's name only)",
        noBond: false,
        conflicting: false,
        amountMinor: 0
      }
    });
    expect(
      parseJailPortalHoldReason(
        "Mittimus: Serving 60 days - Concurrent; Arrest Date 07/27/2026; Bond - No Bond; Set By Scheduled;"
      )
    ).toMatchObject({ label: "Mittimus", description: "Serving 60 days - Concurrent" });
    expect(
      parseJailPortalHoldReason(
        "Additional Hold for Synthetic County Court; Arrest Date 10/02/2025;"
      )
    ).toMatchObject({ label: "Hold", description: "Additional Hold for Synthetic County Court" });
    expect(
      parseJailPortalHoldReason("Federal for Federal; Arrest Date 11/07/2024; Bond - No Bond;")
    ).toMatchObject({ label: "Hold", description: "Federal hold" });
    expect(
      parseJailPortalHoldReason(
        "Mittimus: Serving 2 days - Concurrent; Arrest Date 01/02/2000; Bond - No Bond, $300.00;"
      ).bond
    ).toEqual({ type: "No Bond", noBond: false, conflicting: true, amountMinor: 30_000 });
    // Wapello County's portal: city ordinances, lower-case code letters, detainers, intermittent
    // sentences, several case numbers on one warrant, and the type printed with "warrant" twice.
    expect(
      parseJailPortalHoldReason(
        "Charge: 25-76(a) - 25-76(a) Synthetic City Code- Public intoxication; Arrest Date 01/02/2000; Bond - Cash or Surety, $300.00;"
      )
    ).toMatchObject({ label: "Charge", statuteCode: "25-76(a)" });
    expect(
      parseJailPortalHoldReason(
        "Detainer-Out of County Hold: 908.11 - Violation Of Probation - 1985; Arrest Date 01/02/2000; Bond - Cash Only, $500.00;"
      )
    ).toMatchObject({
      label: "Detainer",
      statuteCode: "908.11",
      description: "Violation Of Probation - 1985"
    });
    expect(
      parseJailPortalHoldReason(
        "Intermittent Mittimus: Serving 30 days - Consecutive; Arrest Date 01/02/2000;"
      )
    ).toMatchObject({
      label: "Intermittent Mittimus",
      description: "Serving 30 days - Consecutive"
    });
    expect(
      parseJailPortalHoldReason(
        "Warrant: Failure to Appear warrant SYN0001 issued by Synthetic, IA (321j.21 - Synthetic Revocation); Bond - See First Charge;"
      )
    ).toMatchObject({ label: "Failure to Appear warrant", statuteCode: "321j.21" });
    expect(
      parseJailPortalHoldReason(
        "Warrant: Arrest Warrant warrant SYN0001, SYN0002 issued by Synthetic, IA (714.2(2) - Synthetic Theft); Bond - No Bond;"
      )
    ).toMatchObject({ label: "Arrest warrant", statuteCode: "714.2(2)" });
    // Upshur County, TX: Texas code sections with the state offense code after the offense.
    expect(
      parseJailPortalHoldReason(
        "Reportable Charge: PC 22.01(b-2) - SYNTHETIC ASSAULT-13990082 (Capias); Arrest Date 01/02/2000; Bond - Surety, $5000.00; Set By PCT 2 JP;"
      )
    ).toMatchObject({
      label: "Charge",
      statuteCode: "PC 22.01(b-2)",
      description: "SYNTHETIC ASSAULT (Capias)"
    });
    expect(
      parseJailPortalHoldReason("Non-reportable Charge: FD - Federal Detainer; Bond - No Bond;")
    ).toMatchObject({ statuteCode: null, description: "Federal Detainer" });
    expect(
      parseJailPortalHoldReason("Non-reportable Charge: ICE DETAINER; Bond - No Bond;")
    ).toMatchObject({ label: "Hold", description: "ICE DETAINER" });
    expect(
      parseJailPortalHoldReason(
        "Out of County Charge: Unspecified warrant SYN-1 issued by SYNTHETIC, TX (HSC 481.115(b) - SYNTHETIC POSSESSION &lt;1G- 35990247); Bond - No Bond;"
      )
    ).toMatchObject({ statuteCode: "HSC 481.115(b)", description: "SYNTHETIC POSSESSION <1G" });
    expect(
      parseJailPortalHoldReason(
        "Out of County Charge: Unspecified warrant SYN0002 (SYNTHETIC DETAINER); Arrest Date 01/01/2000; Bond - No Bond, $0.00; Set By PCT 2 JP;"
      )
    ).toMatchObject({
      label: "Unspecified warrant",
      statuteCode: null,
      description: "SYNTHETIC DETAINER"
    });
    expect(
      parseJailPortalHoldReason(
        "Warrant Charge: Felony - Criminal warrant W000000001 (PC 42.072(b) - SYNTHETIC STALKING); Bond - Cash/Surety, $65000.00; Set By Synthetic;"
      )
    ).toEqual({
      label: "Felony - Criminal warrant",
      statuteCode: "PC 42.072(b)",
      description: "SYNTHETIC STALKING",
      bond: { type: "Cash/Surety", noBond: false, conflicting: false, amountMinor: 6_500_000 }
    });
    expect(
      parseJailPortalHoldReason(
        "Warrant Charge: Unspecified warrant  (PC 22.04(f) - SYNTHETIC INJURY &gt;=$300K); Arrest Date 01/01/2000; Bond - Bail Bond, $1500000.00; Set By Synthetic;"
      )
    ).toMatchObject({
      label: "Unspecified warrant",
      statuteCode: "PC 22.04(f)",
      description: "SYNTHETIC INJURY >=$300K"
    });
    expect(
      parseJailPortalHoldReason(
        "Charge: PC 49.09(b) - SYNTHETIC DWI; Arrest Date 01/01/2000; Bond - No Bond Allowed, $0.00; Set By Synthetic;"
      ).bond
    ).toEqual({ type: "No Bond Allowed", noBond: true, conflicting: false, amountMinor: null });
    expect(
      parseJailPortalHoldReason(
        "Charge: PC 49.09(b) - SYNTHETIC DWI; Bond - No Bond Allowed, $5.00;"
      ).bond
    ).toEqual({ type: "No Bond Allowed", noBond: false, conflicting: true, amountMinor: 500 });
    for (const [entry, statuteCode] of [
      [
        "Charge: 16-5-23.1(f)(2) - SYNTHETIC BATTERY; Arrest Date 01/01/2000; Bond - Cash, $500.00; Set By Synthetic;",
        "16-5-23.1(f)(2)"
      ],
      ["Charge: 16-13-30.1 - SYNTHETIC POSSESSION; Bond - No Bond, $0.00;", "16-13-30.1"],
      ["Charge: 16-8-12 (B) - SYNTHETIC THEFT; Bond - Cash, $500.00;", "16-8-12 (B)"],
      ["Charge: 16-5-23((e)(1) - SYNTHETIC BATTERY; Bond - Cash, $500.00;", "16-5-23((e)(1)"],
      [
        "Charge: 40-8-76.1 - SYNTHETIC SAFETY BELTS; REQUIRED USAGE; Arrest Date 01/01/2000; Bond - Cash, $15.00;",
        "40-8-76.1"
      ]
    ] as const) {
      expect(parseJailPortalHoldReason(entry), entry).toMatchObject({
        label: "Charge",
        statuteCode
      });
    }
    expect(
      parseJailPortalHoldReason(
        "Charge: 16-5-23.1(f)(2) FELONY - SYNTHETIC BATTERY; Bond - No Bond;"
      )
    ).toMatchObject({ statuteCode: "16-5-23.1(f)(2)", description: "SYNTHETIC BATTERY (FELONY)" });
    expect(
      parseJailPortalHoldReason(
        "Charge: Arrest warrant 0000MP0000001 issued by Synthetic, GA (16-5-23 - SYNTHETIC BATTERY); Arrest Date 01/01/2000; Bond - Cash, $500.00; Set By Synthetic;"
      )
    ).toMatchObject({
      label: "Arrest warrant",
      statuteCode: "16-5-23",
      description: "SYNTHETIC BATTERY"
    });
    expect(
      parseJailPortalHoldReason(
        "Charge: Failure to Appear warrant 0000SC0000001 issued by Synthetic, GA (40-6-391 - SYNTHETIC DUI); Bond - No Bond;"
      )
    ).toMatchObject({ label: "Failure to Appear warrant", statuteCode: "40-6-391" });
    expect(
      parseJailPortalHoldReason(
        "Hold For Other Agency: Failure to Appear warrant 00CR00001 issued by Synthetic, GA (40-6-391 - SYNTHETIC DUI); Bond - No Bond;"
      )
    ).toMatchObject({ label: "Failure to Appear warrant", statuteCode: "40-6-391" });
    expect(
      parseJailPortalHoldReason(
        "Charge: Arrest warrant issued by Synthetic, GA (16-13-30(a) - SYNTHETIC POSSESSION); Arrest Date 01/01/2000; Bond - $500.00; Set By Pre-Set Bond;"
      )
    ).toMatchObject({
      label: "Arrest warrant",
      statuteCode: "16-13-30(a)",
      bond: { type: null, noBond: false, conflicting: false, amountMinor: 50_000 }
    });
    for (const entry of [
      "Hold for Superior Court: Unspecified warrant 0000MP0000001/0000MP0000002 issued by Synthetic, GA; Arrest Date 01/01/2000; Bond - No Bond; Set By Synthetic;",
      "Hold for Synthetic County SO: Arrest warrant WAR#00001 issued by Synthetic, GA; Arrest Date 01/01/2000; Set By Synthetic;",
      "U.S.M. Hold: Arrest warrant issued by Synthetic, GA; Arrest Date 01/01/2000; Bond - No Bond;",
      "Hold for Synthetic: Arrest warrant Case# W000000001 issued by Synthetic County, AL; Arrest Date 01/01/2000;"
    ]) {
      expect(parseJailPortalHoldReason(entry), entry).toMatchObject({ statuteCode: null });
    }
    expect(
      parseJailPortalHoldReason(
        "Charge: Bench(FTA) warrant 0000SUCR000 issued by Synthetic, GA (17-6-12 - Failure to Appear FELONY); Arrest Date 01/01/2000; Bond - Not Set, $0.00;"
      )
    ).toMatchObject({
      label: "Bench(FTA) warrant",
      statuteCode: "17-6-12",
      description: "Failure to Appear FELONY"
    });
    expect(
      parseJailPortalHoldReason(
        "Charge: Probation Non-Comp. warrant RG00000000 RP00000 (42-8-38 - Probation Non-Compliance); Arrest Date 01/01/2000; Bond - No Bond, $0.00;"
      )
    ).toMatchObject({ label: "Probation Non-Comp. warrant", statuteCode: "42-8-38" });
    expect(
      parseJailPortalHoldReason(
        "Sheriff&#39;s Hold for Synthetic County Superior Court; Arrest Date 01/01/2000; Bond - Bound Over to Superior, $5000.00; Set By Magistrate- Superior Court;"
      )
    ).toMatchObject({
      label: "Hold",
      statuteCode: null,
      description: "Sheriff's Hold for Synthetic County Superior Court"
    });
    expect(
      parseJailPortalHoldReason(
        "Revoked Bond (Motion to Revoke of Bond): 16-25-0020(e)(1)(a)1 - 2101 - Synthetic Assault / Domestic Violence, 2nd degree; Arrest Date 01/01/2000; Bond - $0.00;",
        { chargesWithoutStatute: true }
      )
    ).toMatchObject({
      label: "Revoked Bond (Motion to Revoke of Bond)",
      statuteCode: "16-25-0020(e)(1)(a)1",
      description: "Synthetic Assault / Domestic Violence, 2nd degree"
    });
    const sc = { chargesWithoutStatute: true };
    expect(
      parseJailPortalHoldReason(
        "Revoked Bond Motion: 16-25-0020(A) - Synthetic Assault / Domestic Violence, 2nd degree; Bond - No Bond;",
        sc
      )
    ).toMatchObject({ label: "Revoked Bond Motion", statuteCode: "16-25-0020(A)" });
    expect(
      parseJailPortalHoldReason("Charge: 0 - Synthetic Bench Warrant; Bond - Cash , $500.00;", sc)
    ).toMatchObject({ statuteCode: null, description: "Synthetic Bench Warrant" });
    expect(
      parseJailPortalHoldReason("Charge: 5 - Synthetic Bench Warrant; Bond - Cash , $500.00;", sc)
    ).toMatchObject({ statuteCode: null, description: "Synthetic Bench Warrant" });
    expect(
      parseJailPortalHoldReason("Commitment: Serving 30 Days - Consecutive; Bond - $0.00;", sc)
    ).toMatchObject({ label: "Commitment", description: "Serving 30 Days - Consecutive" });
    expect(
      parseJailPortalHoldReason(
        "Pretrial: 16-25-0020(B) - 21 - Synthetic Assault / Domestic Violence, 2nd degree; Bond - Surety, $10000.00; Set By Synthetic;",
        sc
      )
    ).toMatchObject({
      label: "Pretrial",
      statuteCode: "16-25-0020(B)",
      description: "Synthetic Assault / Domestic Violence, 2nd degree"
    });
    expect(
      parseJailPortalHoldReason(
        "Pretrial: GS/CC 16-13-30 - Synthetic Petit Larceny; Bond - Surety, $500.00;",
        sc
      )
    ).toMatchObject({ statuteCode: "16-13-30", description: "Synthetic Petit Larceny" });
    expect(
      parseJailPortalHoldReason(
        "Pretrial: 44-53-0375(d)(1) - 44-53-0375(d)(1) Synthetic Poss. of Meth; Bond - Surety, $5000.00;",
        sc
      )
    ).toMatchObject({
      statuteCode: "44-53-0375(d)(1)",
      description: "44-53-0375(d)(1) Synthetic Poss. of Meth"
    });
    expect(
      parseJailPortalHoldReason(
        "Pretrial: Hold for Other Agency - Hold for Other Agency; Arrest Date 01/01/2000;",
        sc
      )
    ).toMatchObject({ label: "Pretrial", statuteCode: null, description: "Hold for Other Agency" });
    expect(
      parseJailPortalHoldReason(
        "Charge: 1.01.001 - Synthetic Resisting Arrest; Arrest Date 01/01/2000; Bond - PR/OR, $500.00; Set By Synthetic J. Doe - Magistrate;",
        sc
      )
    ).toMatchObject({
      label: "Charge",
      statuteCode: null,
      description: "Synthetic Resisting Arrest"
    });
    expect(() => parseJailPortalHoldReason("Charge: 1.01.001 - 123;", sc)).toThrow(
      "HOLD_REASON_UNREADABLE"
    );
    for (const entry of [
      "Charge: 1.01.001 - Synthetic Resisting Arrest;",
      "Revoked Bond Motion: 16-25-0020(A) - Synthetic Assault; Bond - No Bond;",
      "Charge: 0 - Synthetic Bench Warrant;",
      "Commitment: Serving 30 Days - Consecutive;",
      "Pretrial: Hold for Other Agency - Hold for Other Agency;",
      "Pretrial: 16-25-0020(B) - 21 - Synthetic Assault;"
    ]) {
      expect(() => parseJailPortalHoldReason(entry), entry).toThrow("HOLD_REASON_UNREADABLE");
    }
    expect(
      parseJailPortalHoldReason(
        "Bond Revoked: 2101 - Synthetic Assault; Arrest Date 01/01/2000; Bond - No Bond;",
        { chargesWithoutStatute: true }
      )
    ).toMatchObject({ label: "Bond Revoked", statuteCode: null, description: "Synthetic Assault" });
    expect(
      parseJailPortalHoldReason(
        "Revoked Bond (Violation of Bond Bench Warrant): Arrest warrant 0000P0000000 issued by County, SC; Arrest Date 01/01/2000; Bond - Surety Bond, $5000.00; Set By Synthetic Clerk (Synthetic Clerk of Court);"
      )
    ).toMatchObject({ label: "Arrest warrant", statuteCode: null });
    expect(
      parseJailPortalHoldReason(
        "Warrant Charge: Arrest warrant 0000A0000000000 issued by County, SC (16-25-0020(A) - 2101 - Synthetic Assault); Arrest Date 01/01/2000; Bond - No Bond / Bond Revoked, $0.00;"
      )
    ).toMatchObject({ statuteCode: "16-25-0020(A)", description: "Synthetic Assault" });
    expect(
      parseJailPortalHoldReason(
        "Charge: Family Court Bench Warrant; Arrest Date 01/01/2000; Bond - Cash , $500.00; Set By Synthetic Judge-Family;",
        { chargesWithoutStatute: true }
      )
    ).toMatchObject({
      label: "Charge",
      statuteCode: null,
      description: "Family Court Bench Warrant"
    });
    expect(
      parseJailPortalHoldReason("Additional Hold: Unspecified warrant; Arrest Date 01/01/2000;")
    ).toMatchObject({
      label: "Unspecified warrant",
      statuteCode: null,
      description: "Unspecified warrant"
    });
    expect(
      parseJailPortalHoldReason(
        "Warrant Charge: Unspecified warrant 00-00-00-0000. (16-8-12 - SYNTHETIC THEFT); Arrest Date 01/01/2000; Bond - Cash, $500.00;"
      )
    ).toMatchObject({
      label: "Unspecified warrant",
      statuteCode: "16-8-12",
      description: "SYNTHETIC THEFT"
    });
    expect(
      parseJailPortalHoldReason(
        "Charge: 40-8-76.1 - SYNTHETIC SAFETY BELTS; REQUIRED USAGE; Bond - Cash, $15.00;"
      ).description
    ).toBe("SYNTHETIC SAFETY BELTS; REQUIRED USAGE");
    for (const entry of [
      "Detainer: Synthetic; Bond - No Bond;",
      "Charge: Synthetic without a statute;",
      "Charge: 714.2(5) - Synthetic; Bond - Cash Only, $1,000.00;"
    ]) {
      expect(() => parseJailPortalHoldReason(entry), entry).toThrow();
    }
  });

  it("reads Illinois statute citations only under a known heading", () => {
    const options = { chargeHeadings: ["Charge (ON VIEW)", "Charge/Arrest"] };
    expect(
      parseJailPortalHoldReason(
        "Charge (ON VIEW): 720 ILCS 5/12-3.2 - Domestic Battery - Bodily Harm (M); Arrest Date 12/01/2026; Bond - No Bond, $0.00; Set By Judge;",
        options
      )
    ).toEqual({
      label: "Charge",
      statuteCode: "720 ILCS 5/12-3.2",
      description: "Domestic Battery - Bodily Harm (M)",
      bond: { type: "No Bond", noBond: true, conflicting: false, amountMinor: null }
    });
    expect(
      parseJailPortalHoldReason(
        "Charge (ON VIEW): 625 ILCS 5/11-501(a)(2) - DUI - Alcohol (M); Bond - No Bond;",
        options
      ).statuteCode
    ).toBe("625 ILCS 5/11-501(a)(2)");
    expect(
      parseJailPortalHoldReason(
        "Charge (ON VIEW): 720 ILCS 570/402 - Possession of a Controlled Substance (F);",
        options
      ).statuteCode
    ).toBe("720 ILCS 570/402");
    expect(
      parseJailPortalHoldReason(
        "Charge (ON VIEW): 720 ILCS 5/12-3.05(b-10) - Aggravated Battery (F);",
        options
      ).statuteCode
    ).toBe("720 ILCS 5/12-3.05(b-10)");
    expect(
      parseJailPortalHoldReason(
        "Charge (ON VIEW): 625 ILCS 5/11-501(b)(1.5) - Synthetic Offense (F);",
        options
      ).statuteCode
    ).toBe("625 ILCS 5/11-501(b)(1.5)");
    expect(
      parseJailPortalHoldReason("Charge (ON VIEW): 720-5/16-1-1 - Synthetic Theft (M);", options)
        .statuteCode
    ).toBe("720-5/16-1-1");
    expect(
      parseJailPortalHoldReason("Charge (ON VIEW): 1234 - Failure To Appear (M);", options)
    ).toMatchObject({ statuteCode: null, description: "Failure To Appear (M)" });
    expect(
      parseJailPortalHoldReason(
        "Warrant: Federal Charge warrant 4:26-cr-40000-SLD-RLH issued by Other, Federal; Bond - No Bond, $0.00;"
      ).label
    ).toBe("Federal Charge warrant");
    expect(
      parseJailPortalHoldReason(
        "Charge/Arrest: 720-5/16-1(a) - Synthetic Theft - 2 Counts; Bond - Non-Bond Hold;",
        options
      )
    ).toMatchObject({ label: "Charge", statuteCode: "720-5/16-1(a)" });
    expect(
      parseJailPortalHoldReason(
        "Out of County Hold: 730-5/5-6-4 - Violation of Probation; Bond - $0.00;",
        options
      )
    ).toMatchObject({ label: "Out of County Hold", statuteCode: "730-5/5-6-4" });
    expect(
      parseJailPortalHoldReason(
        "FTA Warrant - In County: Failure to Appear warrant WN26-00001; Arrest Date 12/01/2026;"
      ).label
    ).toBe("Failure to Appear warrant");
    expect(() =>
      parseJailPortalHoldReason(
        "Charge (ON VIEW): Petition Revoke - 720 ILCS 5/16-1 -:- Retail Theft -:- 26A (M);",
        options
      )
    ).toThrow("HOLD_REASON_UNREADABLE");
    expect(() =>
      parseJailPortalHoldReason(
        "Charge (OTHER): 720 ILCS 5/12-3.2 - Domestic Battery (M);",
        options
      )
    ).toThrow("HOLD_REASON_UNREADABLE");
    expect(() =>
      parseJailPortalHoldReason("Charge (ON VIEW): 720 ILCS 5/12-3.2 - Domestic Battery (M);")
    ).toThrow("HOLD_REASON_UNREADABLE");
  });

  it("reads Ohio Revised Code sections and their offense text", () => {
    const read = (entry: string) => {
      const reason = parseJailPortalHoldReason(entry);
      return [reason.statuteCode, reason.description];
    };
    expect(read("Charge: 2911.21A1 - Synthetic Trespass _ land premises of another;")).toEqual([
      "2911.21A1",
      "Synthetic Trespass - land premises of another"
    ]);
    expect(read("Charge: 2917.11 E3d - Synthetic DOC/P - M4; Bond - Cash Only, $500.00;")).toEqual([
      "2917.11 E3d",
      "Synthetic DOC/P (M4)"
    ]);
    expect(read("Charge: 2921.12A1 - Synthetic Tampering w/ Evidence _ alter,;")).toEqual([
      "2921.12A1",
      "Synthetic Tampering w/ Evidence"
    ]);
    expect(
      read("Charge: 2951 - Synthetic Control (Probation Violation); Bond - Cash/Surety, $500.00;")
    ).toEqual([null, "Synthetic Control (Probation Violation)"]);
    expect(() => parseJailPortalHoldReason("Charge: 2921.12A1 - Synthetic alter,;")).toThrow(
      "HOLD_REASON_UNREADABLE"
    );
  });

  it("leaves out charges the portal marks as expunged", () => {
    const held = record({
      hold_reasons: [
        "Charge: 1.01.001 - Synthetic Resisting Arrest; Bond - PR/OR, $500.00;",
        "Charge: EXP - EXPUNGED; Arrest Date 01/01/2000;",
        "Charge: EXPUNGED;"
      ].join("<br />")
    });
    const roster = parseJailPortalList(
      { records: [held], total_record_count: 1 },
      { chargesWithoutStatute: true }
    );
    expect(roster.records[0]!.holdReasons.map((reason) => reason.description)).toEqual([
      "Synthetic Resisting Arrest"
    ]);
  });

  it("keeps a large list where a few fresh bookings have no hold reasons yet", async () => {
    const held = Array.from({ length: 60 }, (_, index) =>
      record({ name: `TESTER, HELD ${index}` })
    );
    const fresh = ["A", "B", "C", "D", "E"].map((letter) =>
      record({ name: `TESTER, FRESH ${letter}`, hold_reasons: "" })
    );
    const kept = await runSourceAdapter(adapter([...held, ...fresh]), context());
    expect(kept.ok).toBe(true);

    const tooMany = Array.from({ length: 8 }, (_, index) =>
      record({ name: `TESTER, EMPTY ${index}`, hold_reasons: "" })
    );
    const refused = await runSourceAdapter(adapter([...held, ...tooMany]), context());
    expect(refused.ok).toBe(false);
    if (!refused.ok) {
      expect(refused.failure.diagnosticCode).toBe("CLINTON_COUNTY_HOLD_REASONS_MISSING");
    }
  });

  it("fails closed on a short, empty, duplicated, or reshaped list", async () => {
    const cases: [ReturnType<typeof adapter>, string][] = [
      [adapter(roster, { total: roster.length + 1 }), "ROSTER_COUNT_MISMATCH"],
      [adapter([]), "ROSTER_EMPTY"],
      [adapter([record({ release_date: "Tue, 04 Jan 2000 13:11:00 GMT" })]), "ROSTER_EMPTY"],
      [adapter([record(), record()]), "DUPLICATE_ROSTER_ENTRY"],
      [adapter([record({ name: "TESTER ALPHA" })]), "NAME_UNREADABLE"],
      [adapter([{ name: "TESTER, ALPHA" }]), "RECORD_SHAPE_CHANGED"],
      [adapter([record({ hold_reasons: "Detainer: Synthetic;" })]), "HOLD_REASON_UNREADABLE"],
      [
        adapter(
          ["A", "B", "C"].map((letter) => record({ name: `TESTER, ${letter}`, hold_reasons: "" }))
        ),
        "HOLD_REASONS_MISSING"
      ],
      [adapter(roster, { setup: { message: "Something else" } }), "PORTAL_SETUP_MISSING"]
    ];
    for (const [source, code] of cases) {
      const result = await runSourceAdapter(source, context());
      expect(result.ok, code).toBe(false);
      if (result.ok) continue;
      expect(result.failure.diagnosticCode).toBe(`CLINTON_COUNTY_${code}`);
    }

    const marshall = await runSourceAdapter(
      adapter(roster, { config: MARSHALL_COUNTY_JAIL_PORTAL, setup: { page_config: {} } }),
      context(MARSHALL_COUNTY_JAIL_PORTAL)
    );
    expect(marshall.ok).toBe(false);
    if (!marshall.ok) {
      expect(marshall.failure.diagnosticCode).toBe("MARSHALL_COUNTY_PORTAL_SETUP_MISSING");
    }
  });

  it("describes an unknown hold reason by its form only", () => {
    const shapes = unreadableHoldReasonShapes({
      total_record_count: 1,
      records: [
        {
          name: "TESTER, ALPHA",
          hold_reasons:
            "Charge: PC 22.01 - SYNTHETIC ASSAULT; Bond - No Bond;<br>Booking Charge: 16-13-30(a) - SYNTHETIC POSSESSION; Bond - Cash, $2500.00;",
          is_juvenile: false,
          release_date: null,
          arrest_date: null
        }
      ]
    });
    expect(shapes).toEqual(["x Charge: 99-99-99(a) - x x | Bond - Cash, $9999.99"]);
    expect(JSON.stringify(shapes)).not.toMatch(/TESTER|SYNTHETIC|2500/);
  });

  it("keeps a charge heading only when several people share it", () => {
    const person = (name: string, heading: string) => ({
      name,
      hold_reasons: `Charge (${heading}): 720 ILCS 5/12-3.2 - SYNTHETIC BATTERY (M); Bond - Odd Hold, $5.00;`,
      is_juvenile: false,
      release_date: null,
      arrest_date: null
    });
    const shapes = unreadableHoldReasonShapes({
      total_record_count: 4,
      records: [
        person("TESTER, ALPHA", "Form Words"),
        person("TESTER, BRAVO", "Form Words"),
        person("TESTER, CHARLIE", "Form Words"),
        person("TESTER, DELTA", "Lonely Heading")
      ]
    });
    expect(shapes).toEqual([
      "Charge (Form Words): 999 ILCS 9/99-9.9 - x x (x) | Bond - Odd Hold, $9.99",
      "Charge (x x): 999 ILCS 9/99-9.9 - x x (x) | Bond - Odd Hold, $9.99"
    ]);
    expect(JSON.stringify(shapes)).not.toMatch(/TESTER|SYNTHETIC|Lonely/);
  });

  it("refuses a source URL other than the approved portal page", async () => {
    const result = await runSourceAdapter(
      adapter(),
      context(CLINTON_COUNTY_JAIL_PORTAL, jailPortalSourceUrl(MARSHALL_COUNTY_JAIL_PORTAL))
    );
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.failure.diagnosticCode).toBe("CLINTON_COUNTY_SOURCE_URL_MISMATCH");
    }
  });

  it("reads an entry whose bond was set by two people", () => {
    expect(
      parseJailPortalHoldReason(
        "Original Arrest Warrant: Failure to Appear warrant WN26-00001 issued by Menard, IL (720 ILCS 5/32-10 (a) - Viol/Bail Bond Synthetic); Arrest Date 12/01/2026; Bond - Warrant Hold , $0.00; Set By Doe/Roe"
      )
    ).toMatchObject({
      label: "Failure to Appear warrant",
      description: "720 ILCS 5/32-10 (a) - Viol/Bail Bond Synthetic"
    });
  });
});
