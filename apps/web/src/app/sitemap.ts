import type { MetadataRoute } from "next";
import { hasPublishedScottCounty } from "@/lib/publication";
import { getIndexedCountyCoverage } from "@/lib/published-coverage";
import { countyCoveragePath } from "@/lib/coverage-catalog";
import { jailGuideKeys } from "@/lib/jail-guides";
import { absoluteUrl, trustPaths } from "@/lib/site";

// Rendered on each request: a time-revalidated sitemap stayed on its first copy past its expiry,
// so newly published counties never appeared. Crawlers fetch it rarely, so this costs little.
export const dynamic = "force-dynamic";

export function indexableSitemapPaths(): string[] {
  const paths = ["/", "/coverage/", ...trustPaths];

  if (hasPublishedScottCounty()) paths.push("/iowa/scott-county/custody/");

  return Array.from(new Set(paths));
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
  if (publishedStates.has("iowa")) paths.add("/coverage/iowa/");
  if (publishedStates.has("minnesota")) paths.add("/coverage/minnesota/");
  if (publishedStates.has("texas")) paths.add("/coverage/texas/");
  if (publishedStates.has("arkansas")) paths.add("/coverage/arkansas/");
  if (publishedStates.has("oklahoma")) paths.add("/coverage/oklahoma/");
  if (publishedStates.has("missouri")) paths.add("/coverage/missouri/");
  if (publishedStates.has("kansas")) paths.add("/coverage/kansas/");
  if (publishedStates.has("alabama")) paths.add("/coverage/alabama/");
  if (publishedStates.has("florida")) paths.add("/coverage/florida/");
  if (publishedStates.has("georgia")) paths.add("/coverage/georgia/");
  if (publishedStates.has("south-carolina")) paths.add("/coverage/south-carolina/");
  if (publishedStates.has("ohio")) paths.add("/coverage/ohio/");
  if (publishedStates.has("illinois")) paths.add("/coverage/illinois/");
  if (publishedStates.has("north-carolina")) paths.add("/coverage/north-carolina/");
  if (publishedStates.has("tennessee")) paths.add("/coverage/tennessee/");
  if (publishedStates.has("kentucky")) paths.add("/coverage/kentucky/");
  if (publishedStates.has("indiana")) paths.add("/coverage/indiana/");
  if (publishedStates.has("louisiana")) paths.add("/coverage/louisiana/");
  if (publishedStates.has("wisconsin")) paths.add("/coverage/wisconsin/");
  if (publishedStates.size > 0) paths.add("/charge-terms/");
  for (const state of publishedStates) paths.add(`/charge-terms/${state}/`);
  return Array.from(paths).map((path) => ({ url: absoluteUrl(path) }));
}
