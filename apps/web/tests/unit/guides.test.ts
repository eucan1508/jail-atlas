import { describe, expect, it } from "vitest";
import { findBannedPhrases, isOfficialHost, repeatedSentences } from "@/lib/editorial-rules";
import { guideProse, guides, guideTopics } from "@/lib/guides";
import { publicPaths } from "@/lib/site";

const internalLink = /\[[^\]]+\]\((\/[^)\s]*)\)/g;

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

describe("editorial guides", () => {
  it("publishes a full set with distinct addresses, titles, and descriptions", () => {
    expect(guides.length).toBeGreaterThanOrEqual(10);
    for (const field of ["slug", "title", "metaTitle", "description"] as const) {
      expect(new Set(guides.map((guide) => guide[field])).size, field).toBe(guides.length);
    }
    for (const guide of guides) {
      expect(guide.slug, guide.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(guide.metaTitle.length, `${guide.slug} metaTitle`).toBeLessThanOrEqual(60);
      expect(guide.description.length, `${guide.slug} description`).toBeGreaterThanOrEqual(110);
      expect(guide.description.length, `${guide.slug} description`).toBeLessThanOrEqual(160);
      expect(guideTopics[guide.topic], guide.slug).toBeDefined();
    }
  });

  it("answers the question up front and then goes into detail", () => {
    for (const guide of guides) {
      expect(wordCount(guide.summary), `${guide.slug} summary`).toBeGreaterThanOrEqual(25);
      expect(guide.keyPoints.length, `${guide.slug} key points`).toBeGreaterThanOrEqual(3);
      expect(guide.sections.length, `${guide.slug} sections`).toBeGreaterThanOrEqual(4);
      expect(new Set(guide.sections.map((section) => section.id)).size, guide.slug).toBe(
        guide.sections.length
      );
      for (const section of guide.sections) {
        expect(section.blocks.length, `${guide.slug}/${section.id}`).toBeGreaterThan(0);
      }
    }
  });

  it("cites official pages only, and several of them", () => {
    for (const guide of guides) {
      expect(guide.sources.length, `${guide.slug} sources`).toBeGreaterThanOrEqual(4);
      const hrefs = [
        ...guide.sources.map((source) => source.href),
        ...guide.sections.flatMap((section) =>
          section.blocks.flatMap((block) => (block.type === "example" ? [block.source.href] : []))
        )
      ];
      for (const href of hrefs) {
        expect(href, guide.slug).toMatch(/^https:\/\//);
        expect(isOfficialHost(href), `${guide.slug}: ${href}`).toBe(true);
      }
      // A named local example must also be listed under Sources.
      const listed = new Set(guide.sources.map((source) => source.href));
      for (const section of guide.sections) {
        for (const block of section.blocks) {
          if (block.type === "example") {
            expect(listed.has(block.source.href), `${guide.slug}: ${block.place}`).toBe(true);
          }
        }
      }
    }
  });

  it("dates each guide with real days that are not in the future", () => {
    const today = new Date().toISOString().slice(0, 10);
    for (const guide of guides) {
      for (const date of [guide.publishedOn, guide.reviewedOn]) {
        expect(date, guide.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(Number.isNaN(Date.parse(date)), guide.slug).toBe(false);
        expect(date <= today, `${guide.slug}: ${date}`).toBe(true);
      }
      expect(guide.publishedOn <= guide.reviewedOn, guide.slug).toBe(true);
    }
  });

  it("links to guides and pages that exist", () => {
    const slugs = new Set(guides.map((guide) => guide.slug));
    const known = new Set<string>([...publicPaths, "/charge-terms/", "/guides/"]);
    for (const guide of guides) {
      expect(guide.related.length, `${guide.slug} related`).toBeGreaterThanOrEqual(2);
      for (const slug of guide.related) {
        expect(slugs.has(slug), `${guide.slug} -> ${slug}`).toBe(true);
        expect(slug, guide.slug).not.toBe(guide.slug);
      }
      for (const match of guideProse(guide).matchAll(internalLink)) {
        const href = match[1] ?? "";
        const guideSlug = /^\/guides\/([^/]+)\/$/.exec(href)?.[1];
        const ok = guideSlug ? slugs.has(guideSlug) : known.has(href);
        expect(ok, `${guide.slug}: ${href}`).toBe(true);
      }
    }
  });

  // The sitemap lists every guide by construction; tests/e2e/indexation.spec.ts checks it.
  it("is reachable: every guide is a related guide of at least one other", () => {
    for (const guide of guides) {
      const linkedFrom = guides.filter((other) => other.related.includes(guide.slug));
      expect(linkedFrom.length, `${guide.slug} is not a related guide anywhere`).toBeGreaterThan(0);
    }
  });

  it("avoids stock phrases, web addresses in prose, and advice it should not give", () => {
    for (const guide of guides) {
      const prose = guideProse(guide);
      expect(findBannedPhrases(prose), guide.slug).toEqual([]);
      expect(prose.replace(internalLink, ""), guide.slug).not.toMatch(/https?:\/\/|www\./i);
      expect(prose, guide.slug).not.toMatch(
        /\b(we recommend hiring|guaranteed?|best bail bonds?)\b/i
      );
      expect(prose, guide.slug).not.toMatch(/\bmost (county )?jails\b/i);
    }
  });

  it("does not repeat a sentence from one guide in another", () => {
    const repeated = repeatedSentences(
      guides.map((guide) => ({
        key: guide.slug,
        text: guideProse(guide).replace(internalLink, "")
      })),
      [],
      { keepNumbers: true }
    );
    expect(repeated.map((entry) => `${entry.keys.join(" + ")}: ${entry.sentence}`)).toEqual([]);
  });
});
