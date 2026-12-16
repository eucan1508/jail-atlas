import { describe, expect, it } from "vitest";
import { findCountyCoverage } from "../../src/lib/coverage-catalog";
import { findCountyGuide } from "../../src/lib/county-guides";
import { findJailGuide, jailGuideKeys, jailGuidePath } from "../../src/lib/jail-guides";

describe("long-form jail guides", () => {
  it("belong to published counties that already have a verified profile", () => {
    expect(jailGuideKeys.length).toBeGreaterThan(0);
    for (const key of jailGuideKeys) {
      const [state, county] = key.split("/") as [string, string];
      expect(findCountyCoverage(state, county), key).toBeDefined();
      const profile = findCountyGuide(state, county);
      const guide = findJailGuide(state, county);
      expect(guide?.facilityName, key).toBe(profile?.facilityName);
      expect(jailGuidePath(state, county)).toBe(`/${state}/${county}/jail-guide/`);
    }
  });

  it("cites an official page for every section and says what is not published", () => {
    for (const key of jailGuideKeys) {
      const [state, county] = key.split("/") as [string, string];
      const guide = findJailGuide(state, county)!;
      expect(guide.reviewedIso, key).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(guide.sections.length, key).toBeGreaterThanOrEqual(6);
      expect(new Set(guide.sections.map((section) => section.id)).size, key).toBe(
        guide.sections.length
      );
      expect(guide.notPublished.length, key).toBeGreaterThan(0);
      for (const section of guide.sections) {
        expect(section.paragraphs.length, `${key}#${section.id}`).toBeGreaterThan(0);
        expect(section.sources.length, `${key}#${section.id}`).toBeGreaterThan(0);
        for (const source of section.sources) {
          expect(source.url, `${key}#${section.id}`).toMatch(/^https:\/\//);
        }
      }
    }
  });

  it("keeps web addresses out of reader-facing text", () => {
    for (const key of jailGuideKeys) {
      const [state, county] = key.split("/") as [string, string];
      const guide = findJailGuide(state, county)!;
      const text = [
        guide.title,
        guide.description,
        ...guide.intro,
        ...guide.sections.flatMap((section) => [
          section.heading,
          ...section.paragraphs,
          ...(section.list ?? [])
        ]),
        ...guide.notPublished
      ]
        .join("\n")
        // Email addresses are contact details, not links.
        .replace(/\S+@\S+/g, "")
        // The mail-scanning company's postal recipient line must be copied exactly.
        .replace(/\bJail ?ATM\.com [-–] /gi, "");
      expect(text, key).not.toMatch(/https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|gov)\b/i);
    }
  });
});
