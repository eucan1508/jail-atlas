import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CountyCoverageCard } from "@/components/county-coverage-card";
import { CountyFinder } from "@/components/county-finder";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { StateFaq } from "@/components/state-faq";
import {
  countiesForState,
  countyCoveragePath,
  coveragePreviewAllowed
} from "@/lib/coverage-catalog";
import { getPublishedCountyCoverage } from "@/lib/published-coverage";
import { absoluteUrl, createPageMetadata } from "@/lib/site";

// Cached until the purge right after each roster refresh, so visits never wake the database (see
// app/api/revalidate/route.ts), so crawlers do not render the page on every request.
export const revalidate = false;

export async function generateMetadata(): Promise<Metadata> {
  const published = await getPublishedCountyCoverage("georgia");
  return createPageMetadata({
    path: "/coverage/georgia/",
    title: "Georgia County Jail Rosters",
    description:
      "Find Georgia county jail rosters by county or city with official source context and visible data limits.",
    index: published.length > 0
  });
}

export default async function GeorgiaCoveragePage() {
  const published = await getPublishedCountyCoverage("georgia");
  const preview = coveragePreviewAllowed();
  if (published.length === 0 && !preview) notFound();
  const counties =
    published.length > 0
      ? published
      : countiesForState("georgia").map((entry) => ({
          entry,
          path: countyCoveragePath(entry)
        }));

  return (
    <main
      id="main-content"
      className="page-main site-shell state-coverage-page state-coverage-page--georgia"
    >
      <Breadcrumbs
        currentPath="/coverage/georgia/"
        items={[
          { href: "/", label: "Home" },
          { href: "/coverage/", label: "Coverage" },
          { label: "Georgia" }
        ]}
      />
      <PageIntro
        eyebrow="Georgia"
        title="Georgia county jail rosters"
        summary={
          <p>
            Browse reviewed Georgia county sources. Candidate pages stay out of production until
            the official source, parser, freshness rules, and publication decision pass review.
          </p>
        }
      />

      <section className="content-section state-search-section" aria-label="State county finder">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Find a county</p>
            <h2 id="state-search-heading">Search Georgia county jails</h2>
            <p className="section-lede">Search by county or city to open the available page.</p>
          </div>
        </div>
        <CountyFinder
          counties={counties.map(({ entry }) => entry)}
          label="Search Georgia county jails"
          placeholder="Enter a Georgia county or city"
        />
      </section>

      <section className="content-section" aria-labelledby="county-list-heading">
        <h2 id="county-list-heading">
          {published.length > 0 ? "Published counties" : "Counties under review"}
        </h2>
        <div className="coverage-grid coverage-grid--counties">
          {counties.map(({ entry, path }) => (
            <CountyCoverageCard
              actionLabel={published.length > 0 ? "View custody page" : "View preview"}
              entry={entry}
              href={path}
              key={entry.slug}
              published={published.length > 0}
            />
          ))}
        </div>
      </section>

      <StateFaq state="georgia" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl("/coverage/georgia/#page"),
          url: absoluteUrl("/coverage/georgia/"),
          name: "Georgia County Jail Rosters",
          description: "Georgia county jail roster coverage with official source context.",
          isPartOf: { "@id": absoluteUrl("/#website") }
        }}
      />
    </main>
  );
}
