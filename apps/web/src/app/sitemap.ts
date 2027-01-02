import type { MetadataRoute } from "next";
import { chargeGuides } from "@/lib/charge-guides";
import { countyCoveragePath } from "@/lib/coverage-catalog";
import { guidePath, guides } from "@/lib/guides";
import { jailGuideKeys } from "@/lib/jail-guides";
import { hasPublishedScottCounty } from "@/lib/publication";
import { getIndexedCountyCoverage } from "@/lib/published-coverage";
import { absoluteUrl, trustPaths } from "@/lib/site";
import { stateGuides } from "@/lib/state-guides";

// Rendered on each request: a time-revalidated sitemap stayed on its first copy past its expiry,
// so newly published counties never appeared. Crawlers fetch it rarely, so this costs little.
export const dynamic = "force-dynamic";

export function indexableSitemapPaths(): string[] {
  const paths = ["/", "/coverage/", ...trustPaths];
  if (guides.length > 0) paths.push("/guides/", ...guides.map((guide) => guidePath(guide.slug)));

  if (hasPublishedScottCounty()) paths.push("/iowa/scott-county/custody/");

  return Array.from(new Set(paths));
}

/**
 * The day a page's written content was last checked against its sources. Only pages with a real
 * review date get one: a date that moved on every build would tell crawlers nothing, and roster
 * pages change with each refresh, which the sitemap does not try to track.
 */
export function editorialLastModified(): Map<string, string> {
  const dates = new Map<string, string>();
  for (const guide of guides) dates.set(guidePath(guide.slug), guide.reviewedOn);
  const newestGuide = guides
    .map((guide) => guide.reviewedOn)
    .sort()
    .at(-1);
  if (newestGuide) dates.set("/guides/", newestGuide);
  for (const guide of Object.values(stateGuides)) {
    dates.set(`/coverage/${guide.state}/`, guide.reviewedOn);
  }
  for (const guide of Object.values(chargeGuides)) {
    if (guide.reviewedOn) dates.set(`/charge-terms/${guide.state}/`, guide.reviewedOn);
  }
  return dates;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const indexed = await getIndexedCountyCoverage();
  const paths = new Set(indexableSitemapPaths());
  for (const entry of indexed) {
    paths.add(countyCoveragePath(entry));
    if (jailGuideKeys.includes(`${entry.state}/${entry.slug}`)) {
      paths.add(`/${entry.state}/${entry.slug}/jail-guide/`);
    }
  }
  const publishedStates = new Set(indexed.map((entry) => entry.state));
  if (publishedStates.size > 0) paths.add("/charge-terms/");
  for (const state of publishedStates) {
    paths.add(`/coverage/${state}/`);
    paths.add(`/charge-terms/${state}/`);
  }
  const lastModified = editorialLastModified();
  return Array.from(paths).map((path) => {
    const reviewed = lastModified.get(path);
    return reviewed
      ? { url: absoluteUrl(path), lastModified: `${reviewed}T00:00:00.000Z` }
      : { url: absoluteUrl(path) };
  });
}
