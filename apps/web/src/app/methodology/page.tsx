import { TrustPage } from "@/components/trust-page";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  path: "/methodology/",
  title: "How We Verify Jail Rosters",
  description:
    "See how JailAtlas checks official jail sources, processes custody records, and distinguishes successful updates from empty, stale, or unavailable data."
});

export default function MethodologyPage() {
  return (
    <TrustPage
      eyebrow="Evidence and freshness"
      path="/methodology/"
      title="How we verify county jail rosters"
      summary="Before a county roster appears here, the source is confirmed as official, the copy is tested against it, and the page shows how old the copy is."
      sections={[
        {
          heading: "1. Establish the official relationship",
          paragraphs: [
            "An official county, sheriff, jail, detention authority, or public detention authority must operate the roster or explicitly authorize its vendor. A vendor domain by itself is not evidence. Each source file records the institution, the roster endpoint, the relationship evidence, and a plain-language description of what the evidence demonstrates.",
            "Search snippets, directories, aggregators, marketing sites, and vendor discovery pages are not factual evidence. Access controls and technical protections are never bypassed."
          ]
        },
        {
          heading: "2. Test the source-specific ingestion path",
          paragraphs: [
            "Each approved source receives its own adapter. The adapter fetches only allowlisted endpoints, validates the external response, parses source fields, normalizes known concepts, runs a health check, interprets a valid empty response, and classifies failures. Recorded fixtures and regression tests must cover the behaviors the source was approved for.",
            "The web application never fetches or parses an external roster during a visitor request. A separate worker writes validated snapshots to PostgreSQL; the web application reads those validated records. Code deployment and data refresh are independent."
          ],
          bullets: [
            "A successful source response with zero current records is a valid empty roster.",
            "A network, timeout, HTTP, or access failure is a source request failure.",
            "A structurally successful response that violates the approved parser contract is a parser failure.",
            "A previously successful snapshot older than its approved threshold is stale data, not a new empty result."
          ]
        },
        {
          heading: "3. Preserve meaning during normalization",
          paragraphs: [
            "Current custody, recent release, historical booking, and arrest-report scopes remain distinct. A booking can retain multiple source-listed charges; those arrays are never flattened into an ambiguous sentence. Booking identifiers are retained only when the source identifies them that way.",
            "Every displayed field is mapped to a source field, a documented derivation, or an editorial evidence record. Unsupported fields are omitted rather than guessed. Source text is sanitized for safe display without silently rewriting its factual meaning."
          ]
        },
        {
          heading: "4. Measure health, freshness, and review separately",
          paragraphs: [
            "Last checked is when the worker most recently attempted the source. Last successful fetch is when a response passed validation and parsing. Last verified is when the official relationship or factual item was last rechecked, by the site owner or by an AI tool working under the owner's rules. Editorial review is when the county publication package was approved. These timestamps are shown only for events that actually occurred.",
            "Freshness is the elapsed time since the last successful source result compared with a source-specific threshold. A healthy fetch can still yield a valid empty roster. A stale snapshot can remain visible with a warning only when the approved display policy permits it; a failure is never presented as evidence that nobody is in custody."
          ]
        },
        {
          heading: "5. Complete a publication review",
          paragraphs: [
            "The review confirms the source relationship, source health, parser fixtures, empty and failure states, field provenance, contact evidence, custody and retention scope, county-specific usefulness, accessibility checks, and correction path. The review record identifies the decision and its time. The site has no editorial staff; it is run by its owner with AI tools.",
            "Automation can fetch, validate, parse, normalize, compare timestamps, and raise health alerts. Those steps cannot approve a county, infer absent legal meaning, or certify a contact. Approval is a separate recorded decision, made under the source rules the site owner has set; the checks behind it are carried out with AI assistance and are not a legal or expert review."
          ]
        },
        {
          heading: "6. How to read a county roster page",
          paragraphs: [
            "The search on a county page covers the whole current snapshot, not only the rows on screen. Names appear as the official source publishes them; where the source gives a booking number, use it to tell similar names apart. A name that does not appear may mean the person is not in that snapshot, is recorded under a different spelling, or was booked after the capture time shown on the page.",
            "A jail roster is a custody record, not a court docket or proof of guilt. Charges keep the source's own wording and labels and are never turned into an outcome. For filings, hearings, dispositions, and current bail decisions, use the court that handles the case.",
            "To report a display or source problem, use the corrections page. Changes to the official record itself have to go to the agency that publishes the roster."
          ],
          bullets: [
            "Visits: confirm the day, time, ID, age, and dress rules with the facility before traveling.",
            "Money: send funds only by a method the county publishes, and check fees and limits first.",
            "Mail and phone: check the required identifier, prohibited items, and provider rates.",
            "Bail: confirm the amount, accepted payment, and where to pay before going to the jail."
          ]
        }
      ]}
    />
  );
}
