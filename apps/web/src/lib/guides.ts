import { guideArticles } from "./guide-articles";

/**
 * Editorial guides published under /guides/.
 *
 * Rules (see docs/content-quality/CHECKLIST.md):
 * - Every statement traces to an official page listed in the guide's `sources`. The research
 *   notes, with the verification level of each fact, are in docs/content-quality/research/.
 * - Practice differs between counties, so a local rule is written as a named example with its
 *   own source, never as what "most jails" do.
 * - `reviewedOn` is the day the sources were read. `publishedOn` never changes.
 * - No legal advice and no promised outcome.
 *
 * Text may link to other pages of this site with [label](/path/). Nothing else is parsed.
 */

export type GuideSource = Readonly<{ label: string; href: string }>;

export type GuideBlock =
  | Readonly<{ type: "paragraph"; text: string }>
  | Readonly<{ type: "list"; items: readonly string[] }>
  | Readonly<{ type: "steps"; items: readonly string[] }>
  /** One named jurisdiction's rule, with the official page it comes from. */
  | Readonly<{ type: "example"; place: string; text: string; source: GuideSource }>;

export type GuideSection = Readonly<{
  id: string;
  heading: string;
  blocks: readonly GuideBlock[];
}>;

export type GuideTopic = "finding" | "records" | "court" | "contact";

export type Guide = Readonly<{
  slug: string;
  topic: GuideTopic;
  /** The page heading. */
  title: string;
  /** The search result title, 60 characters or fewer. */
  metaTitle: string;
  /** The search result description, 110 to 160 characters. */
  description: string;
  /** Two or three sentences that answer the question before the detail starts. */
  summary: string;
  /** The short version, shown as a list under the summary. */
  keyPoints: readonly string[];
  sections: readonly GuideSection[];
  /** Slugs of other guides a reader is likely to need next. */
  related: readonly string[];
  sources: readonly GuideSource[];
  publishedOn: string;
  reviewedOn: string;
}>;

export const guideTopics: Record<GuideTopic, Readonly<{ heading: string; lede: string }>> = {
  finding: {
    heading: "Finding someone",
    lede: "Where to look, and what to do when a name does not come up."
  },
  records: {
    heading: "Reading jail records",
    lede: "What the lines on a roster mean and how far to trust them."
  },
  court: {
    heading: "Court, bail, and release",
    lede: "What happens between booking and the day a person walks out."
  },
  contact: {
    heading: "Staying in touch",
    lede: "Calls, visits, mail, and money, and why the rules change from jail to jail."
  }
};

export const guides: readonly Guide[] = guideArticles;

export function findGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function guidePath(slug: string): string {
  return `/guides/${slug}/`;
}

export function guidesByTopic(): { topic: GuideTopic; guides: Guide[] }[] {
  return (Object.keys(guideTopics) as GuideTopic[])
    .map((topic) => ({ topic, guides: guides.filter((guide) => guide.topic === topic) }))
    .filter((group) => group.guides.length > 0);
}

/** Guides ordered by the day their sources were last read, newest first. */
export function recentlyReviewedGuides(limit: number): Guide[] {
  return [...guides]
    .sort(
      (left, right) =>
        right.reviewedOn.localeCompare(left.reviewedOn) || left.title.localeCompare(right.title)
    )
    .slice(0, limit);
}

export function guideDateLabel(isoDate: string): string {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    year: "numeric"
  });
}

/** Every piece of reader-facing prose in a guide, for tests and audits. */
export function guideProse(guide: Guide): string {
  return [
    guide.summary,
    ...guide.keyPoints,
    ...guide.sections.flatMap((section) => [
      section.heading,
      ...section.blocks.flatMap((block) =>
        block.type === "paragraph" || block.type === "example" ? [block.text] : block.items
      )
    ])
  ].join("\n");
}
