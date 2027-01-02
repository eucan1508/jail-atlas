import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { countyCoveragePath, findCountyCoverage } from "@/lib/coverage-catalog";
import { findJailGuide, jailGuideKeys, jailGuidePath } from "@/lib/jail-guides";
import { absoluteUrl, createPageMetadata } from "@/lib/site";

type JailGuideParams = { state: string; county: string };

export function generateStaticParams(): JailGuideParams[] {
  return jailGuideKeys.map((key) => {
    const [state, county] = key.split("/") as [string, string];
    return { state, county };
  });
}

export async function generateMetadata({
  params
}: {
  params: Promise<JailGuideParams>;
}): Promise<Metadata> {
  const { state, county } = await params;
  const guide = findJailGuide(state, county);
  if (!guide || !findCountyCoverage(state, county)) return { title: "Jail guide" };
  const metadata = createPageMetadata({
    path: jailGuidePath(state, county),
    title: guide.title,
    description: guide.description
  });
  return { ...metadata, title: { absolute: guide.title } };
}

export default async function JailGuidePage({ params }: { params: Promise<JailGuideParams> }) {
  const { state, county } = await params;
  const guide = findJailGuide(state, county);
  const entry = findCountyCoverage(state, county);
  if (!guide || !entry) notFound();
  const path = jailGuidePath(state, county);
  const rosterPath = countyCoveragePath(entry);

  return (
    <main id="main-content" className="page-main site-shell jail-guide-page">
      <Breadcrumbs
        currentPath={path}
        items={[
          { href: "/", label: "Home" },
          { href: "/coverage/", label: "Coverage" },
          { href: `/coverage/${entry.state}/`, label: entry.stateName },
          { href: rosterPath, label: entry.county },
          { label: "Jail guide" }
        ]}
      />
      <PageIntro
        eyebrow={`${entry.stateName} · ${entry.county}`}
        title={guide.title}
        summary={
          <>
            {guide.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              Checked against official pages on{" "}
              <time dateTime={guide.reviewedIso}>{guide.reviewedAt}</time>. To see who is held there
              now, open the <Link href={rosterPath}>{entry.county} jail roster</Link>.
            </p>
          </>
        }
      />

      <nav
        className="content-section jail-guide__contents"
        aria-labelledby="guide-contents-heading"
      >
        <h2 id="guide-contents-heading">In this guide</h2>
        <ol>
          {guide.sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.heading}</a>
            </li>
          ))}
        </ol>
      </nav>

      {guide.sections.map((section) => (
        <section
          className="content-section prose jail-guide__section"
          id={section.id}
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
        >
          <h2 id={`${section.id}-heading`}>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.list ? (
            <ul>
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          <p className="guidance-source">
            Source: {section.sources.map((source) => source.label).join("; ")}
          </p>
        </section>
      ))}

      <section
        className="content-section prose jail-guide__section"
        aria-labelledby="not-published-heading"
      >
        <h2 id="not-published-heading">What the official pages do not say</h2>
        <p>
          These details were not published on the official pages checked for this guide. Call{" "}
          {guide.facilityName} before you rely on anything below.
        </p>
        <ul>
          {guide.notPublished.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="official-source-callout">
          Jail rules change without notice. Call ahead before you travel or send money, mail, or
          property. See something out of date? <Link href="/corrections/">Report it</Link>.
        </p>
        <p>
          For how these things work at jails in general, see the guides on{" "}
          <Link href="/guides/jail-visitation/">visits</Link>,{" "}
          <Link href="/guides/jail-phone-calls/">phone calls</Link>,{" "}
          <Link href="/guides/mail-to-someone-in-jail/">mail</Link>, and{" "}
          <Link href="/guides/send-money-to-someone-in-jail/">sending money</Link>.
        </p>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": absoluteUrl(`${path}#page`),
          url: absoluteUrl(path),
          headline: guide.title,
          description: guide.description,
          dateModified: guide.reviewedIso,
          author: { "@id": absoluteUrl("/#publisher") },
          publisher: { "@id": absoluteUrl("/#publisher") },
          isPartOf: { "@id": absoluteUrl("/#website") },
          about: { "@type": "Place", name: guide.facilityName }
        }}
      />
    </main>
  );
}
