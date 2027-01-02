import { describe, expect, it } from "vitest";
import { coverageStateSlugs } from "../../next.config";
import {
  commonChargeTerms,
  explainCharge,
  offenseLevels,
  stateChargeTerms
} from "@/lib/charge-decoder";
import { chargeGuides } from "@/lib/charge-guides";
import type { CoverageState } from "@/lib/coverage-catalog";
import { findBannedPhrases, isOfficialHost, repeatedSentences } from "@/lib/editorial-rules";

const guides = Object.values(chargeGuides);
const names = guides.map((guide) => guide.name);
const states = Object.keys(chargeGuides) as CoverageState[];

describe("charge guides", () => {
  it("covers every state that has a coverage page", () => {
    expect([...states].sort()).toEqual([...coverageStateSlugs].sort());
  });

  it("gives every state its own substance: levels, a citation guide, and an official code link", () => {
    for (const guide of guides) {
      expect(offenseLevels[guide.state]?.levels.length, guide.name).toBeGreaterThanOrEqual(2);
      expect(guide.citation.length, guide.name).toBeGreaterThanOrEqual(1);
      expect(guide.citation.join(" "), guide.name).toContain(guide.name);
      expect(isOfficialHost(guide.statuteSource.href), guide.statuteSource.href).toBe(true);
    }
  });

  it("writes a distinct description of a usable length for each state", () => {
    const descriptions = guides.map((guide) => guide.description);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const guide of guides) {
      expect(guide.description.length, guide.name).toBeGreaterThanOrEqual(110);
      expect(guide.description.length, guide.name).toBeLessThanOrEqual(160);
    }
  });

  it("does not reuse a sentence across states with the name swapped", () => {
    const prose = repeatedSentences(
      guides.map((guide) => ({
        key: guide.state,
        text: [guide.intro, offenseLevels[guide.state]?.note ?? ""].join(" ")
      })),
      names
    );
    expect(prose).toEqual([]);
    // Citation guides walk through a statute number, so the numbers are the content.
    const citations = repeatedSentences(
      guides.map((guide) => ({ key: guide.state, text: guide.citation.join(" ") })),
      names,
      { keepNumbers: true }
    );
    expect(citations).toEqual([]);
  });

  it("avoids stock phrases", () => {
    for (const guide of guides) {
      expect(findBannedPhrases([guide.intro, ...guide.citation].join(" ")), guide.name).toEqual([]);
    }
  });

  it("never credits one state's law to another state", () => {
    for (const state of states) {
      const others = guides.filter((guide) => guide.state !== state).map((guide) => guide.name);
      const text = [
        ...stateChargeTerms(state).map((term) => term.meaning),
        ...(offenseLevels[state]?.levels.map((level) => level.meaning) ?? []),
        offenseLevels[state]?.source ?? ""
      ].join(" ");
      for (const other of others) {
        // "Kansas" is inside "Arkansas", and Texas terms name no other state; match whole words.
        expect(
          new RegExp(`(?<![A-Za-z])${other}(?![A-Za-z])`).test(text),
          `${state}: ${other}`
        ).toBe(false);
      }
    }
    const common = commonChargeTerms()
      .map((term) => term.meaning)
      .join(" ");
    for (const name of names) {
      expect(new RegExp(`(?<![A-Za-z])${name}(?![A-Za-z])`).test(common), name).toBe(false);
    }
  });

  it("explains OWI in each state's own terms", () => {
    const meaning = (state: CoverageState) =>
      explainCharge(state, "OWI 1ST OFFENSE", null).find((note) => note.term === "OWI")?.meaning;
    expect(meaning("iowa")).toContain("Iowa");
    expect(meaning("wisconsin")).toContain("Wis. Stat. 346.63");
    expect(meaning("indiana")).toContain("IC 9-30-5");
    for (const state of states.filter((s) => !["iowa", "wisconsin", "indiana"].includes(s))) {
      expect(meaning(state), state).not.toContain("Iowa");
    }
  });

  it("keeps Oklahoma's DUI and DWI apart", () => {
    const note = (text: string, term: string) =>
      explainCharge("oklahoma", text, null).find((entry) => entry.term === term)?.meaning;
    expect(note("DWI", "DWI")).toContain("lesser");
    expect(note("DUI - ALCOHOL", "DUI")).toContain("11-902");
  });
});
