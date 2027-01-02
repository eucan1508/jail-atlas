import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { commonChargeTerms, type ChargeNote } from "@/lib/charge-decoder";
import { chargeGuides } from "@/lib/charge-guides";
import { getPublishedCountyCoverage } from "@/lib/published-coverage";
import { absoluteUrl, createPageMetadata } from "@/lib/site";

const path = "/charge-terms/";
const description =
  "Plain-English meanings for the abbreviations on county jail rosters: FTA, PCS, DWLS, capias, mittimus, ICE hold, and more, with a guide for each covered state.";

export const metadata = createPageMetadata({
  path,
  title: "Jail Charge Abbreviations: A Plain-English Glossary",
  description
});

// Cached until the purge right after each roster refresh (see app/api/revalidate/route.ts).
export const revalidate = false;

/** The order and grouping of the glossary. A term not named here lands in the last group. */
const groups: readonly Readonly<{ id: string; heading: string; lede: string; terms: string[] }>[] =
  [
    {
      id: "court",
      heading: "Warrants, holds, and court orders",
      lede: "These describe why the person is being held, which is often not a new crime.",
      terms: [
        "FTA",
        "FTP",
        "Bench warrant",
        "Capias",
        "Capias pro fine",
        "Mittimus",
        "Bond forfeiture",
        "Probable cause",
        "Hold for other agency",
        "Fugitive from justice",
        "Absconding",
        "ICE",
        "287(g)",
        "DOC",
        "LEO"
      ]
    },
    {
      id: "driving",
      heading: "Driving charges",
      lede: "States name impaired driving differently, so check the state guide for the exact offense.",
      terms: ["DUI", "DWI", "OWI", "BAC", "DUS", "DUR", "DWLS", "DL", "MV"]
    },
    {
      id: "drugs",
      heading: "Drug charges",
      lede: "Drug charges usually combine an act, a substance or schedule, and an amount.",
      terms: [
        "CS",
        "CDS",
        "PCS",
        "UPCS",
        "POSS",
        "SCH",
        "MARIJ",
        "METH",
        "PARA",
        "G / GM",
        "OZ",
        "< > >="
      ]
    },
    {
      id: "shorthand",
      heading: "General shorthand",
      lede: "Booking systems trim common words to fit a short field.",
      terms: []
    }
  ];

function groupTerms(
  all: readonly ChargeNote[]
): { id: string; heading: string; lede: string; items: ChargeNote[] }[] {
  const byName = new Map(all.map((term) => [term.term, term]));
  const placed = new Set<string>();
  const result = groups.map((group) => {
    const items = group.terms.flatMap((name) => {
      const term = byName.get(name);
      if (!term) return [];
      placed.add(name);
      return [term];
    });
    return { id: group.id, heading: group.heading, lede: group.lede, items };
  });
  const rest = all.filter((term) => !placed.has(term.term));
  const last = result[result.length - 1];
  if (last) last.items.push(...rest);
  return result.filter((group) => group.items.length > 0);
}

export default async function ChargeTermsIndexPage() {
  const terms = commonChargeTerms();
  const grouped = groupTerms(terms);
  const published = await getPublishedCountyCoverage();
  const publishedStates = new Set(published.map(({ entry }) => entry.state));
  const stateGuides = Object.values(chargeGuides)
    .filter((guide) => publishedStates.has(guide.state))
    .sort((left, right) => left.name.localeCompare(right.name));

  return (
    <main id="main-content" className="page-main site-shell charge-terms-page">
      <Breadcrumbs
        currentPath={path}
        items={[{ href: "/", label: "Home" }, { label: "Charge terms" }]}
      />
      <PageIntro
        eyebrow="Glossary"
        title="Jail charge abbreviations and roster terms"
        summary={
          <p>
            Jail rosters print charges the way the booking system stores them: clipped, abbreviated,
            and often starting with a statute number. This glossary covers shorthand used across
            states. Offense classes, penalties, and statute numbers differ by state and have their
            own pages, listed at the end.
          </p>
        }
      />

      <section className="content-section prose" aria-labelledby="charge-meaning-heading">
        <h2 id="charge-meaning-heading">What a charge on a jail roster means</h2>
        <p>
          A charge on a roster is what the person was booked on. It is not a conviction. Prosecutors
          can change, add, or drop charges after booking, and only a court decides the outcome. The
          jail can tell you whether someone is held and on what bond; the court clerk in the county
          where the case is filed has the charges actually filed and the next court date.
        </p>
        <p>
          A roster line can also be something other than a new charge. A hold, a warrant from
          another county, or a probation violation keeps a person in custody without any new
          offense, which is why several entries below describe orders and not crimes. Two guides go
          further: <Link href="/guides/how-to-read-a-jail-roster/">how to read a jail roster</Link>{" "}
          and <Link href="/guides/jail-holds-and-detainers/">holds and detainers</Link>.
        </p>
      </section>

      {grouped.map((group) => (
        <section className="content-section" aria-labelledby={`${group.id}-heading`} key={group.id}>
          <h2 id={`${group.id}-heading`}>{group.heading}</h2>
          <p className="section-lede">{group.lede}</p>
          <dl className="definition-list charge-terms-list">
            {group.items.map((term) => (
              <div key={term.term}>
                <dt>{term.term}</dt>
                <dd>{term.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <section className="content-section" aria-labelledby="state-guides-heading">
        <h2 id="state-guides-heading">Offense levels and statute numbers by state</h2>
        <p className="section-lede">
          Each state guide lists that state&apos;s offense classes with their penalties, shows how
          its statute numbers are built, and explains terms used only there.
        </p>
        <dl className="definition-list charge-terms-states">
          {stateGuides.map((guide) => (
            <div key={guide.state}>
              <dt>
                <Link href={`/charge-terms/${guide.state}/`}>{guide.name}</Link>
              </dt>
              <dd>{guide.intro}</dd>
            </div>
          ))}
        </dl>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTermSet",
          "@id": absoluteUrl(`${path}#terms`),
          url: absoluteUrl(path),
          name: "Jail charge abbreviations",
          description,
          hasDefinedTerm: terms.map((term) => ({
            "@type": "DefinedTerm",
            name: term.term,
            description: term.meaning
          }))
        }}
      />
    </main>
  );
}
