import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { guideDateLabel, guidePath, guides, guidesByTopic, guideTopics } from "@/lib/guides";
import { absoluteUrl, createPageMetadata } from "@/lib/site";

const path = "/guides/";
const description =
  "Plain-language guides to county jail records: finding someone, reading a roster, bail, court dates, calls, visits, mail, and release, with official sources.";

export const metadata = createPageMetadata({
  path,
  title: "Jail Guides: Find, Contact, and Follow Someone in Custody",
  description
});

export const revalidate = false;

export default function GuidesIndexPage() {
  const groups = guidesByTopic();

  return (
    <main id="main-content" className="page-main site-shell guides-page">
      <Breadcrumbs currentPath={path} items={[{ href: "/", label: "Home" }, { label: "Guides" }]} />
      <PageIntro
        eyebrow="Guides"
        title="Guides to jail records and custody"
        summary={
          <p>
            What to do when someone you know has been arrested: how to find them, what the roster is
            telling you, and how calls, visits, bail, and release work. Each guide names the
            official pages it was checked against and the day they were read.
          </p>
        }
      />

      {groups.map(({ topic, guides: items }) => (
        <section className="content-section" aria-labelledby={`${topic}-heading`} key={topic}>
          <h2 id={`${topic}-heading`}>{guideTopics[topic].heading}</h2>
          <p className="section-lede">{guideTopics[topic].lede}</p>
          <ul className="guide-list">
            {items.map((guide) => (
              <li key={guide.slug}>
                <h3>
                  <Link href={guidePath(guide.slug)}>{guide.title}</Link>
                </h3>
                <p>{guide.description}</p>
                <p className="guide-list__meta">
                  Sources read{" "}
                  <time dateTime={guide.reviewedOn}>{guideDateLabel(guide.reviewedOn)}</time>
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="content-section prose" aria-labelledby="guides-about-heading">
        <h2 id="guides-about-heading">How these guides are written</h2>
        <p>
          Jail rules are local. A visiting schedule, a phone vendor, or a mail rule that holds in
          one county may not hold in the next, so these guides explain how each process works and
          use named counties and states as examples, each linked to its official page. For the rules
          at one jail, open that county from the <Link href="/coverage/">coverage list</Link>. How
          sources are chosen and checked is set out in the{" "}
          <Link href="/editorial-policy/">editorial policy</Link>.
        </p>
        <p>
          Nothing here is legal advice. A roster entry records a booking, not a conviction, and only
          a court decides a case.
        </p>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl(`${path}#collection`),
          url: absoluteUrl(path),
          name: "Guides to jail records and custody",
          description,
          isPartOf: { "@id": absoluteUrl("/#website") },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: guides.map((guide, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: guide.title,
              url: absoluteUrl(guidePath(guide.slug))
            }))
          }
        }}
      />
    </main>
  );
}
