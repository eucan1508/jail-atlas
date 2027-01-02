import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { offenseLevels, stateChargeTerms, statuteSourceLabels } from "@/lib/charge-decoder";
import { chargeGuides } from "@/lib/charge-guides";
import { countiesForState, type CoverageState } from "@/lib/coverage-catalog";
import { getPublishedCountyCoverage } from "@/lib/published-coverage";
import { absoluteUrl, createPageMetadata } from "@/lib/site";

// Rendered on first visit, then cached until the next roster refresh purges it, so visits never wake the database.
export const revalidate = false;

export function generateStaticParams(): { state: string }[] {
  return [];
}

type ChargeTermsParams = { state: string };

function coverageState(state: string): CoverageState | null {
  return state in chargeGuides ? (state as CoverageState) : null;
}

function reviewedLabel(isoDate: string): string {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    year: "numeric"
  });
}

export async function generateMetadata({
  params
}: {
  params: Promise<ChargeTermsParams>;
}): Promise<Metadata> {
  const state = coverageState((await params).state);
  if (!state) return { title: "Jail charge terms" };
  const published = await getPublishedCountyCoverage(state);
  const guide = chargeGuides[state];
  return createPageMetadata({
    path: `/charge-terms/${state}/`,
    title: `${guide.name} Jail Charge Abbreviations and Codes Explained`,
    description: guide.description,
    index: published.length > 0
  });
}

export default async function ChargeTermsPage({ params }: { params: Promise<ChargeTermsParams> }) {
  const state = coverageState((await params).state);
  if (!state || countiesForState(state).length === 0) notFound();
  const published = await getPublishedCountyCoverage(state);
  if (published.length === 0) notFound();
  const guide = chargeGuides[state];
  const name = guide.name;
  const path = `/charge-terms/${state}/`;
  const terms = stateChargeTerms(state);
  const levels = offenseLevels[state];
  const sectionTitleSource = statuteSourceLabels[state];

  return (
    <main id="main-content" className="page-main site-shell charge-terms-page">
      <Breadcrumbs
        currentPath={path}
        items={[
          { href: "/", label: "Home" },
          { href: "/charge-terms/", label: "Charge terms" },
          { label: name }
        ]}
      />
      <PageIntro
        eyebrow={name}
        title={`${name} jail charge abbreviations and codes`}
        summary={
          <>
            <p>{guide.intro}</p>
            <p>
              A charge on a roster is what the person was booked on. It is not a conviction, and the
              court clerk, not the jail, has the current status of the case.
            </p>
          </>
        }
      />

      {levels ? (
        <section className="content-section" aria-labelledby="offense-levels-heading">
          <h2 id="offense-levels-heading">{name} offense levels and penalties</h2>
          <p className="section-lede">
            {levels.note ?? "From the least to the most serious."} These are the general limits. A
            specific offense, a sentence enhancement, or a repeat-offense rule can set a different
            penalty.
          </p>
          <table className="county-facts charge-levels">
            <caption className="ui-visually-hidden">{name} offense levels</caption>
            <tbody>
              {levels.levels.map((level) => (
                <tr key={level.name}>
                  <th scope="row">{level.name}</th>
                  <td>{level.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="guidance-source">Source: {levels.source}</p>
        </section>
      ) : null}

      <section className="content-section prose" aria-labelledby="statute-numbers-heading">
        <h2 id="statute-numbers-heading">How to read {name} statute numbers</h2>
        {guide.citation.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          To read the law itself, go to{" "}
          <a href={guide.statuteSource.href} rel="noopener noreferrer">
            {guide.statuteSource.label}
          </a>
          .
        </p>
        {sectionTitleSource ? (
          <p className="guidance-source">
            Section names shown under roster charges come from: {sectionTitleSource}.
          </p>
        ) : null}
      </section>

      {terms.length > 0 ? (
        <section className="content-section" aria-labelledby="state-terms-heading">
          <h2 id="state-terms-heading">Terms you will see on {name} rosters</h2>
          <dl className="definition-list charge-terms-list">
            {terms.map((term) => (
              <div key={term.term}>
                <dt>{term.term}</dt>
                <dd>{term.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <section className="content-section prose" aria-labelledby="charge-terms-next-heading">
        <h2 id="charge-terms-next-heading">Other abbreviations and {name} rosters</h2>
        <p>
          Shorthand that means the same thing everywhere, such as FTA, PCS, and capias, is in the{" "}
          <Link href="/charge-terms/">jail charge glossary</Link>. To look someone up,{" "}
          <Link href={`/coverage/${state}/`}>choose a {name} county roster</Link>; these notes
          appear there under each charge.
        </p>
        {guide.reviewedOn ? (
          <p className="guidance-source">
            {name} sources checked{" "}
            <time dateTime={guide.reviewedOn}>{reviewedLabel(guide.reviewedOn)}</time>.
          </p>
        ) : null}
      </section>

      {terms.length > 0 ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "DefinedTermSet",
            "@id": absoluteUrl(`${path}#terms`),
            url: absoluteUrl(path),
            name: `${name} jail charge terms`,
            hasDefinedTerm: terms.map((term) => ({
              "@type": "DefinedTerm",
              name: term.term,
              description: term.meaning
            }))
          }}
        />
      ) : null}
    </main>
  );
}
