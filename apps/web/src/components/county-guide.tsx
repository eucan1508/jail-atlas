import Link from "next/link";
import { FaqList } from "./faq-list";
import { JsonLd } from "./json-ld";
import type { CountyCoverageBrief } from "@/lib/coverage-catalog";
import { findCountyGuide, type CountyGuideProfile } from "@/lib/county-guides";
import { findCountyCourts } from "@/lib/county-courts";
import { guidanceQuestion, reviewedDateIso } from "@/lib/county-summary";
import { findGuide, guidePath } from "@/lib/guides";
import type { PublishedCountyCoverage } from "@/lib/published-coverage";
import { absoluteUrl } from "@/lib/site";

function sectionAnchor(index: number): string {
  return `guidance-${index + 1}`;
}

type StepLink = Readonly<{ href: string; label: string }>;
type FirstStep = Readonly<{
  title: string;
  body?: string;
  link?: StepLink;
  guide?: StepLink | undefined;
}>;

/**
 * The first things a family usually needs after an arrest, in order. Each step points to this
 * county's verified guidance further down and to the general guide on the subject. The steps add
 * no facts of their own, and they carry no explanatory text that would repeat on every county.
 */
function firstSteps({
  profile,
  rosterPublished,
  capturedLabel
}: {
  profile: CountyGuideProfile;
  rosterPublished: boolean;
  capturedLabel: string | undefined;
}): FirstStep[] {
  const facility = profile.facilityName;
  const used = new Set<number>();
  const find = (pattern: RegExp) => {
    const index = profile.sections.findIndex(
      (section, position) => !used.has(position) && pattern.test(section.title)
    );
    if (index < 0) return null;
    used.add(index);
    return { href: `#${sectionAnchor(index)}`, index };
  };
  const bail = find(/bail|bond/i);
  const visit = find(/visit/i);
  const money = find(/money/i);
  const contact = find(/phone|mail|messag|communication/i);
  const guide = (slug: string, label: string): StepLink | undefined =>
    findGuide(slug) ? { href: guidePath(slug), label } : undefined;

  const steps: FirstStep[] = [
    {
      title: "Confirm where the person is held",
      body:
        rosterPublished && capturedLabel
          ? `Search the name in the roster above. Anyone booked after ${capturedLabel} will not appear yet, so call ${facility} at ${profile.phone} if you cannot find them.`
          : `Call ${facility} at ${profile.phone} and ask whether the person has been booked there.`,
      guide: guide("find-someone-in-jail", "When a name is not on the roster")
    },
    {
      title: "Write down the name as listed, the booking number, and each charge",
      guide: guide("how-to-read-a-jail-roster", "How to read a roster entry")
    }
  ];
  if (bail) {
    steps.push({
      title: "Ask about bail and the first court date",
      link: { href: bail.href, label: `Bail and court at ${facility}` },
      guide: guide("bail-vs-bond", "Bail and bond explained")
    });
  }
  if (money) {
    steps.push({
      title: "Set up money for commissary and calls",
      link: { href: money.href, label: `Sending money to ${facility}` },
      guide: guide("send-money-to-someone-in-jail", "How jail accounts work")
    });
  }
  if (contact) {
    steps.push({
      title: "Check the rules for calls and mail before sending anything",
      link: { href: contact.href, label: `Phone and mail at ${facility}` },
      guide: guide("jail-phone-calls", "How jail phone calls work")
    });
  }
  if (visit) {
    steps.push({
      title: "Plan a visit",
      link: { href: visit.href, label: `Visiting ${facility}` },
      guide: guide("jail-visitation", "How jail visits work")
    });
  }
  return steps;
}

export function CountyGuide({
  entry,
  capturedAt,
  recordCount,
  related,
  rosterPaused = false
}: {
  entry: CountyCoverageBrief;
  capturedAt: Date | null;
  recordCount: number | null;
  related: readonly PublishedCountyCoverage[];
  rosterPaused?: boolean;
}) {
  const profile = findCountyGuide(entry.state, entry.slug);
  if (!profile) {
    throw new Error(`Missing verified county guide for ${entry.state}/${entry.slug}`);
  }
  const facility = profile.facilityName;
  const rosterPublished = capturedAt !== null && recordCount !== null;
  const capturedLabel = capturedAt?.toLocaleString("en-US", {
    timeZone: "America/Chicago",
    timeZoneName: "short"
  });
  const courtProfile = findCountyCourts(entry.state, entry.slug);
  // Only the questions written for this county. Generic answers that restated the facts table
  // above on every page were removed; see docs/content-quality/PROGRESS.md, phase 4.
  const faqItems = profile.faq;
  const guidanceSources = [...new Set(profile.sections.map((section) => section.sourceLabel))];
  // Two cards on the same topic would get the same question; the later one keeps its own title.
  const usedQuestions = new Set<string>();
  const cardHeadings = profile.sections.map((section) => {
    const question = guidanceQuestion(section.title, facility);
    if (usedQuestions.has(question)) return section.title;
    usedQuestions.add(question);
    return question;
  });
  const pagePath = `/${entry.state}/${entry.slug}/custody/`;
  const reviewedIso = reviewedDateIso(profile.reviewedAt);
  const steps = firstSteps({ profile, rosterPublished, capturedLabel });

  return (
    <>
      <section
        className="content-section county-guide__panel county-guide__first-steps"
        aria-labelledby="first-steps-heading"
      >
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">If someone was just arrested</p>
            <h2 id="first-steps-heading">What to do in the first 24 hours</h2>
            <p className="section-lede">
              A short checklist for {facility}. Each step links to the official details further down
              this page and to a general guide.
            </p>
          </div>
        </div>
        <ol className="first-steps">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              {step.body ? <p>{step.body}</p> : null}
              {step.link ? <a href={step.link.href}>{step.link.label}</a> : null}
              {step.guide ? (
                <Link className="first-steps__guide" href={step.guide.href}>
                  {step.guide.label}
                </Link>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <section
        className="content-section county-guide__panel county-guide__about"
        aria-labelledby="facility-heading"
      >
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Verified county context</p>
            <h2 id="facility-heading">Where is {facility}, and who runs it?</h2>
          </div>
        </div>
        <p>{profile.overview}</p>
        <p className="county-guide__not-conviction">
          A listing is a record of a booking, not a finding of guilt. Charges shown are the ones
          recorded at booking and can change in court.
        </p>
        <table className="county-facts">
          <caption className="ui-visually-hidden">{facility} facts</caption>
          <tbody>
            <tr>
              <th scope="row">Facility</th>
              <td>{facility}</td>
            </tr>
            <tr>
              <th scope="row">Address</th>
              <td>{profile.address}</td>
            </tr>
            <tr>
              <th scope="row">Main phone</th>
              <td>{profile.phone}</td>
            </tr>
            <tr>
              <th scope="row">Operated by</th>
              <td>{profile.operatedBy}</td>
            </tr>
            <tr>
              <th scope="row">Official facility source</th>
              <td>{profile.contactSourceLabel}</td>
            </tr>
            <tr>
              <th scope="row">People in custody</th>
              <td>
                {rosterPublished && capturedAt ? (
                  <>
                    {recordCount} on the official roster · captured{" "}
                    <time dateTime={capturedAt.toISOString()}>{capturedLabel}</time>
                  </>
                ) : rosterPaused ? (
                  "Roster temporarily unavailable · waiting for the next official refresh"
                ) : (
                  "Verified facility guidance available · roster publication pending"
                )}
              </td>
            </tr>
            <tr>
              <th scope="row">Facility details reviewed</th>
              <td>
                {reviewedIso ? (
                  <time dateTime={reviewedIso}>{profile.reviewedAt}</time>
                ) : (
                  profile.reviewedAt
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section
        className="content-section county-guide__panel county-guide__guidance"
        aria-labelledby="local-guidance-heading"
      >
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Practical guidance</p>
            <h2 id="local-guidance-heading">
              How do you visit, call, or send money to someone at {facility}?
            </h2>
            <p className="section-lede">
              Taken from these official pages: {guidanceSources.join("; ")}. Checked{" "}
              {profile.reviewedAt}.
            </p>
          </div>
        </div>
        <div className="guidance-grid">
          {profile.sections.map((section, index) => (
            <article className="guidance-card" id={sectionAnchor(index)} key={section.title}>
              <header className="guidance-card__header">
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{cardHeadings[index]}</h3>
              </header>
              <p className="guidance-card__body">{section.body}</p>
              <p className="guidance-source">Source: {section.sourceLabel}</p>
            </article>
          ))}
        </div>
        <p className="official-source-callout">
          Facility procedures can change without notice. Call {profile.phone} before traveling or
          sending money, mail, or property.
        </p>
      </section>

      {courtProfile && courtProfile.courts.length > 0 ? (
        <section
          className="content-section county-guide__panel county-guide__courts"
          aria-labelledby="county-courts-heading"
        >
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Court contacts</p>
              <h2 id="county-courts-heading">Which court handles cases from {facility}?</h2>
              <p className="section-lede">
                The jail can say whether someone is held and on what bond. Court dates, case files,
                and the charges actually filed come from the court clerk. Checked{" "}
                {courtProfile.reviewedAt}.
              </p>
            </div>
          </div>
          {courtProfile.courts.map((court) => (
            <table className="county-facts" key={`${court.name}|${court.address}`}>
              <caption>{court.name}</caption>
              <tbody>
                <tr>
                  <th scope="row">Office</th>
                  <td>{court.office}</td>
                </tr>
                <tr>
                  <th scope="row">Address</th>
                  <td>{court.address}</td>
                </tr>
                <tr>
                  <th scope="row">Phone</th>
                  <td>{court.phone}</td>
                </tr>
                {court.hours ? (
                  <tr>
                    <th scope="row">Hours</th>
                    <td>{court.hours}</td>
                  </tr>
                ) : null}
                <tr>
                  <th scope="row">Official source</th>
                  <td>{court.sourceLabel}</td>
                </tr>
              </tbody>
            </table>
          ))}
          {courtProfile.note ? <p>{courtProfile.note}</p> : null}
        </section>
      ) : null}

      {related.length > 0 ? (
        <section
          className="content-section county-guide__panel county-guide__related"
          aria-labelledby="related-counties-heading"
        >
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Continue browsing</p>
              <h2 id="related-counties-heading">More county jail rosters in {entry.stateName}</h2>
            </div>
          </div>
          <div className="related-county-grid">
            {related.slice(0, 6).map(({ entry: county, liveSource, path }) => (
              <Link href={path} key={path}>
                <strong>{county.county} jail roster</strong>
                {liveSource ? (
                  <span>
                    {liveSource.recordCount} visible{" "}
                    {liveSource.recordCount === 1 ? "record" : "records"}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section
        className="content-section county-guide__panel faq-section"
        aria-labelledby="county-faq-heading"
      >
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Common questions</p>
            <h2 id="county-faq-heading">{facility} questions</h2>
          </div>
        </div>
        <FaqList items={faqItems} />
        <p className="faq-correction-link">
          See something that needs attention? <Link href="/corrections/">Report a concern</Link>.
          How these rosters are read and checked: <Link href="/methodology/">methodology</Link>.
        </p>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": absoluteUrl(`${pagePath}#faq`),
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer }
          }))
        }}
      />
    </>
  );
}
