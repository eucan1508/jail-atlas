import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GuideText, plainGuideText } from "@/components/guide-text";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { findGuide, guideDateLabel, guidePath, guides, type GuideBlock } from "@/lib/guides";
import { absoluteUrl, createPageMetadata } from "@/lib/site";

export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return guides.map((guide) => ({ slug: guide.slug }));
}

type GuideParams = { slug: string };

export async function generateMetadata({
  params
}: {
  params: Promise<GuideParams>;
}): Promise<Metadata> {
  const guide = findGuide((await params).slug);
  if (!guide) return { title: "Guide" };
  return createPageMetadata({
    path: guidePath(guide.slug),
    title: guide.metaTitle,
    description: guide.description,
    article: { publishedTime: guide.publishedOn, modifiedTime: guide.reviewedOn }
  });
}

function Block({ block }: { block: GuideBlock }) {
  if (block.type === "paragraph") {
    return (
      <p>
        <GuideText text={block.text} />
      </p>
    );
  }
  if (block.type === "example") {
    return (
      <aside className="guide-example" aria-label={`Example: ${block.place}`}>
        <p className="guide-example__place">Example: {block.place}</p>
        <p>
          <GuideText text={block.text} />
        </p>
        <p className="guidance-source">
          Source:{" "}
          <a href={block.source.href} rel="noreferrer">
            {block.source.label}
          </a>
        </p>
      </aside>
    );
  }
  const items = block.items.map((item) => (
    <li key={item}>
      <GuideText text={item} />
    </li>
  ));
  return block.type === "steps" ? <ol>{items}</ol> : <ul>{items}</ul>;
}

export default async function GuidePage({ params }: { params: Promise<GuideParams> }) {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();
  const path = guidePath(guide.slug);
  const related = guide.related.flatMap((slug) => {
    const other = findGuide(slug);
    return other ? [other] : [];
  });

  return (
    <main id="main-content" className="page-main site-shell guide-page">
      <Breadcrumbs
        currentPath={path}
        items={[
          { href: "/", label: "Home" },
          { href: "/guides/", label: "Guides" },
          { label: guide.title }
        ]}
      />
      <PageIntro
        eyebrow="Guide"
        title={guide.title}
        summary={
          <>
            <p>
              <GuideText text={guide.summary} />
            </p>
            <p className="guide-page__dates">
              Sources read{" "}
              <time dateTime={guide.reviewedOn}>{guideDateLabel(guide.reviewedOn)}</time>
              {guide.publishedOn === guide.reviewedOn ? null : (
                <>
                  {" "}
                  · First published{" "}
                  <time dateTime={guide.publishedOn}>{guideDateLabel(guide.publishedOn)}</time>
                </>
              )}
            </p>
          </>
        }
      />

      <section
        className="content-section guide-page__short"
        aria-labelledby="short-version-heading"
      >
        <h2 id="short-version-heading">The short version</h2>
        <ul>
          {guide.keyPoints.map((point) => (
            <li key={point}>
              <GuideText text={point} />
            </li>
          ))}
        </ul>
      </section>

      {guide.sections.map((section) => (
        <section
          className="content-section prose guide-page__section"
          aria-labelledby={`${section.id}-heading`}
          key={section.id}
        >
          <h2 id={`${section.id}-heading`}>{section.heading}</h2>
          {section.blocks.map((block, index) => (
            <Block block={block} key={`${section.id}-${index}`} />
          ))}
        </section>
      ))}

      <section className="content-section prose" aria-labelledby="guide-limits-heading">
        <h2 id="guide-limits-heading">What this guide is not</h2>
        <p>
          It is general information, not legal advice, and it cannot tell you the rules at one
          particular jail. A jail roster records a booking, not a conviction. For a specific
          facility, open its county from the <Link href="/coverage/">coverage list</Link> or call
          the jail. If something here is wrong or out of date,{" "}
          <Link href="/corrections/">tell us</Link>.
        </p>
      </section>

      {related.length > 0 ? (
        <section className="content-section" aria-labelledby="related-guides-heading">
          <h2 id="related-guides-heading">Related guides</h2>
          <ul className="guide-list guide-list--compact">
            {related.map((other) => (
              <li key={other.slug}>
                <h3>
                  <Link href={guidePath(other.slug)}>{other.title}</Link>
                </h3>
                <p>{other.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="content-section" aria-labelledby="guide-sources-heading">
        <h2 id="guide-sources-heading">Sources</h2>
        <p className="section-lede">
          Official pages this guide was checked against on{" "}
          <time dateTime={guide.reviewedOn}>{guideDateLabel(guide.reviewedOn)}</time>.
        </p>
        <ul className="state-guide__sources">
          {guide.sources.map((source) => (
            <li key={source.href}>
              <a href={source.href} rel="noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": absoluteUrl(`${path}#article`),
          mainEntityOfPage: absoluteUrl(path),
          headline: guide.title,
          description: guide.description,
          abstract: plainGuideText(guide.summary),
          datePublished: guide.publishedOn,
          dateModified: guide.reviewedOn,
          inLanguage: "en-US",
          author: { "@id": absoluteUrl("/#publisher") },
          publisher: { "@id": absoluteUrl("/#publisher") },
          isPartOf: { "@id": absoluteUrl("/#website") },
          citation: guide.sources.map((source) => source.href)
        }}
      />
    </main>
  );
}
