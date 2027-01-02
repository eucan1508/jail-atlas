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

// Cached until the purge right after each roster refresh, so visits never wake the database (see
// app/api/revalidate/route.ts), so crawlers do not render the page on every request.
export const revalidate = false;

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
  const publishedSouthCarolina = published.filter(({ entry }) => entry.state === "south-carolina");
  const showSouthCarolina = publishedSouthCarolina.length > 0 || coveragePreviewAllowed();
  const publishedOhio = published.filter(({ entry }) => entry.state === "ohio");
  const showOhio = publishedOhio.length > 0 || coveragePreviewAllowed();
  const publishedIllinois = published.filter(({ entry }) => entry.state === "illinois");
  const showIllinois = publishedIllinois.length > 0 || coveragePreviewAllowed();
  const publishedNorthCarolina = published.filter(({ entry }) => entry.state === "north-carolina");
  const showNorthCarolina = publishedNorthCarolina.length > 0 || coveragePreviewAllowed();
  const publishedTennessee = published.filter(({ entry }) => entry.state === "tennessee");
  const showTennessee = publishedTennessee.length > 0 || coveragePreviewAllowed();
  const publishedKentucky = published.filter(({ entry }) => entry.state === "kentucky");
  const showKentucky = publishedKentucky.length > 0 || coveragePreviewAllowed();
  const publishedIndiana = published.filter(({ entry }) => entry.state === "indiana");
  const showIndiana = publishedIndiana.length > 0 || coveragePreviewAllowed();
  const publishedLouisiana = published.filter(({ entry }) => entry.state === "louisiana");
  const showLouisiana = publishedLouisiana.length > 0 || coveragePreviewAllowed();
  const publishedWisconsin = published.filter(({ entry }) => entry.state === "wisconsin");
  const showWisconsin = publishedWisconsin.length > 0 || coveragePreviewAllowed();
  const stateCount =
    2 +
    (showTexas ? 1 : 0) +
    (showArkansas ? 1 : 0) +
    (showOklahoma ? 1 : 0) +
    (showMissouri ? 1 : 0) +
    (showKansas ? 1 : 0) +
    (showAlabama ? 1 : 0) +
    (showFlorida ? 1 : 0) +
    (showGeorgia ? 1 : 0) +
    (showSouthCarolina ? 1 : 0) +
    (showOhio ? 1 : 0) +
    (showIllinois ? 1 : 0) +
    (showNorthCarolina ? 1 : 0) +
    (showTennessee ? 1 : 0) +
    (showKentucky ? 1 : 0) +
    (showIndiana ? 1 : 0) +
    (showLouisiana ? 1 : 0) +
    (showWisconsin ? 1 : 0);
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
          {showSouthCarolina ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedSouthCarolina.length > 0 ? "current" : "neutral"}>
                  {publishedSouthCarolina.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>South Carolina</h3>
                <p>
                  {publishedSouthCarolina.length > 0
                    ? `${publishedSouthCarolina.length} public county page${publishedSouthCarolina.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/south-carolina/">
                Explore South Carolina <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showOhio ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedOhio.length > 0 ? "current" : "neutral"}>
                  {publishedOhio.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Ohio</h3>
                <p>
                  {publishedOhio.length > 0
                    ? `${publishedOhio.length} public county page${publishedOhio.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/ohio/">
                Explore Ohio <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showIllinois ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedIllinois.length > 0 ? "current" : "neutral"}>
                  {publishedIllinois.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Illinois</h3>
                <p>
                  {publishedIllinois.length > 0
                    ? `${publishedIllinois.length} public county page${publishedIllinois.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/illinois/">
                Explore Illinois <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showNorthCarolina ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedNorthCarolina.length > 0 ? "current" : "neutral"}>
                  {publishedNorthCarolina.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>North Carolina</h3>
                <p>
                  {publishedNorthCarolina.length > 0
                    ? `${publishedNorthCarolina.length} public county page${publishedNorthCarolina.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/north-carolina/">
                Explore North Carolina <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showTennessee ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedTennessee.length > 0 ? "current" : "neutral"}>
                  {publishedTennessee.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Tennessee</h3>
                <p>
                  {publishedTennessee.length > 0
                    ? `${publishedTennessee.length} public county page${publishedTennessee.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/tennessee/">
                Explore Tennessee <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showKentucky ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedKentucky.length > 0 ? "current" : "neutral"}>
                  {publishedKentucky.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Kentucky</h3>
                <p>
                  {publishedKentucky.length > 0
                    ? `${publishedKentucky.length} public county page${publishedKentucky.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/kentucky/">
                Explore Kentucky <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showIndiana ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedIndiana.length > 0 ? "current" : "neutral"}>
                  {publishedIndiana.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Indiana</h3>
                <p>
                  {publishedIndiana.length > 0
                    ? `${publishedIndiana.length} public county page${publishedIndiana.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/indiana/">
                Explore Indiana <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showLouisiana ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedLouisiana.length > 0 ? "current" : "neutral"}>
                  {publishedLouisiana.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Louisiana</h3>
                <p>
                  {publishedLouisiana.length > 0
                    ? `${publishedLouisiana.length} public county page${publishedLouisiana.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/louisiana/">
                Explore Louisiana <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}
          {showWisconsin ? (
            <div className="surface-card coverage-state-row">
              <div>
                <StatusPill tone={publishedWisconsin.length > 0 ? "current" : "neutral"}>
                  {publishedWisconsin.length > 0 ? "Active coverage" : "Under review"}
                </StatusPill>
                <h3>Wisconsin</h3>
                <p>
                  {publishedWisconsin.length > 0
                    ? `${publishedWisconsin.length} public county page${publishedWisconsin.length === 1 ? " is" : "s are"} available.`
                    : "County pages are prepared for source and publication review."}
                </p>
              </div>
              <Link className="coverage-state-row__link" href="/coverage/wisconsin/">
                Explore Wisconsin <span aria-hidden="true">↗</span>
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
          work, field provenance and retention are known, contacts are checked, and a publication
          review is recorded. Health and freshness can change after publication, so county pages
          show those states separately.
        </p>
        <p>
          <Link href="/source-policy/">Read the complete source policy</Link>.
        </p>
      </section>

      <section className="content-section prose" aria-labelledby="page-contents-heading">
        <h2 id="page-contents-heading">What every county page includes</h2>
        <p>
          Each county page shows the people the county&apos;s official roster lists as in custody,
          with the charges, warrants, or holds it prints, and the time of the last complete read.
          Rosters are refreshed twice a day. Under the list is a guide to that jail taken from the
          sheriff&apos;s or county&apos;s own pages: the address and phone number, how visits are
          booked, how to send money, how mail and calls work, and what the official site says about
          bond. Each part names the official page it comes from.
        </p>
        <p>
          Charge text keeps the statute number the jail prints. The{" "}
          <Link href="/charge-terms/">charge glossary</Link> explains common abbreviations, and each
          state has its own guide, such as the <Link href="/charge-terms/texas/">Texas guide</Link>,
          to its offense levels and statute numbers.
        </p>
      </section>

      <section className="content-section prose" aria-labelledby="missing-heading">
        <h2 id="missing-heading">Why a county may be missing</h2>
        <p>
          Many counties do not publish a roster that can be shown fairly. Some offer only a name
          search, so a full list cannot be read without guessing names. Some put the list behind a
          CAPTCHA or block automated visits, some cut charge text short or leave most charges blank,
          and a few forbid reuse of the data. Jail Atlas leaves those counties out instead of
          working around the restriction or showing an incomplete list.
        </p>
        <p>
          A county can also drop out for a while. If its roster has not been read successfully for
          more than 40 hours, because the county site is down for maintenance or its format changed,
          the page stops listing people until a fresh copy is available. The jail&apos;s contacts
          and guide stay up in the meantime.
        </p>
        <p>
          If your county publishes a full roster that is not listed here, the{" "}
          <Link href="/contact/">contact page</Link> explains how to suggest it.
        </p>
      </section>
    </main>
  );
}
