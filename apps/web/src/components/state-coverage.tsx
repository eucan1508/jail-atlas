import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CountyCoverageCard } from "@/components/county-coverage-card";
import { CountyFinder } from "@/components/county-finder";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import {
  countiesForState,
  countyCoveragePath,
  coveragePreviewAllowed,
  type CoverageState
} from "@/lib/coverage-catalog";
import { canRenderIowaCoverage } from "@/lib/publication";
import { getPublishedCountyCoverage } from "@/lib/published-coverage";
import { absoluteUrl, createPageMetadata } from "@/lib/site";
import { stateGuide, stateResourceLabels } from "@/lib/state-guides";

function statePath(state: CoverageState): string {
  return `/coverage/${state}/`;
}

function reviewedLabel(isoDate: string): string {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    year: "numeric"
  });
}

/** Louisiana has parishes; the page wording follows the state's own term. */
function countyWord(state: CoverageState, count: number): string {
  if (state === "louisiana") return count === 1 ? "parish" : "parishes";
  return count === 1 ? "county" : "counties";
}

export async function stateCoverageMetadata(state: CoverageState): Promise<Metadata> {
  const guide = stateGuide(state);
  const published = await getPublishedCountyCoverage(state);
  return createPageMetadata({
    path: statePath(state),
    title: `${guide.name} County Jail Rosters`,
    description: guide.description,
    index: published.length > 0
  });
}

export async function StateCoveragePage({ state }: { state: CoverageState }) {
  const guide = stateGuide(state);
  const published = await getPublishedCountyCoverage(state);
  const previewAllowed = state === "iowa" ? canRenderIowaCoverage() : coveragePreviewAllowed();
  if (published.length === 0 && !previewAllowed && state !== "minnesota") notFound();

  const hasPublished = published.length > 0;
  const counties = hasPublished
    ? published.map(({ entry, path, rosterPaused }) => ({ entry, path, paused: rosterPaused }))
    : countiesForState(state).map((entry) => ({
        entry,
        path: countyCoveragePath(entry),
        paused: false
      }));
  const path = statePath(state);
  const article = /^[aeio]/i.test(guide.name) ? "an" : "a";

  return (
    <main
      id="main-content"
      className={`page-main site-shell state-coverage-page state-coverage-page--${state}`}
    >
      <Breadcrumbs
        currentPath={path}
        items={[
          { href: "/", label: "Home" },
          { href: "/coverage/", label: "Coverage" },
          { label: guide.name }
        ]}
      />
      <PageIntro
        eyebrow={guide.name}
        title={`${guide.name} county jail rosters`}
        summary={<p>{guide.intro}</p>}
      />

      <section className="content-section state-search-section" aria-label="State county finder">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Find a county</p>
            <h2 id="state-search-heading">Search {guide.name} county jails</h2>
            <p className="section-lede">
              {hasPublished
                ? `${counties.length} ${guide.name} ${countyWord(state, counties.length)} on JailAtlas. Type a county or city name.`
                : "Type a county or city name."}
            </p>
          </div>
        </div>
        <CountyFinder
          counties={counties.map(({ entry }) => entry)}
          label={`Search ${guide.name} county jails`}
          placeholder={`Enter ${article} ${guide.name} county or city`}
        />
      </section>

      <section className="content-section" aria-labelledby="county-list-heading">
        <h2 id="county-list-heading">
          {hasPublished ? "Published counties" : "Counties under review"}
        </h2>
        <div className="coverage-grid coverage-grid--counties">
          {counties.map(({ entry, path: countyPath, paused }) => (
            <CountyCoverageCard
              actionLabel={hasPublished ? "View custody page" : "View preview"}
              entry={entry}
              href={countyPath}
              key={entry.slug}
              paused={paused}
              published={hasPublished}
            />
          ))}
        </div>
      </section>

      <section className="content-section state-guide" aria-labelledby="state-system-heading">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">How it works here</p>
            <h2 id="state-system-heading">Jail and prison in {guide.name}</h2>
          </div>
        </div>
        <div className="prose">
          {guide.system.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="content-section state-guide" aria-labelledby="state-resources-heading">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Official statewide searches</p>
            <h2 id="state-resources-heading">Beyond the county roster</h2>
          </div>
        </div>
        <dl className="definition-list state-guide__resources">
          {guide.resources.map((resource) => (
            <div key={resource.href}>
              <dt>{stateResourceLabels[resource.kind]}</dt>
              <dd>
                <a href={resource.href} rel="noopener noreferrer">
                  {resource.name}
                </a>
                <p>{resource.note}</p>
              </dd>
            </div>
          ))}
        </dl>
        <div className="prose">
          <h3>If the county you need is not listed</h3>
          <p>{guide.notListed}</p>
          <p>
            For the searches that apply in every state, including federal and immigration custody,
            see <Link href="/guides/find-someone-in-jail/">how to find someone in jail</Link>.
          </p>
        </div>
      </section>

      <section className="content-section faq-section" aria-labelledby="state-faq-heading">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Common questions</p>
            <h2 id="state-faq-heading">{guide.name} questions</h2>
          </div>
        </div>
        <FaqList items={guide.faq} />
      </section>

      <section className="content-section state-guide" aria-labelledby="state-sources-heading">
        <h2 id="state-sources-heading">Sources</h2>
        <p className="section-lede">
          The {guide.name} notes on this page were checked against these official pages on{" "}
          <time dateTime={guide.reviewedOn}>{reviewedLabel(guide.reviewedOn)}</time>. Roster data on
          each county page carries its own capture time.
        </p>
        <ul className="state-guide__sources">
          {guide.sources.map((source) => (
            <li key={source.href}>
              <a href={source.href} rel="noopener noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl(`${path}#page`),
          url: absoluteUrl(path),
          name: `${guide.name} County Jail Rosters`,
          description: guide.description,
          dateModified: guide.reviewedOn,
          isPartOf: { "@id": absoluteUrl("/#website") }
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": absoluteUrl(`${path}#faq`),
          mainEntity: guide.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer }
          }))
        }}
      />
    </main>
  );
}
