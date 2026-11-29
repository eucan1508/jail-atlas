import Link from "next/link";
import { StatusPill } from "@jail-atlas/ui";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/page-intro";
import { getPublishedCountyCoverage } from "@/lib/published-coverage";
import { coveragePreviewAllowed } from "@/lib/coverage-catalog";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  path: "/coverage/",
  title: "County Jail Roster Coverage",
  description:
    "Browse JailAtlas county jail roster coverage by state and open published county pages."
});

// Cached on the CDN for 10 minutes and purged right after each roster refresh (see
// app/api/revalidate/route.ts), so crawlers do not render the page on every request.
export const revalidate = 600;

export default async function CoveragePage() {
  const published = await getPublishedCountyCoverage();
  const publishedIowa = published.filter(({ entry }) => entry.state === "iowa");
  const publishedMinnesota = published.filter(({ entry }) => entry.state === "minnesota");
  const publishedTexas = published.filter(({ entry }) => entry.state === "texas");
  const showTexas = publishedTexas.length > 0 || coveragePreviewAllowed();
  const publishedArkansas = published.filter(({ entry }) => entry.state === "arkansas");
  const showArkansas = publishedArkansas.length > 0 || coveragePreviewAllowed();
  const publishedOklahoma = published.filter(({ entry }) => entry.state === "oklahoma");
  const showOklahoma = publishedOklahoma.length > 0 || coveragePreviewAllowed();
  const publishedMissouri = published.filter(({ entry }) => entry.state === "missouri");
  const showMissouri = publishedMissouri.length > 0 || coveragePreviewAllowed();
  const publishedKansas = published.filter(({ entry }) => entry.state === "kansas");
  const showKansas = publishedKansas.length > 0 || coveragePreviewAllowed();
  const publishedAlabama = published.filter(({ entry }) => entry.state === "alabama");
  const showAlabama = publishedAlabama.length > 0 || coveragePreviewAllowed();
  const publishedFlorida = published.filter(({ entry }) => entry.state === "florida");
  const showFlorida = publishedFlorida.length > 0 || coveragePreviewAllowed();
  const publishedGeorgia = published.filter(({ entry }) => entry.state === "georgia");
  const showGeorgia = publishedGeorgia.length > 0 || coveragePreviewAllowed();
  const stateCount =
    2 + (showTexas ? 1 : 0) + (showArkansas ? 1 : 0) + (showOklahoma ? 1 : 0) + (showMissouri ? 1 : 0) +
    (showKansas ? 1 : 0) +
    (showAlabama ? 1 : 0) +
    (showFlorida ? 1 : 0) +
    (showGeorgia ? 1 : 0);
  const iowaPublished = publishedIowa.length > 0;

  return (
    <main id="main-content" className="page-main site-shell coverage-page">
      <Breadcrumbs
        currentPath="/coverage/"
        items={[{ href: "/", label: "Home" }, { label: "Coverage" }]}
      />
      <div className="coverage-hero">
        <PageIntro
          eyebrow="Browse by state"
          title="County jail roster coverage"
          summary={
            <p>
              Choose a state to find available county jail rosters and search custody records by
              county.
            </p>
          }
        />
        <div className="coverage-hero__signal" aria-label="Coverage summary">
          <span className="coverage-hero__signal-label">CURRENT SCOPE</span>
          <strong>{published.length}</strong>
          <span>public county pages</span>
          <div className="coverage-hero__meter" aria-hidden="true">
            <span style={{ width: `${Math.min(published.length * 16.66, 100)}%` }} />
          </div>
          <small>
            {published.length > 0
              ? "Cleared for public display"
              : "No county page has cleared review yet"}
          </small>
        </div>
      </div>

      <section className="content-section" aria-labelledby="scope-heading">
        <div className="section-kicker-row">
          <div>
            <p className="eyebrow">Approved geography</p>
            <h2 id="scope-heading">Where the evidence is live</h2>
          </div>
          <span className="section-index">01 / {String(stateCount).padStart(2, "0")}</span>
        </div>
        <div className="coverage-grid">
          <div className="surface-card coverage-state-row">
            <div>
              <StatusPill tone={iowaPublished ? "current" : "neutral"}>
                {iowaPublished ? "Active coverage" : "Coming soon"}
              </StatusPill>
              <h3>Iowa</h3>
              <p>
                {iowaPublished
                  ? `${publishedIowa.length} public county page${publishedIowa.length === 1 ? " is" : "s are"} available.`
                  : "Public county pages are being prepared."}
              </p>
            </div>
            <Link className="coverage-state-row__link" href="/coverage/iowa/">
              Explore Iowa <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="surface-card coverage-state-row">
            <div>
              <StatusPill tone={publishedMinnesota.length > 0 ? "current" : "neutral"}>
                {publishedMinnesota.length > 0 ? "Active coverage" : "Coming soon"}
              </StatusPill>
              <h3>Minnesota</h3>
              <p>
                {publishedMinnesota.length > 0
                  ? `${publishedMinnesota.length} public county page${publishedMinnesota.length === 1 ? " is" : "s are"} available.`
                  : "Public county pages are being prepared."}
              </p>
            </div>
            <Link className="coverage-state-row__link" href="/coverage/minnesota/">
              Explore Minnesota <span aria-hidden="true">↗</span>
            </Link>
          </div>
          {showTexas ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedTexas.length > 0 ? "current" : "neutral"}>
                  {publishedTexas.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Texas</h3>
                <p>
                  {publishedTexas.length > 0
                    ? `${publishedTexas.length} public county page${publishedTexas.length === 1 ? " is" : "s are"} available.`
                    : "Milam County is prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/texas/">
                Explore Texas <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showArkansas ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedArkansas.length > 0 ? "current" : "neutral"}>
                  {publishedArkansas.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Arkansas</h3>
                <p>
                  {publishedArkansas.length > 0
                    ? `${publishedArkansas.length} public county page${publishedArkansas.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/arkansas/">
                Explore Arkansas <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showOklahoma ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedOklahoma.length > 0 ? "current" : "neutral"}>
                  {publishedOklahoma.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Oklahoma</h3>
                <p>
                  {publishedOklahoma.length > 0
                    ? `${publishedOklahoma.length} public county page${publishedOklahoma.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/oklahoma/">
                Explore Oklahoma <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showMissouri ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedMissouri.length > 0 ? "current" : "neutral"}>
                  {publishedMissouri.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Missouri</h3>
                <p>
                  {publishedMissouri.length > 0
                    ? `${publishedMissouri.length} public county page${publishedMissouri.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/missouri/">
                Explore Missouri <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showKansas ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedKansas.length > 0 ? "current" : "neutral"}>
                  {publishedKansas.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Kansas</h3>
                <p>
                  {publishedKansas.length > 0
                    ? `${publishedKansas.length} public county page${publishedKansas.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/kansas/">
                Explore Kansas <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showAlabama ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedAlabama.length > 0 ? "current" : "neutral"}>
                  {publishedAlabama.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Alabama</h3>
                <p>
                  {publishedAlabama.length > 0
                    ? `${publishedAlabama.length} public county page${publishedAlabama.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/alabama/">
                Explore Alabama <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showFlorida ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedFlorida.length > 0 ? "current" : "neutral"}>
                  {publishedFlorida.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Florida</h3>
                <p>
                  {publishedFlorida.length > 0
                    ? `${publishedFlorida.length} public county page${publishedFlorida.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/florida/">
                Explore Florida <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showGeorgia ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedGeorgia.length > 0 ? "current" : "neutral"}>
                  {publishedGeorgia.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Georgia</h3>
                <p>
                  {publishedGeorgia.length > 0
                    ? `${publishedGeorgia.length} public county page${publishedGeorgia.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/georgia/">
                Explore Georgia <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <section className="content-section prose" aria-labelledby="verified-heading">
        <h2 id="verified-heading">What “verified” means</h2>
        <p>
          Verified does not mean that this publisher is the official source. It means the official
          institution-to-roster relationship is documented, a live fetch and source-specific parser
          work, field provenance and retention are known, contacts are checked, and a human review
          is recorded. Health and freshness can change after publication, so county pages show those
          states separately.
        </p>
        <p>
          <Link href="/source-policy/">Read the complete source policy</Link>.
        </p>
      </section>
    </main>
  );
}
