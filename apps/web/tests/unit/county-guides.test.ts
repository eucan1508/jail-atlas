import { describe, expect, it } from "vitest";
import baseline from "./content-baseline.json";
import { countyCoverageCatalog } from "@/lib/coverage-catalog";
import { countyGuideKeys, findCountyGuide, type CountyGuideProfile } from "@/lib/county-guides";
import { countySearchTitle } from "@/lib/county-search-snippet";
import { findBannedPhrases, repeatedSentences } from "@/lib/editorial-rules";

const catalog = countyCoverageCatalog.map((entry) => {
  const key = `${entry.state}/${entry.slug}`;
  return { entry, key, profile: findCountyGuide(entry.state, entry.slug) };
});
/** Catalog entries kept for reference that have no public page and so no guide. */
const unpublishedKeys = ["iowa/linn-county"];
const entries = catalog.filter(({ key }) => !unpublishedKeys.includes(key));

function proseOf(profile: CountyGuideProfile): string {
  return [
    profile.overview,
    ...profile.sections.map((section) => section.body),
    ...profile.faq.flatMap((item) => [item.question, item.answer])
  ].join("\n");
}

/**
 * County guides are checked for what a reader needs, not for a fixed shape: a facility with more
 * official information gets more sections, and one with less is not padded to match.
 */
describe("verified county guides", () => {
  it("has a guide for every county in the catalog and no guide without a county", () => {
    expect([...countyGuideKeys].sort()).toEqual(entries.map(({ key }) => key).sort());
    for (const { key, profile } of catalog) {
      if (unpublishedKeys.includes(key)) expect(profile, key).toBeUndefined();
    }
  });

  it("names the facility, who runs it, and how to reach it", () => {
    for (const { key, profile } of entries) {
      expect(profile, key).toBeDefined();
      if (!profile) continue;
      expect(profile.facilityName.length, key).toBeGreaterThan(5);
      expect(profile.operatedBy.length, key).toBeGreaterThan(5);
      expect(profile.address, key).toMatch(/, [A-Z]{2}\b/);
      expect(profile.phone, key).toMatch(/\d{3}-\d{3}-\d{4}/);
      expect(profile.overview.length, key).toBeGreaterThanOrEqual(120);
      expect(profile.contactSourceUrl, key).toMatch(/^https:\/\//);
      expect(profile.contactSourceLabel.length, key).toBeGreaterThan(5);
    }
  });

  it("dates each review with a real day that is not in the future", () => {
    for (const { key, profile } of entries) {
      const reviewed = Date.parse(`${profile?.reviewedAt} UTC`);
      expect(Number.isNaN(reviewed), `${key}: ${profile?.reviewedAt}`).toBe(false);
      expect(reviewed, key).toBeLessThanOrEqual(Date.now());
    }
  });

  it("backs every section with an official source and enough text to be useful", () => {
    for (const { key, profile } of entries) {
      const sections = profile?.sections ?? [];
      expect(sections.length, key).toBeGreaterThanOrEqual(3);
      expect(new Set(sections.map((section) => section.title)).size, key).toBe(sections.length);
      for (const section of sections) {
        const label = `${key}/${section.title}`;
        expect(section.title.length, label).toBeGreaterThan(3);
        expect(section.body.length, label).toBeGreaterThanOrEqual(60);
        expect(section.sourceLabel.length, label).toBeGreaterThan(5);
        expect(section.sourceUrl, label).toMatch(/^https:\/\//);
      }
    }
  });

  it("asks at least two distinct local questions", () => {
    for (const { key, profile } of entries) {
      const faq = profile?.faq ?? [];
      expect(faq.length, key).toBeGreaterThanOrEqual(2);
      expect(new Set(faq.map((item) => item.question)).size, key).toBe(faq.length);
      for (const item of faq) {
        expect(item.question, key).toMatch(/\?$/);
        expect(item.answer.length, `${key}: ${item.question}`).toBeGreaterThan(10);
      }
    }
  });

  it("keeps web addresses out of reader-facing guide text", () => {
    for (const { key, profile } of entries) {
      if (profile) expect(proseOf(profile), key).not.toMatch(/https?:\/\/|www\./i);
    }
  });

  it("avoids stock phrases", () => {
    for (const { key, profile } of entries) {
      if (profile) expect(findBannedPhrases(proseOf(profile)), key).toEqual([]);
    }
  });

  it("gives every county page a distinct search title", () => {
    const titles = entries.map(({ entry }) => countySearchTitle(entry));
    expect(new Set(titles).size).toBe(titles.length);
    for (const title of titles) expect(title.length, title).toBeLessThanOrEqual(60);
  });

  // The two checks below are ratchets. They count weaknesses that already exist and fail when a
  // change adds more. Lower the numbers in content-baseline.json whenever guides are improved.
  it("does not add sentences copied between counties", () => {
    const names = entries.flatMap(({ entry, profile }) =>
      [
        profile?.facilityName,
        profile?.operatedBy,
        entry.county,
        entry.county.replace(/ (County|Parish)$/, ""),
        entry.seatCity,
        entry.stateName
      ].filter((name): name is string => Boolean(name))
    );
    // Questions are left out: families ask the same things in every county.
    const repeated = repeatedSentences(
      entries.flatMap(({ key, profile }) =>
        profile
          ? [
              {
                key,
                text: [
                  profile.overview,
                  ...profile.sections.map((section) => section.body),
                  ...profile.faq.map((item) => item.answer)
                ].join("\n")
              }
            ]
          : []
      ),
      [...new Set(names)]
    );
    expect(
      repeated.length,
      "sentences shared between counties; see tests/unit/content-baseline.json"
    ).toBeLessThanOrEqual(baseline.countyGuideRepeatedSentences);
  });

  it("does not add one-line FAQ answers", () => {
    const thin = entries.flatMap(({ profile }) =>
      (profile?.faq ?? []).filter((item) => item.answer.length < 60)
    );
    expect(thin.length).toBeLessThanOrEqual(baseline.countyGuideThinFaqAnswers);
  });
});
