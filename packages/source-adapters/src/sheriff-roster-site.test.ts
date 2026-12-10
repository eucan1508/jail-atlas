import { describe, expect, it } from "vitest";

import {
  ARKANSAS_ROSTER_SITES,
  CLEBURNE_COUNTY_AR_ROSTER,
  JEFFERSON_COUNTY_AR_ROSTER
} from "./arkansas-rosters.js";
import type { AdapterContext } from "./contracts.js";
import { runSourceAdapter } from "./runner.js";
import { sourceAdapterRegistry } from "./registry.js";
import { TEXAS_ROSTER_SITES } from "./texas-rosters.js";
import { MISSOURI_ROSTER_SITES } from "./missouri-rosters.js";
import { KANSAS_ROSTER_SITES } from "./kansas-rosters.js";
import { IOWA_ROSTER_SITES } from "./iowa-rosters.js";
import { ALABAMA_ROSTER_SITES } from "./alabama-rosters.js";
import { OKLAHOMA_ROSTER_SITES } from "./oklahoma-rosters.js";
import {
  createSheriffRosterSiteAdapter,
  type SheriffRosterIdFactory,
  type SheriffRosterSiteConfig
} from "./sheriff-roster-site.js";

type SyntheticRecord = Readonly<{
  bookingNumber: string;
  name: string;
  charges: readonly string[];
  bond?: string;
  withoutBookingDate?: boolean;
}>;

function context(config: SheriffRosterSiteConfig, sourceUrl = config.sourceUrl): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000081",
    source: {
      id: "00000000-0000-4000-8000-000000000082",
      officialInstitutionId: "00000000-0000-4000-8000-000000000083",
      sourceUrl,
      sourceType: "official_agency",
      officialInstitutionUrl: new URL("/", config.sourceUrl).href,
      relationshipEvidenceUrl: new URL("/", config.sourceUrl).href,
      evidenceDescription: "Synthetic sheriff roster adapter test evidence.",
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
    requestedAt: "2000-01-01T12:00:00.000Z",
    traceId: "synthetic-sheriff-roster-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function idFactory(): SheriffRosterIdFactory {
  const ids = new Map<string, string>();
  let sequence = 90;
  return (kind, sourceKey) => {
    const key = `${kind}|${sourceKey}`;
    const existing = ids.get(key);
    if (existing) return existing;
    const id = `00000000-0000-4000-8000-${String(sequence++).padStart(12, "0")}`;
    ids.set(key, id);
    return id;
  };
}

function adapter(config: SheriffRosterSiteConfig, documents: ReadonlyMap<string, string>) {
  return createSheriffRosterSiteAdapter(config, {
    fetch: async (input) => {
      const html = documents.get(input);
      return new Response(html ?? "Synthetic missing response", { status: html ? 200 : 404 });
    },
    facilityId: "00000000-0000-4000-8000-000000000084",
    createId: idFactory(),
    nowMs: () => 1_000
  });
}

// Mirrors the roster.php card markup (Jefferson County layout).
function rosterPhpPage(
  county: string,
  count: number,
  records: readonly SyntheticRecord[],
  links: readonly string[] = []
): string {
  return `<!doctype html><html><head><title>${county} Sheriff</title></head><body>
    <h1>Inmate Roster (${count})</h1>
    ${records
      .map(
        (record) => `<div class="card">
          <img alt="Mugshot of ${record.name}">
          <p>Booking #:</p><p>${record.bookingNumber}</p>
          <p>Booking Date:</p><p>01-01-2000 - 12:00 pm</p>
          <p>Charges:</p><p>${record.charges.join("<br>")}</p>
          ${record.bond ? `<p>Bond:</p><p>${record.bond}</p>` : ""}
          <a href="/roster_view.php?booking_num=${record.bookingNumber}">View Profile &gt;&gt;&gt;</a>
        </div>`
      )
      .join("\n")}
    ${links.map((href, index) => `<a href="${href}">${index + 2}</a>`).join(" ")}
    <a href="https://www.example.com/elsewhere">Elsewhere</a>
  </body></html>`;
}

// Mirrors the /inmate-roster/ card markup (Greene and Cleburne County layout).
function rosterPathPage(
  county: string,
  count: number,
  records: readonly (SyntheticRecord & { profileId: string })[],
  links: readonly string[] = []
): string {
  return `<!doctype html><html><head><title>Inmate Roster | ${county} AR Sheriff's Office</title></head><body>
    <h1 class="ptitles">Inmate Roster (${count})</h1>
    <a href="/inmate-roster/filters/current/name=asc/1">Name</a>
    <a href="/inmate-roster/filters/released/release_time=desc/1">Released</a>
    <div class="row">
    ${records
      .map(
        (record) => `<div class="col-lg-6"><div class="row">
          <div class="inmate_mugshot"><img src="/x.jpg" alt="${record.name}"></div>
          <div class="inmate_data">
            <div class="roster_name">${record.name}</div>
            <div><div class="inmate_data_bold"><strong>Booking #: </strong></div>
              <div class="inmate_data_content">${record.bookingNumber}</div></div>
            <div><div class="inmate_data_bold"><strong>Age: </strong></div>
              <div class="inmate_data_content">99</div></div>
            ${
              record.withoutBookingDate
                ? ""
                : `<div><div class="inmate_data_bold"><strong>Booking Date: </strong></div>
              <div class="inmate_data_content">01-01-2000 12:00 PM</div></div>`
            }
            ${
              record.charges.length > 0
                ? `<div><div class="inmate_data_bold"><strong>Charges: </strong></div>
              <div class="inmate_data_content">${record.charges.join("<br> ")}</div></div>`
                : ""
            }
            ${
              record.bond
                ? `<div><div class="inmate_data_bold"><strong>Bond: </strong></div>
              <div class="inmate_data_content">${record.bond}</div></div>`
                : ""
            }
            <em><a aria-label="View Profile ${record.name}" href="/inmate-roster/${record.profileId}"><strong>View Profile &gt;&gt;&gt;</strong></a></em>
          </div>
        </div></div>`
      )
      .join("\n")}
    </div>
    ${links.map((href, index) => `<a href="${href}">${index + 2}</a>`).join(" ")}
  </body></html>`;
}

const jeffersonPage = (offset: number) => `${JEFFERSON_COUNTY_AR_ROSTER.sourceUrl}?grp=${offset}`;
const cleburnePage = (page: number) =>
  `https://www.cleburnearso.gov/inmate-roster/filters/current/booking_time=desc/${page}`;

describe("sheriff roster site adapter", () => {
  it("keeps every Arkansas, Texas, Missouri, Kansas, Iowa, Alabama, and Oklahoma roster out of the default registry", () => {
    for (const site of [
      ...ARKANSAS_ROSTER_SITES,
      ...TEXAS_ROSTER_SITES,
      ...MISSOURI_ROSTER_SITES,
      ...KANSAS_ROSTER_SITES,
      ...IOWA_ROSTER_SITES,
      ...ALABAMA_ROSTER_SITES,
      ...OKLAHOMA_ROSTER_SITES
    ]) {
      expect(sourceAdapterRegistry.has(site.adapterKey)).toBe(false);
    }
  });

  it("follows roster.php pager links that repeat the page parameter", async () => {
    const config = JEFFERSON_COUNTY_AR_ROSTER;
    const result = await runSourceAdapter(
      adapter(
        config,
        new Map([
          [
            config.sourceUrl,
            rosterPhpPage(
              "Jefferson County",
              3,
              [
                {
                  bookingNumber: "900001",
                  name: "TESTER, ALPHA — TEST ONLY",
                  charges: ["SYNTHETIC OFFENSE ALPHA", "SYNTHETIC OFFENSE BETA"],
                  bond: "$1,500.00"
                }
              ],
              ["roster.php?grp=20"]
            )
          ],
          [
            jeffersonPage(20),
            rosterPhpPage(
              "Jefferson County",
              3,
              [{ bookingNumber: "900002", name: "TESTER, BETA — TEST ONLY", charges: ["HOLD"] }],
              ["roster.php?grp=20&grp=40"]
            )
          ],
          [
            jeffersonPage(40),
            rosterPhpPage("Jefferson County", 3, [
              { bookingNumber: "900003", name: "TESTER, GAMMA — TEST ONLY", charges: ["HOLD"] }
            ])
          ]
        ])
      ),
      context(config)
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.recordCount).toBe(3);
    const [alpha] = result.snapshot.bookings;
    expect(alpha?.person.displayName).toBe("TESTER, ALPHA — TEST ONLY");
    expect(alpha?.bookingIdentifier?.value).toBe("900001");
    expect(alpha?.charges.map((charge) => charge.description)).toEqual([
      "SYNTHETIC OFFENSE ALPHA",
      "SYNTHETIC OFFENSE BETA"
    ]);
    expect(alpha?.bondEntries[0]?.amountMinor).toBe(150_000);
  });

  it("reads path-style rosters, including cards without charges or booking dates", async () => {
    const config = CLEBURNE_COUNTY_AR_ROSTER;
    const requested: string[] = [];
    const documents = new Map([
      [
        cleburnePage(1),
        rosterPathPage(
          "Cleburne County",
          3,
          [
            {
              bookingNumber: "00-B-00001",
              name: "ALPHA TESTER",
              profileId: "0123456789abcdef01234567",
              charges: ["SYNTHETIC OFFENSE ALPHA", "SYNTHETIC OFFENSE BETA"],
              bond: "$790.00"
            }
          ],
          ["/inmate-roster/filters/current/booking_time=desc/2"]
        )
      ],
      [
        cleburnePage(2),
        rosterPathPage("Cleburne County", 3, [
          {
            bookingNumber: "00-B-00002",
            name: "BETA TESTER",
            profileId: "0123456789abcdef01234568",
            charges: []
          },
          {
            bookingNumber: "00-B-00003",
            name: "GAMMA TESTER",
            profileId: "0123456789abcdef01234569",
            charges: ["SYNTHETIC OFFENSE GAMMA"],
            withoutBookingDate: true
          }
        ])
      ]
    ]);
    const result = await runSourceAdapter(
      createSheriffRosterSiteAdapter(config, {
        fetch: async (input) => {
          requested.push(input);
          const html = documents.get(input);
          return new Response(html ?? "missing", { status: html ? 200 : 404 });
        },
        facilityId: "00000000-0000-4000-8000-000000000084",
        createId: idFactory()
      }),
      context(config)
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(requested).toEqual([cleburnePage(1), cleburnePage(2)]);
    const [alpha, beta] = result.snapshot.bookings;
    expect(alpha?.person.displayName).toBe("ALPHA TESTER");
    expect(alpha?.charges.map((charge) => charge.description)).toEqual([
      "SYNTHETIC OFFENSE ALPHA",
      "SYNTHETIC OFFENSE BETA"
    ]);
    expect(alpha?.bondEntries[0]?.amountMinor).toBe(79_000);
    expect(beta?.person.displayName).toBe("BETA TESTER");
    expect(beta?.bookingIdentifier?.value).toBe("00-B-00002");
    expect(beta?.charges).toEqual([]);
    const gamma = result.snapshot.bookings[2];
    expect(gamma?.person.displayName).toBe("GAMMA TESTER");
    expect(gamma?.charges.map((charge) => charge.description)).toEqual(["SYNTHETIC OFFENSE GAMMA"]);
    expect(JSON.stringify(result.snapshot)).not.toContain("01-01-2000");
  });

  it("reads cards that word the booking, date, and charge fields differently", async () => {
    // Robertson County, TX labels the same fields "Booking Number", "Booking Time", and "Charge",
    // and adds commissary and VINE ids that must not leak into charges.
    const config = CLEBURNE_COUNTY_AR_ROSTER;
    const html = rosterPathPage("Cleburne County", 1, [
      {
        bookingNumber: "1234",
        name: "TESTER, DELTA",
        profileId: "0123456789abcdef0123456a",
        charges: ["SYNTHETIC OFFENSE DELTA"],
        bond: "$1,500.00"
      }
    ])
      .replace("Booking #: ", "Booking Number: ")
      .replace("Booking Date: ", "Booking Time: ")
      .replace("Charges: ", "Charge: ")
      .replace(
        '<div class="inmate_data_content">01-01-2000 12:00 PM</div></div>',
        `<div class="inmate_data_content">01-01-2000 12:00 PM</div></div>
            <div><div class="inmate_data_bold"><strong>Inmate ID (Commissary): </strong></div>
              <div class="inmate_data_content">999001</div></div>
            <div><div class="inmate_data_bold"><strong>Vine ID: </strong></div>
              <div class="inmate_data_content">999002</div></div>`
      );
    const result = await runSourceAdapter(
      createSheriffRosterSiteAdapter(config, {
        fetch: async (input) =>
          input === cleburnePage(1) ? new Response(html) : new Response("missing", { status: 404 }),
        facilityId: "00000000-0000-4000-8000-000000000084",
        createId: idFactory()
      }),
      context(config)
    );

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const [delta] = result.snapshot.bookings;
    expect(delta?.person.displayName).toBe("TESTER, DELTA");
    expect(delta?.bookingIdentifier?.value).toBe("1234");
    expect(delta?.charges.map((charge) => charge.description)).toEqual(["SYNTHETIC OFFENSE DELTA"]);
    expect(delta?.bondEntries[0]?.amountMinor).toBe(150_000);
    expect(JSON.stringify(result.snapshot)).not.toContain("999001");
    expect(JSON.stringify(result.snapshot)).not.toContain("999002");
  });

  it("reads every charge from the profile page when a card ends with '+ N more charges'", async () => {
    // Robertson County, TX shows the first charge on the card and links the rest to the profile.
    const config = CLEBURNE_COUNTY_AR_ROSTER;
    const profileId = "0123456789abcdef0123456b";
    const roster = rosterPathPage("Cleburne County", 1, [
      {
        bookingNumber: "1235",
        name: "TESTER, EPSILON",
        profileId,
        charges: ["SYNTHETIC OFFENSE ONE", "+ 2 more charges"]
      }
    ]);
    const profile = (charges: readonly string[], bookingNumber = "1235") =>
      `<!doctype html><html><head><title>TESTER, EPSILON - Roster | Cleburne County Sheriff's Office</title></head><body>
        <div><strong>Booking Number:</strong></div><div>${bookingNumber}</div>
        <table><tr><th>Charge</th><th>Bond</th></tr>
        ${charges.map((charge) => `<tr><td>${charge}</td><td>$0.00</td></tr>`).join("")}</table>
        ${charges
          .map(
            (charge) =>
              `<div><strong>Charge:</strong></div><div>${charge}</div><div><strong>Bond:</strong></div><div>$0.00</div>`
          )
          .join("")}
      </body></html>`;
    const run = (profileHtml: string) =>
      runSourceAdapter(
        createSheriffRosterSiteAdapter(config, {
          fetch: async (input) =>
            input === cleburnePage(1)
              ? new Response(roster)
              : input === `https://www.cleburnearso.gov/inmate-roster/${profileId}`
                ? new Response(profileHtml)
                : new Response("missing", { status: 404 }),
          facilityId: "00000000-0000-4000-8000-000000000084",
          createId: idFactory()
        }),
        context(config)
      );

    const result = await run(
      profile(["SYNTHETIC OFFENSE ONE", "SYNTHETIC OFFENSE TWO", "SYNTHETIC OFFENSE THREE"])
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.bookings[0]?.charges.map((charge) => charge.description)).toEqual([
      "SYNTHETIC OFFENSE ONE",
      "SYNTHETIC OFFENSE TWO",
      "SYNTHETIC OFFENSE THREE"
    ]);

    // A profile that disagrees with the card (count, first charge, or person) is never published.
    for (const mismatch of [
      profile(["SYNTHETIC OFFENSE ONE", "SYNTHETIC OFFENSE TWO"]),
      profile(["SYNTHETIC OFFENSE OTHER", "SYNTHETIC OFFENSE TWO", "SYNTHETIC OFFENSE THREE"]),
      profile(["SYNTHETIC OFFENSE ONE", "SYNTHETIC OFFENSE TWO", "SYNTHETIC OFFENSE THREE"], "9999")
    ]) {
      const failed = await run(mismatch);
      expect(failed.ok).toBe(false);
      if (failed.ok) continue;
      expect(failed.failure.diagnosticCode).toMatch(
        /^CLEBURNE_COUNTY_AR_PROFILE_(CHARGES|IDENTITY)_MISMATCH$/
      );
    }
  });

  it("reads charges from profiles when a site's cards no longer list them", async () => {
    const config = { ...CLEBURNE_COUNTY_AR_ROSTER, chargesFromProfile: true } as const;
    const profileId = "0123456789abcdef0123456c";
    const roster = rosterPathPage("Cleburne County", 1, [
      { bookingNumber: "1236", name: "TESTER, ZETA", profileId, charges: [] }
    ]);
    const profile = `<!doctype html><html><head><title>TESTER, ZETA - Roster | Cleburne County Sheriff's Office</title></head><body>
      <div><strong>Booking Number:</strong></div><div>1236</div>
      <h2>Charges:</h2>
      <table><thead><tr><th>Jurisdiction:</th><th>Statute:</th><th>Charge:</th></tr></thead></table>
      <div><strong>Charge:</strong></div><div>SYNTHETIC OFFENSE ONE</div>
      <div><strong>Charge:</strong></div><div>SYNTHETIC OFFENSE TWO</div>
    </body></html>`;
    const result = await runSourceAdapter(
      createSheriffRosterSiteAdapter(config, {
        fetch: async (input) =>
          input === cleburnePage(1)
            ? new Response(roster)
            : input === `https://www.cleburnearso.gov/inmate-roster/${profileId}`
              ? new Response(profile)
              : new Response("missing", { status: 404 }),
        facilityId: "00000000-0000-4000-8000-000000000084",
        createId: idFactory()
      }),
      context(config)
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.bookings[0]?.charges.map((charge) => charge.description)).toEqual([
      "SYNTHETIC OFFENSE ONE",
      "SYNTHETIC OFFENSE TWO"
    ]);
  });

  it("drops the bond amount and type that some sites append to each charge", async () => {
    const config = { ...JEFFERSON_COUNTY_AR_ROSTER, chargeLinesEndWithBond: true } as const;
    const page = (charges: readonly string[]) =>
      adapter(
        config,
        new Map([
          [
            config.sourceUrl,
            rosterPhpPage("Jefferson County", 1, [
              { bookingNumber: "900001", name: "TESTER, ALPHA — TEST ONLY", charges }
            ])
          ]
        ])
      );
    const result = await runSourceAdapter(
      page(["DWI - ALCOHOL - 1500.00 - Cash Only", "STEALING - $750 OR MORE - 0.00 - None Set"]),
      context(config)
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.bookings[0]?.charges.map((charge) => charge.description)).toEqual([
      "DWI - ALCOHOL",
      "STEALING - $750 OR MORE"
    ]);
    const hold = await runSourceAdapter(
      page(["- 0.00 - 24 hour hold", "DWI - ALCOHOL - 1500.00 - Cash Only"]),
      context(config)
    );
    expect(hold.ok).toBe(true);
    if (!hold.ok) return;
    expect(hold.snapshot.bookings[0]?.charges.map((charge) => charge.description)).toEqual([
      "DWI - ALCOHOL"
    ]);
    const changed = await runSourceAdapter(page(["DWI - ALCOHOL"]), context(config));
    expect(changed.ok).toBe(false);
    if (changed.ok) return;
    expect(changed.failure.diagnosticCode).toBe("JEFFERSON_COUNTY_AR_CHARGE_BOND_FORMAT_CHANGED");
  });

  it("splits a case's charges joined by semicolons, when the site is set up for it", async () => {
    const page = rosterPhpPage("Jefferson County", 1, [
      {
        bookingNumber: "900001",
        name: "TESTER, ALPHA — TEST ONLY",
        charges: [
          "569.120-001 - SYNTHETIC DAMAGE - 2ND DEGREE; 565.056-004 - SYNTHETIC ASSAULT (1), (5); 217.720 - SYNTHETIC VIOLATION",
          "SYNTHETIC HOLD; NOT A CODE"
        ]
      }
    ]);
    const read = async (config: SheriffRosterSiteConfig) => {
      const result = await runSourceAdapter(
        adapter(config, new Map([[config.sourceUrl, page]])),
        context(config)
      );
      expect(result.ok).toBe(true);
      if (!result.ok) return [];
      return result.snapshot.bookings[0]?.charges.map((charge) => charge.description) ?? [];
    };
    expect(await read({ ...JEFFERSON_COUNTY_AR_ROSTER, chargesJoinedBySemicolon: true })).toEqual([
      "569.120-001 - SYNTHETIC DAMAGE - 2ND DEGREE",
      "565.056-004 - SYNTHETIC ASSAULT (1), (5)",
      "217.720 - SYNTHETIC VIOLATION",
      "SYNTHETIC HOLD; NOT A CODE"
    ]);
  });

  it("joins a charge the site wraps with a plain line break, when the site is set up for it", async () => {
    const page = rosterPhpPage("Jefferson County", 1, [
      {
        bookingNumber: "900001",
        name: "TESTER, ALPHA — TEST ONLY",
        charges: [
          "579.015-001 - POSSESSION EXCEPT 35 GRAMS OR\nLESS OF SYNTHETIC TEST ONLY",
          "HOLD"
        ]
      }
    ]);
    const read = async (config: SheriffRosterSiteConfig) => {
      const result = await runSourceAdapter(
        adapter(config, new Map([[config.sourceUrl, page]])),
        context(config)
      );
      expect(result.ok).toBe(true);
      if (!result.ok) return [];
      return result.snapshot.bookings[0]?.charges.map((charge) => charge.description) ?? [];
    };
    expect(await read({ ...JEFFERSON_COUNTY_AR_ROSTER, textLineBreaksAreSpaces: true })).toEqual([
      "579.015-001 - POSSESSION EXCEPT 35 GRAMS OR LESS OF SYNTHETIC TEST ONLY",
      "HOLD"
    ]);
    expect(await read(JEFFERSON_COUNTY_AR_ROSTER)).toEqual([
      "579.015-001 - POSSESSION EXCEPT 35 GRAMS OR",
      "LESS OF SYNTHETIC TEST ONLY",
      "HOLD"
    ]);
  });

  it("fails when nobody on a roster of real size has a charge", async () => {
    const config = JEFFERSON_COUNTY_AR_ROSTER;
    const records = Array.from({ length: 10 }, (_, index) => ({
      bookingNumber: `90000${index}`,
      name: `TESTER, NUMBER ${index} — TEST ONLY`,
      charges: []
    }));
    const result = await runSourceAdapter(
      adapter(
        config,
        new Map([[config.sourceUrl, rosterPhpPage("Jefferson County", 10, records)]])
      ),
      context(config)
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.failure.diagnosticCode).toBe("JEFFERSON_COUNTY_AR_CHARGES_MISSING");
  });

  it("does not publish a cut-short charge list from a roster.php site", async () => {
    const config = JEFFERSON_COUNTY_AR_ROSTER;
    const result = await runSourceAdapter(
      adapter(
        config,
        new Map([
          [
            config.sourceUrl,
            rosterPhpPage("Jefferson County", 1, [
              {
                bookingNumber: "900001",
                name: "TESTER, ALPHA — TEST ONLY",
                charges: ["HOLD", "+ 1 more charge"]
              }
            ])
          ]
        ])
      ),
      context(config)
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.failure.diagnosticCode).toBe("JEFFERSON_COUNTY_AR_CHARGES_TRUNCATED");
  });

  it("starts the crawl again when the roster changes between pages", async () => {
    const config = JEFFERSON_COUNTY_AR_ROSTER;
    let firstPageRequests = 0;
    const alpha = { bookingNumber: "900001", name: "TESTER, ALPHA — TEST ONLY", charges: ["HOLD"] };
    const beta = { bookingNumber: "900002", name: "TESTER, BETA — TEST ONLY", charges: ["HOLD"] };
    const result = await runSourceAdapter(
      createSheriffRosterSiteAdapter(config, {
        fetch: async (input) => {
          if (input === config.sourceUrl) {
            firstPageRequests += 1;
            return new Response(
              rosterPhpPage("Jefferson County", 2, [alpha], ["roster.php?grp=20"])
            );
          }
          // On the first crawl a new booking lands while page 2 is being read.
          const count = firstPageRequests === 1 ? 3 : 2;
          return new Response(rosterPhpPage("Jefferson County", count, [beta]));
        },
        facilityId: "00000000-0000-4000-8000-000000000084",
        createId: idFactory()
      }),
      context(config)
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(firstPageRequests).toBe(2);
    expect(result.snapshot.recordCount).toBe(2);
  });

  it("reads the one roster.php page a pager leaves out after its last link", async () => {
    const config = JEFFERSON_COUNTY_AR_ROSTER;
    const one = { bookingNumber: "900001", name: "TESTER, ALPHA — TEST ONLY", charges: ["HOLD"] };
    const two = { bookingNumber: "900002", name: "TESTER, BETA — TEST ONLY", charges: ["HOLD"] };
    const three = { bookingNumber: "900003", name: "TESTER, GAMMA — TEST ONLY", charges: ["HOLD"] };
    const pages = new Map([
      [
        config.sourceUrl,
        rosterPhpPage("Jefferson County", 3, [one], ["roster.php?grp=10", "roster.php?grp=20"])
      ],
      [
        jeffersonPage(10),
        rosterPhpPage("Jefferson County", 3, [one], ["roster.php?grp=10", "roster.php?grp=20"])
      ],
      [
        jeffersonPage(20),
        rosterPhpPage("Jefferson County", 3, [two], ["roster.php?grp=10", "roster.php?grp=20"])
      ],
      [
        jeffersonPage(30),
        rosterPhpPage("Jefferson County", 3, [three], ["roster.php?grp=10", "roster.php?grp=20"])
      ]
    ]);
    const result = await runSourceAdapter(adapter(config, pages), context(config));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.recordCount).toBe(3);

    // Only one page past the last link is read; a crawl still short after it fails.
    pages.set(
      jeffersonPage(30),
      rosterPhpPage("Jefferson County", 3, [], ["roster.php?grp=10", "roster.php?grp=20"])
    );
    pages.set(jeffersonPage(40), rosterPhpPage("Jefferson County", 3, [three]));
    const short = await runSourceAdapter(adapter(config, pages), context(config));
    expect(short.ok).toBe(false);
  });

  it("fails closed when the crawl collects fewer records than the roster heading", async () => {
    const config = JEFFERSON_COUNTY_AR_ROSTER;
    const result = await runSourceAdapter(
      adapter(
        config,
        new Map([
          [
            config.sourceUrl,
            rosterPhpPage("Jefferson County", 21, [
              { bookingNumber: "900001", name: "TESTER, ALPHA — TEST ONLY", charges: ["HOLD"] }
            ])
          ]
        ])
      ),
      context(config)
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.failure.diagnosticCode).toBe("JEFFERSON_COUNTY_AR_RECORD_COUNT_MISMATCH");
  });

  it("accepts an explicit zero heading as a valid empty roster", async () => {
    const config = CLEBURNE_COUNTY_AR_ROSTER;
    const result = await runSourceAdapter(
      adapter(config, new Map([[cleburnePage(1), rosterPathPage("Cleburne County", 0, [])]])),
      context(config)
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.emptyResult.kind).toBe("valid_empty");
  });

  it("rejects a page that is not the named county's roster", async () => {
    const config = JEFFERSON_COUNTY_AR_ROSTER;
    const result = await runSourceAdapter(
      adapter(
        config,
        new Map([
          [
            config.sourceUrl,
            rosterPhpPage("Lincoln County", 1, [
              { bookingNumber: "900001", name: "TESTER, ALPHA — TEST ONLY", charges: ["HOLD"] }
            ])
          ]
        ])
      ),
      context(config)
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.failure.diagnosticCode).toBe("JEFFERSON_COUNTY_AR_SOURCE_IDENTITY_MISMATCH");
  });

  it("refuses a source URL other than the approved roster", async () => {
    const config = CLEBURNE_COUNTY_AR_ROSTER;
    const result = await runSourceAdapter(
      adapter(config, new Map()),
      context(
        config,
        "https://www.cleburnearso.gov/inmate-roster/filters/released/release_time=desc/1"
      )
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.failure.diagnosticCode).toBe("CLEBURNE_COUNTY_AR_SOURCE_URL_MISMATCH");
  });
});
