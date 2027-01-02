import Link from "next/link";
import { Alert, LinkButton } from "@jail-atlas/ui";
import { CountyFinder } from "@/components/county-finder";
import { FaqList, type FaqItem } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { canRenderSyntheticScottCounty } from "@/lib/publication";
import { findGuide, guideDateLabel, guidePath, recentlyReviewedGuides } from "@/lib/guides";
import { getPublishedCountyCoverage } from "@/lib/published-coverage";
import { absoluteUrl, createPageMetadata } from "@/lib/site";
import { coveragePreviewAllowed } from "@/lib/coverage-catalog";

// Cached until the purge right after each roster refresh, so visits never wake the database (see
// app/api/revalidate/route.ts), so crawlers do not render the page on every request.
export const revalidate = false;

export const metadata = createPageMetadata({
  path: "/",
  title: "County Jail Rosters by State",
  description:
    "Search county jail rosters by state. Find custody records, available booking details, source-listed charges, and the latest capture time."
});

const homeFaqItems: readonly FaqItem[] = [
  {
    question: "How do I find someone in a county jail?",
    answer:
      "Search by county, city, or jail name, open the published county page, and search the current custody snapshot by name. Confirm urgent information with the responsible jail."
  },
  {
    question: "Does JailAtlas include every U.S. county?",
    answer:
      "No. JailAtlas publishes only county pages whose official source, parser behavior, freshness rules, and public display have passed review."
  },
  {
    question: "What is the difference between a current jail roster and recent bookings?",
    answer:
      "A current jail roster describes people listed in current local custody. Recent bookings describe intake activity during a period and may include people who are no longer in custody."
  },
  {
    question: "How current is the custody information?",
    answer:
      "Every county page shows its latest successful capture time. Custody changes continuously, so time-sensitive details should be confirmed with the jail or court."
  }
];

const numberFormat = new Intl.NumberFormat("en-US");

function updatedAgo(capturedAt: Date): string {
  const minutes = Math.max(1, Math.round((Date.now() - capturedAt.getTime()) / 60_000));
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
}

export default async function HomePage() {
  const prototypeAvailable = canRenderSyntheticScottCounty();
  const published = await getPublishedCountyCoverage();
  const featuredGuides = [
    "find-someone-in-jail",
    "how-to-read-a-jail-roster",
    "bail-vs-bond",
    "what-happens-after-an-arrest"
  ].flatMap((slug) => {
    const guide = findGuide(slug);
    return guide ? [guide] : [];
  });
  const recentGuides = recentlyReviewedGuides(4);
  const popularQuestions = [
    {
      question: "Why is someone not on the jail roster?",
      href: "/guides/find-someone-in-jail/"
    },
    {
      question: "What does a hold mean?",
      href: "/guides/jail-holds-and-detainers/"
    },
    { question: "How do I find the court date?", href: "/guides/find-a-court-date/" },
    {
      question: "How do phone calls from jail work?",
      href: "/guides/jail-phone-calls/"
    },
    {
      question: "How do I send money to someone in jail?",
      href: "/guides/send-money-to-someone-in-jail/"
    }
  ].filter((item) => findGuide(item.href.split("/")[2] ?? ""));
  const stateDirectory = [
    { code: "IA", name: "Iowa", slug: "iowa" },
    {
      code: "MN",
      name: "Minnesota",
      slug: "minnesota"
    },
    { code: "TX", name: "Texas", slug: "texas" },
    { code: "AR", name: "Arkansas", slug: "arkansas" },
    { code: "OK", name: "Oklahoma", slug: "oklahoma" },
    { code: "MO", name: "Missouri", slug: "missouri" },
    { code: "KS", name: "Kansas", slug: "kansas" },
    { code: "AL", name: "Alabama", slug: "alabama" },
    { code: "FL", name: "Florida", slug: "florida" },
    { code: "GA", name: "Georgia", slug: "georgia" },
    { code: "SC", name: "South Carolina", slug: "south-carolina" },
    { code: "OH", name: "Ohio", slug: "ohio" },
    { code: "IL", name: "Illinois", slug: "illinois" },
    { code: "NC", name: "North Carolina", slug: "north-carolina" },
    { code: "TN", name: "Tennessee", slug: "tennessee" },
    { code: "KY", name: "Kentucky", slug: "kentucky" },
    { code: "IN", name: "Indiana", slug: "indiana" },
    { code: "LA", name: "Louisiana", slug: "louisiana" },
    { code: "WI", name: "Wisconsin", slug: "wisconsin" }
  ]
    .map((state) => ({
      ...state,
      published: published.filter(({ entry }) => entry.state === state.slug).length
    }))
    .filter(
      (state) =>
        (state.slug !== "texas" &&
          state.slug !== "arkansas" &&
          state.slug !== "oklahoma" &&
          state.slug !== "missouri" &&
          state.slug !== "kansas" &&
          state.slug !== "alabama" &&
          state.slug !== "florida" &&
          state.slug !== "georgia" &&
          state.slug !== "south-carolina" &&
          state.slug !== "ohio" &&
          state.slug !== "illinois" &&
          state.slug !== "north-carolina" &&
          state.slug !== "tennessee" &&
          state.slug !== "kentucky" &&
          state.slug !== "indiana" &&
          state.slug !== "louisiana" &&
          state.slug !== "wisconsin") ||
        state.published > 0 ||
        coveragePreviewAllowed()
    );
  // Totals come from each live county's latest successful capture, the same rows its page shows.
  const listedPeople = published.reduce(
    (total, { liveSource }) => total + (liveSource?.recordCount ?? 0),
    0
  );
  const liveStates = new Set(published.map(({ entry }) => entry.state)).size;
  const latestCapture = published.reduce<Date | null>(
    (latest, { liveSource }) =>
      liveSource && (latest === null || liveSource.capturedAt > latest)
        ? liveSource.capturedAt
        : latest,
    null
  );
  const recentlyAdded = [...published]
    .sort((left, right) => right.entry.publishedAt.localeCompare(left.entry.publishedAt))
    .slice(0, 9);

  return (
    <main id="main-content">
      <section className="home-hero site-shell">
        <div className="home-hero__copy">
          <p className="eyebrow">Evidence before coverage</p>
          <h1>County jail rosters, clearly sourced.</h1>
          <p>
            Find a county, search its custody records, and see when the information was captured.
            Our independent directory brings together public jail data from official sources.
          </p>
          <div className="hero-proof-row" aria-label="Service principles">
            <span>
              <i aria-hidden="true" /> Official sources only
            </span>
            <span>
              <i aria-hidden="true" /> Freshness shown
            </span>
          </div>
          {latestCapture ? (
            <dl className="hero-stats" aria-label="Directory totals">
              <div>
                <dt>States</dt>
                <dd>{liveStates}</dd>
              </div>
              <div>
                <dt>Counties</dt>
                <dd>{published.length}</dd>
              </div>
              <div>
                <dt>People listed</dt>
                <dd>{numberFormat.format(listedPeople)}</dd>
              </div>
              <div>
                <dt>Last update</dt>
                <dd>
                  <time dateTime={latestCapture.toISOString()}>{updatedAgo(latestCapture)}</time>
                </dd>
              </div>
            </dl>
          ) : null}
        </div>
        <div className="home-hero__finder">
          <h2>Find a county jail roster</h2>
          <CountyFinder counties={published.map(({ entry }) => entry)} />
        </div>
      </section>

      <section
        className="home-section home-directory site-shell"
        aria-labelledby="directory-heading"
      >
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Browse by state</p>
            <h2 id="directory-heading">Find a county by geography</h2>
          </div>
          <span className="section-note">
            {stateDirectory.length} states · {published.length} public pages
          </span>
        </div>
        <div className="state-directory-grid">
          {stateDirectory.map((state) => (
            <Link
              className="state-directory-card"
              href={`/coverage/${state.slug}/`}
              key={state.slug}
            >
              <span className="state-directory-card__code">{state.code}</span>
              <span className="state-directory-card__copy">
                <strong>{state.name}</strong>
                <small>
                  {state.published} live county {state.published === 1 ? "roster" : "rosters"}
                </small>
              </span>
              <span className="state-directory-card__arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      {recentlyAdded.length > 0 ? (
        <section className="home-section site-shell" aria-labelledby="recently-added-heading">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">New in the directory</p>
              <h2 id="recently-added-heading">Recently added county pages</h2>
              <p className="section-lede">
                Explore the newest reviewed county pages. These dates show when a page joined the
                directory, not routine roster updates.
              </p>
            </div>
          </div>
          <div className="recent-county-grid">
            {recentlyAdded.map(({ entry, liveSource, path }) => (
              <Link href={path} key={path}>
                <strong>{entry.county} jail roster</strong>
                <span>
                  {entry.stateName} · Added{" "}
                  {new Intl.DateTimeFormat("en-US", {
                    dateStyle: "long",
                    timeZone: "UTC"
                  }).format(new Date(`${entry.publishedAt}T00:00:00Z`))}
                </span>
                {liveSource ? (
                  <small>
                    {liveSource.recordCount} visible{" "}
                    {liveSource.recordCount === 1 ? "record" : "records"}
                  </small>
                ) : null}
              </Link>
            ))}
          </div>
          <Link className="section-text-link" href="/coverage/">
            Browse all counties A–Z <span aria-hidden="true">→</span>
          </Link>
        </section>
      ) : null}

      {featuredGuides.length > 0 ? (
        <section className="home-section site-shell" aria-labelledby="home-guides-heading">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Guides</p>
              <h2 id="home-guides-heading">Featured guides</h2>
              <p className="section-lede">
                What to do after someone is arrested, written from official sources and dated.
              </p>
            </div>
            <Link className="section-link" href="/guides/">
              All guides
            </Link>
          </div>
          <div className="feature-definition-grid home-guides">
            {featuredGuides.map((guide) => (
              <article key={guide.slug}>
                <h3>
                  <Link href={guidePath(guide.slug)}>{guide.title}</Link>
                </h3>
                <p>{guide.description}</p>
              </article>
            ))}
          </div>
          <div className="home-guides__more">
            <div>
              <h3>Questions people ask first</h3>
              <ul>
                {popularQuestions.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.question}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Recently reviewed guides</h3>
              <ul>
                {recentGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link href={guidePath(guide.slug)}>{guide.title}</Link>{" "}
                    <span className="home-guides__date">
                      Sources read{" "}
                      <time dateTime={guide.reviewedOn}>{guideDateLabel(guide.reviewedOn)}</time>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <section className="home-section home-section--tinted">
        <div className="site-shell">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">County page coverage</p>
              <h2>What you’ll find on county pages</h2>
              <p className="section-lede">
                County pages combine available custody records with verified local context.
              </p>
            </div>
          </div>
          <div className="feature-definition-grid">
            <article>
              <h3>Custody records</h3>
              <p>Search the latest approved current-custody snapshot from the official source.</p>
            </article>
            <article>
              <h3>Verified local guidance</h3>
              <p>
                Review source-backed contact, visitation, money, communication, and court guidance
                when it has been published officially.
              </p>
            </article>
            <article>
              <h3>Clear coverage and status</h3>
              <p>
                See whether a page is live, when it was captured, and how many records are visible.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="home-section site-shell" aria-labelledby="terminology-heading">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Roster terminology</p>
            <h2 id="terminology-heading">Understanding jail records</h2>
            <p className="section-lede">
              Labels and available information vary by county system. These terms describe different
              kinds of custody information. For the lines on a single entry, see{" "}
              <Link href="/guides/how-to-read-a-jail-roster/">how to read a jail roster</Link> and
              the <Link href="/charge-terms/">charge terms glossary</Link>.
            </p>
          </div>
        </div>
        <dl className="terminology-grid">
          <div>
            <dt>Current jail roster</dt>
            <dd>People listed in current local custody in the latest available source data.</dd>
          </div>
          <div>
            <dt>Recent bookings</dt>
            <dd>Recent intake activity that may not represent everyone currently in custody.</dd>
          </div>
          <div>
            <dt>Inmate search</dt>
            <dd>A lookup interface whose search fields and record details vary by county.</dd>
          </div>
          <div>
            <dt>State corrections search</dt>
            <dd>
              State correctional custody or supervision; it is not a county jail roster. See{" "}
              <Link href="/guides/county-jail-vs-state-prison/">
                county jail, state prison, and federal custody
              </Link>
              .
            </dd>
          </div>
        </dl>
      </section>

      <section className="home-section site-shell home-important">
        <Alert heading="Important" tone="warning">
          A jail roster is a custody record, not a court docket. Custody status, charges, bond
          information, and release details can change; confirm time-sensitive information with the
          appropriate jail or court.
        </Alert>
      </section>

      <section className="home-section site-shell faq-section" aria-labelledby="home-faq-heading">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Common questions</p>
            <h2 id="home-faq-heading">County jail directory FAQ</h2>
          </div>
        </div>
        <FaqList items={homeFaqItems} />
      </section>

      {prototypeAvailable ? (
        <section className="site-shell phase-banner" aria-labelledby="phase-banner-title">
          <Alert heading="Phase 1 demonstration — synthetic data only" tone="warning">
            <p id="phase-banner-title">
              The Scott County vertical slice uses fictional records and no live source. It is
              blocked from production, excluded from the sitemap, and is not current custody
              information.
            </p>
          </Alert>
        </section>
      ) : null}

      <section className="home-section home-section--tinted">
        <div className="site-shell">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">How confidence is earned</p>
              <h2>How JailAtlas verifies information</h2>
              <p className="section-lede">
                Rosters and written guides are checked in different ways. The{" "}
                <Link href="/methodology/">methodology</Link> covers the data and the{" "}
                <Link href="/editorial-policy/">editorial policy</Link> covers the text.
              </p>
            </div>
          </div>
          <ol className="confidence-steps">
            <li>
              <span>01</span>
              <h3>Official relationship</h3>
              <p>
                Documentary evidence must connect the roster to a county, sheriff, jail, detention
                authority, or its explicitly linked vendor.
              </p>
            </li>
            <li>
              <span>02</span>
              <h3>Fetch and interpretation</h3>
              <p>
                A valid empty roster, a request failure, a parser failure, and stale data are never
                collapsed into the same message.
              </p>
            </li>
            <li>
              <span>03</span>
              <h3>Publication review</h3>
              <p>
                Contacts, scope, field provenance, local guidance, fixtures, and regression tests
                are checked before a county can appear publicly.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="home-section site-shell action-pair" aria-labelledby="trust-heading">
        <div>
          <p className="eyebrow">Traceable by design</p>
          <h2 id="trust-heading">Inspect the method or flag a concern</h2>
          <p>
            Read the publication gates, freshness rules, automation boundaries, and correction
            process without opening a roster.
          </p>
        </div>
        <div className="button-row">
          <LinkButton href="/methodology/">Read the methodology</LinkButton>
          <LinkButton href="/corrections/" variant="secondary">
            Report a concern
          </LinkButton>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": absoluteUrl("/#page"),
          url: absoluteUrl("/"),
          name: "County Jail Rosters by State",
          description:
            "Search county jail rosters with booking details, source-listed charges, and capture times.",
          isPartOf: { "@id": absoluteUrl("/#website") }
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": absoluteUrl("/#faq"),
          mainEntity: homeFaqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer }
          }))
        }}
      />
    </main>
  );
}
