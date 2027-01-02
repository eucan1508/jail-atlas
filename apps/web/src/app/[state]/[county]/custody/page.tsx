import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Alert, LinkButton, StatusPill } from "@jail-atlas/ui";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CountyGuide } from "@/components/county-guide";
import { JsonLd } from "@/components/json-ld";
import { RosterExplorer } from "@/components/roster-explorer";
import { StaleRosterGuard } from "@/components/stale-roster-guard";
import {
  findCountyCoverage,
  coveragePreviewAllowed,
  countyCoveragePath
} from "@/lib/coverage-catalog";
import { absoluteUrl, createPageMetadata } from "@/lib/site";
import { readEnvironment } from "@/lib/env";
import { findCountyGuide, type CountyGuideProfile } from "@/lib/county-guides";
import { findJailGuide, jailGuidePath } from "@/lib/jail-guides";
import { countyAnswerSummary, reviewedDateIso } from "@/lib/county-summary";
import { countySearchDescription, countySearchTitle } from "@/lib/county-search-snippet";
import type { CountyCoverageBrief } from "@/lib/coverage-catalog";
import { getCountyRosterStatus, getLiveRosterPage, maximumSnapshotAgeMs } from "@/lib/live-roster";
import { getPublishedCountyCoverage } from "@/lib/published-coverage";
import { isIndexableRosterStatus } from "@/lib/roster-indexing";

type CountyPageParams = { state: string; county: string };

// Each county page is rendered on its first visit and cached until the roster refresh workflow
// purges every cached page right after it writes new snapshots, so visitors and crawlers never
// wake the database between refreshes (Neon's free plan limits monthly compute time). An operator
// purge does the same after a record is removed, so no removed person stays cached. A cached list
// that outlives its freshness window is hidden in the browser by StaleRosterGuard.
export const revalidate = false;

export function generateStaticParams(): CountyPageParams[] {
  return [];
}

function countyArticle({
  entry,
  path,
  profile,
  summary,
  capturedAt
}: {
  entry: CountyCoverageBrief;
  path: string;
  profile: CountyGuideProfile | undefined;
  summary: string | null;
  capturedAt: Date | null;
}) {
  const reviewed = profile ? reviewedDateIso(profile.reviewedAt) : null;
  const modified = [capturedAt?.toISOString(), reviewed].filter(Boolean).sort().at(-1);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": absoluteUrl(`${path}#page`),
    url: absoluteUrl(path),
    headline: entry.h1,
    description: summary ?? entry.description,
    articleBody: entry.article,
    datePublished: entry.publishedAt,
    ...(modified ? { dateModified: modified } : {}),
    author: { "@id": absoluteUrl("/#publisher") },
    publisher: { "@id": absoluteUrl("/#publisher") },
    isPartOf: { "@id": absoluteUrl("/#website") },
    ...(profile
      ? {
          about: {
            "@type": "Place",
            name: profile.facilityName,
            address: profile.address,
            telephone: profile.phone
          }
        }
      : {})
  };
}

export async function generateMetadata({
  params
}: {
  params: Promise<CountyPageParams>;
}): Promise<Metadata> {
  const { state, county } = await params;
  const entry = findCountyCoverage(state, county);
  if (!entry) return { title: "County custody information" };
  const rosterStatus =
    readEnvironment().DATA_MODE === "official" ? await getCountyRosterStatus(entry) : null;
  const title = countySearchTitle(entry);
  const metadata = createPageMetadata({
    path: countyCoveragePath(entry),
    title,
    description: countySearchDescription({
      entry,
      profile: findCountyGuide(entry.state, entry.slug),
      recordCount: rosterStatus?.kind === "live" ? rosterStatus.source.recordCount : null
    }),
    index: isIndexableRosterStatus(rosterStatus),
    // A paused or empty county stays out of the index, but its guide links still count.
    follow: true
  });
  // County pages use a complete, search-focused title. Use an absolute title
  // here so the root layout's generic site-name suffix is not duplicated.
  return { ...metadata, title: { absolute: title } };
}

export default async function CountyCustodyBriefPage({
  params
}: {
  params: Promise<CountyPageParams>;
}) {
  const { state, county } = await params;
  const entry = findCountyCoverage(state, county);
  if (!entry) notFound();

  const rosterStatus =
    readEnvironment().DATA_MODE === "official" ? await getCountyRosterStatus(entry) : null;
  const liveSource = rosterStatus?.kind === "live" ? rosterStatus.source : null;
  if (!rosterStatus && !coveragePreviewAllowed()) notFound();

  const path = countyCoveragePath(entry);
  const rosterHeld = rosterStatus?.kind === "paused" || rosterStatus?.kind === "unavailable";
  const pausedProfile = rosterHeld ? findCountyGuide(entry.state, entry.slug) : undefined;
  if (rosterHeld && pausedProfile) {
    const stateCoverage = await getPublishedCountyCoverage(entry.state);
    return (
      <main id="main-content" className="page-main site-shell county-page county-page--live">
        <Breadcrumbs
          currentPath={path}
          items={[
            { href: "/", label: "Home" },
            { href: "/coverage/", label: "Coverage" },
            { href: `/coverage/${entry.state}/`, label: entry.stateName },
            { label: entry.county }
          ]}
        />
        <header className="county-live-header">
          <div className="county-live-header__copy">
            <p className="eyebrow">
              {entry.stateName} · {entry.county}
            </p>
            <h1>{entry.h1}</h1>
            <p>{entry.description}</p>
            {findJailGuide(entry.state, entry.slug) ? (
              <p className="county-live-header__guide">
                <Link href={jailGuidePath(entry.state, entry.slug)}>
                  Full guide to visits, mail, money, and bail at {pausedProfile.facilityName}
                </Link>
              </p>
            ) : null}
          </div>
        </header>
        <section className="content-section roster-section" aria-labelledby="roster-heading">
          <h2 id="roster-heading">Who is currently held at {pausedProfile.facilityName}?</h2>
          <Alert heading="Roster temporarily unavailable" tone="warning">
            {rosterStatus?.kind === "unavailable"
              ? `The ${entry.county} roster cannot be loaded right now. It returns here once the service is back.`
              : `The official ${entry.county} roster could not be refreshed recently, so JailAtlas is not showing the last list it captured. It returns here after the next successful refresh.`}{" "}
            To confirm whether someone is held now, call {pausedProfile.facilityName} at{" "}
            {pausedProfile.phone}.
          </Alert>
        </section>
        <CountyGuide
          capturedAt={null}
          entry={entry}
          recordCount={null}
          related={stateCoverage.filter(({ entry: county }) => county.slug !== entry.slug)}
          rosterPaused
        />
        <JsonLd
          data={countyArticle({
            entry,
            path,
            profile: pausedProfile,
            summary: null,
            capturedAt: null
          })}
        />
      </main>
    );
  }
  // Every published county has a guide; without one a paused page would have nothing to show.
  if (rosterHeld) notFound();
  if (liveSource) {
    const [initialPage, stateCoverage] = await Promise.all([
      getLiveRosterPage({
        sourceId: liveSource.sourceId,
        snapshotId: liveSource.snapshotId
      }),
      getPublishedCountyCoverage(entry.state)
    ]);
    const capturedAt = liveSource.capturedAt;
    const profile = findCountyGuide(entry.state, entry.slug);
    const summary = profile
      ? countyAnswerSummary({ entry, profile, recordCount: initialPage.total, capturedAt })
      : null;
    const reviewedIso = profile ? reviewedDateIso(profile.reviewedAt) : null;
    return (
      <main id="main-content" className="page-main site-shell county-page county-page--live">
        <Breadcrumbs
          currentPath={path}
          items={[
            { href: "/", label: "Home" },
            { href: "/coverage/", label: "Coverage" },
            { href: `/coverage/${entry.state}/`, label: entry.stateName },
            { label: entry.county }
          ]}
        />
        <header className="county-live-header">
          <div className="county-live-header__copy">
            <p className="eyebrow">
              {entry.stateName} · {entry.county}
            </p>
            <h1>{entry.h1}</h1>
            <p>{summary ?? entry.description}</p>
            <p className="county-live-header__dates">
              Roster updated{" "}
              <time dateTime={capturedAt.toISOString()}>
                {capturedAt.toLocaleDateString("en-US", {
                  dateStyle: "long",
                  timeZone: "America/Chicago"
                })}
              </time>
              {profile ? (
                <>
                  {" "}
                  · Facility details reviewed{" "}
                  {reviewedIso ? (
                    <time dateTime={reviewedIso}>{profile.reviewedAt}</time>
                  ) : (
                    profile.reviewedAt
                  )}
                </>
              ) : null}
            </p>
            {findJailGuide(entry.state, entry.slug) ? (
              <p className="county-live-header__guide">
                <Link href={jailGuidePath(entry.state, entry.slug)}>
                  Full guide to visits, mail, money, and bail at{" "}
                  {profile?.facilityName ?? `the ${entry.county} jail`}
                </Link>
              </p>
            ) : null}
          </div>
        </header>
        <section className="content-section roster-section" aria-labelledby="roster-heading">
          <div className="section-heading-row">
            <div>
              <h2 id="roster-heading">
                Who is currently held at {profile?.facilityName ?? `the ${entry.county} jail`}?
              </h2>
              <p>
                Last successful fetch:{" "}
                {capturedAt.toLocaleString("en-US", {
                  timeZone: "America/Chicago",
                  timeZoneName: "short"
                })}
                .
              </p>
              <p>
                Short notes under each charge explain abbreviations and statute numbers.{" "}
                <Link href={`/charge-terms/${entry.state}/`}>
                  {entry.stateName} charge terms explained
                </Link>
                .
              </p>
            </div>
          </div>
          <StaleRosterGuard
            capturedAt={capturedAt.toISOString()}
            maximumAgeMs={maximumSnapshotAgeMs}
            county={entry.county}
            facilityName={profile?.facilityName ?? `the ${entry.county} jail`}
            phone={profile?.phone ?? null}
          >
            <RosterExplorer
              official
              initialCursor={initialPage.nextCursor}
              initialRecords={initialPage.records}
              sourceId={liveSource.sourceId}
              snapshotId={liveSource.snapshotId}
              total={initialPage.total}
            />
          </StaleRosterGuard>
        </section>
        <CountyGuide
          capturedAt={capturedAt}
          entry={entry}
          recordCount={initialPage.total}
          related={stateCoverage.filter(({ entry: county }) => county.slug !== entry.slug)}
        />
        <JsonLd data={countyArticle({ entry, path, profile, summary, capturedAt })} />
      </main>
    );
  }

  return (
    <main id="main-content" className="page-main site-shell county-page county-page--preview">
      <Breadcrumbs
        currentPath={path}
        items={[
          { href: "/", label: "Home" },
          { href: "/coverage/", label: "Coverage" },
          { href: `/coverage/${entry.state}/`, label: entry.stateName },
          { label: entry.county }
        ]}
      />

      <header className="page-intro">
        <p className="eyebrow">
          {entry.stateName} · {entry.county}
        </p>
        <h1>{entry.h1}</h1>
        <p>{entry.description}</p>
      </header>

      <Alert heading="County page brief — source audit pending" tone="warning">
        This preview contains the approved editorial brief and source record only. It does not show
        live custody records and is excluded from indexing until the source adapter and publication
        review are complete.
      </Alert>

      <section className="content-section prose" aria-labelledby="article-heading">
        <StatusPill tone="stale">Audit pending</StatusPill>
        <h2 id="article-heading">About this {entry.county} page</h2>
        <p>{entry.article}</p>
        <p>
          The finished page will include a visible H1, canonical title and description, current
          source timestamp, source-labeled fields, county-specific contact guidance, correction
          flow, and structured data. It will not infer charges, release, or court outcomes.
        </p>
      </section>

      <section className="content-section" aria-labelledby="source-heading">
        <h2 id="source-heading">Source record</h2>
        <p>
          {entry.officialSourceLabel} is the approved public source used for the records shown on
          this page. The source address is retained for verification and ingestion; this page keeps
          the public experience focused on the county information itself.
        </p>
        <dl className="definition-list source-definition-list">
          <div>
            <dt>County</dt>
            <dd>
              {entry.county}, {entry.stateName}
            </dd>
          </div>
          <div>
            <dt>Seat city</dt>
            <dd>{entry.seatCity}</dd>
          </div>
          <div>
            <dt>Source status</dt>
            <dd>Audit pending</dd>
          </div>
          <div>
            <dt>Roster publication</dt>
            <dd>Blocked until review</dd>
          </div>
        </dl>
      </section>

      <section className="content-section action-pair">
        <div>
          <h2>What happens next</h2>
          <p>
            We will verify the source relationship, exact fields, freshness threshold, retention
            rule, and parser behavior before this county can appear in the production sitemap.
          </p>
        </div>
        <div className="button-row">
          <LinkButton href={`/coverage/${entry.state}/`}>View state coverage</LinkButton>
          <LinkButton href="/corrections/" variant="secondary">
            Correction process
          </LinkButton>
        </div>
      </section>

      {findCountyGuide(entry.state, entry.slug) ? (
        <CountyGuide capturedAt={null} entry={entry} recordCount={null} related={[]} />
      ) : null}

      <JsonLd
        data={countyArticle({
          entry,
          path,
          profile: findCountyGuide(entry.state, entry.slug),
          summary: null,
          capturedAt: null
        })}
      />
    </main>
  );
}
