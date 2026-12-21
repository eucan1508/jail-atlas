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
  const published = await getPublishedCountyCoverage("kentucky");
  return createPageMetadata({
    path: "/coverage/kentucky/",
    title: "Kentucky County Jail Rosters",
    description:
      "Find Kentucky county jail rosters by county or city with official source context and visible data limits.",
    index: published.length > 0
  });
}

export default async function KentuckyCoveragePage() {
  const published = await getPublishedCountyCoverage("kentucky");
  const preview = coveragePreviewAllowed();
  if (published.length === 0 && !preview) notFound();
  const counties =
    published.length > 0
      ? published
      : countiesForState("kentucky").map((entry) => ({
          entry,
          path: countyCoveragePath(entry)
        }));

  return (
    <main
      id="main-content"
      className="page-main site-shell state-coverage-page state-coverage-page--kentucky"
    >
      <Breadcrumbs
        currentPath="/coverage/kentucky/"
        items={[
          { href: "/", label: "Home" },
          { href: "/coverage/", label: "Coverage" },
          { label: "Kentucky" }
        ]}
      />
      <PageIntro
        eyebrow="Kentucky"
        title="Kentucky county jail rosters"
        summary={
          <p>
            Browse reviewed Kentucky county sources. Candidate pages stay out of production until
            the official source, parser, freshness rules, and publication decision pass review.
          </p>
        }
      />

      <section className="content-section state-search-section" aria-label="State county finder">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Find a county</p>
            <h2 id="state-search-heading">Search Kentucky county jails</h2>
            <p className="section-lede">Search by county or city to open the available page.</p>
          </div>
        </div>
        <CountyFinder
          counties={counties.map(({ entry }) => entry)}
          label="Search Kentucky county jails"
          placeholder="Enter a Kentucky county or city"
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

      <StateFaq state="kentucky" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl("/coverage/kentucky/#page"),
          url: absoluteUrl("/coverage/kentucky/"),
          name: "Kentucky County Jail Rosters",
          description: "Kentucky county jail roster coverage with official source context.",
          isPartOf: { "@id": absoluteUrl("/#website") }
        }}
      />
    </main>
  );
}
