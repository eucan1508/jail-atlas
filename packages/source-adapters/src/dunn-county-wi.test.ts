import { describe, expect, it } from "vitest";

import type { AdapterContext } from "./contracts.js";
import {
  DUNN_COUNTY_WI_ADAPTER_KEY,
  DUNN_COUNTY_WI_CURRENT_SOURCE_URL,
  createDunnCountyWiSourceAdapter,
  findDunnListPath,
  parseDunnPages
} from "./dunn-county-wi.js";
import type { PdfTextItem, PdfTextPage } from "./pdf-text.js";
import { runSourceAdapter } from "./runner.js";

type SyntheticPerson = Readonly<{
  name: string;
  /** What fits under the photo; the whole name unless it is long. */
  photoName?: string;
  holds: readonly string[];
  releaseDate?: string;
}>;

const UPLOADS = "/vertical/sites/%7B97C2FC1A-69D7-4F5C-BA23-79B5C833BED5%7D/uploads/";

function context(requestedAt = "2000-01-01T18:00:00.000Z"): AdapterContext {
  return {
    runId: "00000000-0000-4000-8000-000000000701",
    source: {
      id: "00000000-0000-4000-8000-000000000702",
      officialInstitutionId: "00000000-0000-4000-8000-000000000703",
      sourceUrl: DUNN_COUNTY_WI_CURRENT_SOURCE_URL,
      sourceType: "official_county",
      officialInstitutionUrl: "https://dunncountywi.gov/",
      relationshipEvidenceUrl: "https://dunncountywi.gov/jail",
      evidenceDescription: "Synthetic Dunn County adapter test evidence.",
      verifiedAt: "2000-01-01T12:00:00.000Z",
      lastCheckedAt: null,
      lastSuccessAt: null,
      lastError: null,
      parserVersion: "1.0.0",
      sourceStatus: "verification_pending",
      custodyDataScope: ["current_custody"],
      retentionScope: { kind: "current_only", description: "Synthetic current-only scope." },
      adapterKey: DUNN_COUNTY_WI_ADAPTER_KEY,
      publicationApproved: false
    },
    requestedAt,
    traceId: "synthetic-dunn-adapter-test",
    signal: new AbortController().signal,
    logger: { debug() {}, info() {}, warn() {}, error() {} }
  };
}

function header(y: number): PdfTextItem[] {
  return [
    { text: "Booking Date", x: 163, y },
    { text: "Current Hold Reasons", x: 247, y },
    { text: "Holding Type", x: 439, y },
    { text: "Release Date", x: 583, y },
    { text: "Next Scheduled Check Out Type", x: 611, y },
    { text: "Last, First Name", x: 649, y },
    { text: "Is Currently Intake", x: 649, y },
    { text: "Age When Arrested", x: 661, y }
  ];
}

/** Prints one person's block top-down from y, the way the county's list lays it out. */
function block(person: SyntheticPerson, top: number): PdfTextItem[] {
  const items: PdfTextItem[] = [
    { text: person.name, x: 649, y: top },
    { text: "No", x: 649, y: top },
    { text: person.name, x: 649, y: top },
    { text: "30", x: 731, y: top },
    { text: "01/01/00", x: 163, y: top - 6 },
    { text: "Felony Arrest", x: 439, y: top - 6 }
  ];
  if (person.releaseDate) items.push({ text: person.releaseDate, x: 583, y: top - 6 });
  person.holds.forEach((text, index) => items.push({ text, x: 247, y: top - 6 - index * 9.6 }));
  items.push({ text: person.photoName ?? person.name, x: 49, y: top - 72 });
  items.push({ text: "02/02/70", x: 67, y: top - 84 });
  return items;
}

function pagesFor(
  people: readonly SyntheticPerson[],
  options: { total?: number; printed?: string } = {}
): PdfTextPage[] {
  const pages: PdfTextItem[][] = [];
  for (let start = 0; start < people.length; start += 3) {
    const first = start === 0;
    const page: PdfTextItem[] = first
      ? [
          { text: "Dunn County Current Inmate List- With Mugshot", x: 49, y: 585 },
          { text: options.printed ?? "Printed on January 2, 2000", x: 611, y: 585 }
        ]
      : [];
    page.push(...header(558));
    people.slice(start, start + 3).forEach((person, row) => {
      page.push(...block(person, 520 - row * 150));
    });
    pages.push(page);
  }
  pages.at(-1)!.push({ text: `Total Records: ${options.total ?? people.length}`, x: 49, y: 60 });
  pages.forEach((page, index) =>
    page.push({ text: `Page ${index + 1} of ${pages.length}`, x: 686, y: 39 })
  );
  return pages;
}

function crowd(count: number): SyntheticPerson[] {
  return Array.from({ length: count }, (_, index) => ({
    name: `Sample${String.fromCharCode(65 + (index % 26))}${index}, Person`,
    holds: ["Charge: 940.19(1) - Battery"]
  }));
}

const LISTING = `<h1>Current Inmate Listing</h1><div class="attachment"><a class="link" href="&#xA;                  ${UPLOADS}1-1-00.pdf">1-1-00 inmate roaster</a></div>`;

describe("Dunn County current inmate list", () => {
  it("finds the day's list on the county's page", () => {
    expect(findDunnListPath(LISTING)).toBe(`${UPLOADS}1-1-00.pdf`);
    expect(() => findDunnListPath("<a href='/other.pdf'>Minutes</a>")).toThrow("LIST_LINK_MISSING");
    expect(() =>
      findDunnListPath(`${LISTING}<a href="${UPLOADS}1-2-00.pdf">1-2-00 inmate roster</a>`)
    ).toThrow("LIST_LINK_AMBIGUOUS");
  });

  it("reads names and every hold reason, joining wrapped lines", () => {
    const people: SyntheticPerson[] = [
      {
        name: "Example, Alex Lee",
        holds: [
          "Charge: 961.41(3g)(e) - Possession of a Sample",
          "Substance Second Line",
          "Warrant: Sample County - Failure to Appear",
          "Sentenced: Serving 30 Days - Sample Offense",
          "DOC Hold for Probation Parole"
        ]
      },
      ...crowd(24)
    ];
    const roster = parseDunnPages(pagesFor(people));
    expect(roster.printedOn).toBe("2000-01-02");
    expect(roster.records).toHaveLength(25);
    expect(roster.records[0]).toEqual({
      recordKey: "Example, Alex Lee|01/01/00",
      displayName: "Example, Alex Lee",
      charges: [
        {
          label: "Charge",
          statuteCode: "961.41(3g)(e)",
          description: "Possession of a Sample Substance Second Line"
        },
        { label: "Warrant", statuteCode: null, description: "Sample County - Failure to Appear" },
        {
          label: "Sentenced",
          statuteCode: null,
          description: "Serving 30 Days - Sample Offense"
        },
        { label: "Hold", statuteCode: null, description: "DOC Hold for Probation Parole" }
      ]
    });
  });

  it("keeps the surname when a long name is cut off, and drops people already released", () => {
    const people: SyntheticPerson[] = [
      {
        name: "Longsurname-Example,",
        photoName: "Longsurname-Example,",
        holds: ["Charge: 940.19(1) - Battery"]
      },
      { name: "Gone, Person", holds: ["Charge: 940.19(1) - Battery"], releaseDate: "01/01/00" },
      { name: "Staying, Person", holds: ["Charge: 940.19(1) - Battery"], releaseDate: "02/01/00" },
      ...crowd(24)
    ];
    const names = parseDunnPages(pagesFor(people)).records.map((record) => record.displayName);
    expect(names).toContain("Longsurname-Example");
    expect(names).toContain("Staying, Person");
    expect(names).not.toContain("Gone, Person");
    expect(names).toHaveLength(26);
  });

  it("refuses a list that does not match its total, is cut short, or changed shape", () => {
    expect(() => parseDunnPages(pagesFor(crowd(25), { total: 26 }))).toThrow("TOTAL_MISMATCH");
    const noTotal = pagesFor(crowd(25)).map((page) =>
      page.filter((item) => !item.text.startsWith("Total Records"))
    );
    expect(() => parseDunnPages(noTotal)).toThrow("LIST_TRUNCATED");
    const renamed = pagesFor(crowd(25)).map((page) =>
      page.map((item) => (item.text === "Holding Type" ? { ...item, text: "Bond Amount" } : item))
    );
    expect(() => parseDunnPages(renamed)).toThrow("COLUMNS_CHANGED");
    const stray = pagesFor(crowd(25));
    stray[0]!.push({ text: "Unexpected", x: 320, y: 400 });
    expect(() => parseDunnPages(stray)).toThrow("LAYOUT_CHANGED");
    expect(() =>
      parseDunnPages(
        pagesFor([{ name: "Example, Alex", holds: ["Detainer: Something New"] }, ...crowd(24)])
      )
    ).toThrow("HOLD_HEADING_UNKNOWN");
    expect(() => parseDunnPages(pagesFor(crowd(10)))).toThrow();
  });

  it("refuses a list where many people have no hold reason or many names are cut off", () => {
    const blank = crowd(25).map((person, index) => (index < 6 ? { ...person, holds: [] } : person));
    expect(() => parseDunnPages(pagesFor(blank))).toThrow();
    const cut = crowd(25).map((person, index) =>
      index < 4
        ? { ...person, name: `Cutoff${"abcd"[index]},`, photoName: `Cutoff${"abcd"[index]},` }
        : person
    );
    expect(() => parseDunnPages(pagesFor(cut))).toThrow("NAMES_CUT_OFF");
  });

  function adapterFor(pages: PdfTextPage[], listing = LISTING) {
    const requests: string[] = [];
    const waits: number[] = [];
    let clock = 0;
    const adapter = createDunnCountyWiSourceAdapter({
      fetch: (input) => {
        requests.push(input);
        return Promise.resolve(
          input.endsWith(".pdf")
            ? new Response(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]), { status: 200 })
            : new Response(listing, { status: 200 })
        );
      },
      facilityId: "00000000-0000-4000-8000-000000000704",
      createId: (() => {
        let next = 0;
        return () => `00000000-0000-4000-8000-${String(++next).padStart(12, "0")}`;
      })(),
      extractPdfPages: () => Promise.resolve(pages),
      wait: (ms) => {
        waits.push(ms);
        clock += ms;
        return Promise.resolve();
      },
      nowMs: () => clock
    });
    return { adapter, requests, waits };
  }

  it("reads the page, waits ten seconds, then reads the one list it links", async () => {
    const { adapter, requests, waits } = adapterFor(pagesFor(crowd(25)));
    const result = await runSourceAdapter(adapter, context());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.snapshot.recordCount).toBe(25);
    expect(result.snapshot.bookings[0]!.charges[0]).toMatchObject({
      description: "Battery",
      sourceLabel: "Charge",
      statuteCode: "940.19(1)"
    });
    expect(requests).toEqual([
      DUNN_COUNTY_WI_CURRENT_SOURCE_URL,
      `https://dunncountywi.gov${UPLOADS}1-1-00.pdf`
    ]);
    expect(waits).toEqual([10_000]);
  });

  it("refuses a list printed days ago", async () => {
    const { adapter } = adapterFor(pagesFor(crowd(25)));
    const result = await adapter.fetch(context("2000-01-09T18:00:00.000Z"));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.failure.diagnosticCode).toBe("DUNN_COUNTY_WI_SOURCE_LIST_STALE");
  });
});
