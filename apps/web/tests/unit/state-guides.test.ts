import { describe, expect, it } from "vitest";
import { coverageStateSlugs } from "../../next.config";
import { findBannedPhrases, isOfficialHost, repeatedSentences } from "@/lib/editorial-rules";
import { stateGuides, type StateGuide } from "@/lib/state-guides";

const guides = Object.values(stateGuides);
const names = guides.map((guide) => guide.name);

function proseOf(guide: StateGuide): string {
  return [
    guide.intro,
    ...guide.system,
    ...guide.resources.map((resource) => resource.note),
    guide.notListed,
    ...guide.faq.flatMap((item) => [item.question, item.answer])
  ].join(" ");
}

describe("state guides", () => {
  it("covers every state that has a coverage page", () => {
    expect(Object.keys(stateGuides).sort()).toEqual([...coverageStateSlugs].sort());
    for (const [slug, guide] of Object.entries(stateGuides)) expect(guide.state).toBe(slug);
  });

  it("gives each state the fields a reader needs", () => {
    for (const guide of guides) {
      expect(guide.system.length, guide.name).toBeGreaterThanOrEqual(2);
      expect(guide.faq.length, guide.name).toBeGreaterThanOrEqual(2);
      expect(guide.sources.length, guide.name).toBeGreaterThanOrEqual(3);
      expect(
        guide.resources.some((resource) => resource.kind === "prison"),
        `${guide.name} needs a state prison search`
      ).toBe(true);
      expect(guide.notListed.length, guide.name).toBeGreaterThan(80);
    }
  });

  it("writes a distinct description of a usable length for each state", () => {
    const descriptions = guides.map((guide) => guide.description);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const guide of guides) {
      expect(guide.description.length, guide.name).toBeGreaterThanOrEqual(110);
      expect(guide.description.length, guide.name).toBeLessThanOrEqual(160);
      expect(guide.description, guide.name).toContain(guide.name);
    }
  });

  it("does not reuse a sentence across states with the name swapped", () => {
    const repeated = repeatedSentences(
      guides.map((guide) => ({ key: guide.state, text: proseOf(guide) })),
      names
    );
    expect(repeated).toEqual([]);
  });

  it("asks different questions in each state", () => {
    const repeated = repeatedSentences(
      guides.flatMap((guide) =>
        guide.faq.map((item) => ({ key: guide.state, text: item.question }))
      ),
      names
    );
    expect(repeated).toEqual([]);
  });

  it("avoids stock phrases", () => {
    for (const guide of guides) expect(findBannedPhrases(proseOf(guide)), guide.name).toEqual([]);
  });

  it("links only to official sites", () => {
    for (const guide of guides) {
      for (const link of [...guide.resources, ...guide.sources]) {
        expect(isOfficialHost(link.href), `${guide.name}: ${link.href}`).toBe(true);
      }
      const resourceLinks = guide.resources.map((resource) => resource.href);
      expect(new Set(resourceLinks).size, guide.name).toBe(resourceLinks.length);
    }
  });

  it("carries a real review date that is not in the future", () => {
    for (const guide of guides) {
      expect(guide.reviewedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const reviewed = Date.parse(`${guide.reviewedOn}T00:00:00Z`);
      expect(Number.isNaN(reviewed)).toBe(false);
      expect(reviewed).toBeLessThanOrEqual(Date.now());
    }
  });
});
