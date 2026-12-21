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
  const published = await getPublishedCountyCoverage("louisiana");
  return createPageMetadata({
    path: "/coverage/louisiana/",
    title: "Louisiana Parish Jail Rosters",
    description:
      "Find Louisiana parish jail rosters by parish or city with official source context and visible data limits.",
    index: published.length > 0
  });
}

export default async function LouisianaCoveragePage() {
  const published = await getPublishedCountyCoverage("louisiana");
  const preview = coveragePreviewAllowed();
  if (published.length === 0 && !preview) notFound();
  const counties =
    published.length > 0
      ? published
      : countiesForState("louisiana").map((entry) => ({
          entry,
          path: countyCoveragePath(entry)
        }));

  return (
    <main
      id="main-content"
      className="page-main site-shell state-coverage-page state-coverage-page--louisiana"
    >
      <Breadcrumbs
        currentPath="/coverage/louisiana/"
        items={[
          { href: "/", label: "Home" },
          { href: "/coverage/", label: "Coverage" },
          { label: "Louisiana" }
        ]}
      />
      <PageIntro
        eyebrow="Louisiana"
        title="Louisiana parish jail rosters"
        summary={
          <p>
            Browse reviewed Louisiana parish sources. Candidate pages stay out of production until
            the official source, parser, freshness rules, and publication decision pass review.
          </p>
        }
      />

      <section className="content-section state-search-section" aria-label="State county finder">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Find a parish</p>
            <h2 id="state-search-heading">Search Louisiana parish jails</h2>
            <p className="section-lede">Search by parish or city to open the available page.</p>
          </div>
        </div>
        <CountyFinder
          counties={counties.map(({ entry }) => entry)}
          label="Search Louisiana parish jails"
          placeholder="Enter a Louisiana parish or city"
        />
      </section>

      <section className="content-section" aria-labelledby="county-list-heading">
        <h2 id="county-list-heading">
          {published.length > 0 ? "Published parishes" : "Parishes under review"}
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

      <StateFaq state="louisiana" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl("/coverage/louisiana/#page"),
          url: absoluteUrl("/coverage/louisiana/"),
          name: "Louisiana Parish Jail Rosters",
          description: "Louisiana parish jail roster coverage with official source context.",
          isPartOf: { "@id": absoluteUrl("/#website") }
        }}
      />
    </main>
  );
}
