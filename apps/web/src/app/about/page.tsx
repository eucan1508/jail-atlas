import { TrustPage } from "@/components/trust-page";
import { CONTACT_EMAIL } from "@/lib/contact";
import { readEnvironment } from "@/lib/env";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  path: "/about/",
  title: "About Jail Atlas",
  description:
    "Learn about Jail Atlas, an independent county jail roster directory, how it uses official public sources, and the limits of the custody information it shows."
});

export default function AboutPage() {
  const { BRAND_NAME } = readEnvironment();

  return (
    <TrustPage
      eyebrow="Independent public information"
      path="/about/"
      title="About Jail Atlas"
      summary={`${BRAND_NAME} is an independently operated information product built to help people verify county custody information without obscuring its official source or age.`}
      sections={[
        {
          heading: "Why it exists",
          paragraphs: [
            "A custody roster can be technically available yet difficult to interpret. A visitor may not know whether it shows current custody or recent releases, when it last refreshed, why it is hosted on a vendor domain, or whether a blank result means nobody is listed or the source failed. This product keeps those distinctions next to the records they qualify.",
            "Coverage is intentionally earned county by county. The goal is not a large directory. The goal is a small set of pages whose source relationship, parser behavior, data scope, contacts, and editorial guidance can be explained and tested."
          ]
        },
        {
          heading: "Who operates it",
          paragraphs: [
            `${BRAND_NAME} is the configured publisher identity. The product is not operated by a government agency, jail, sheriff, court, law firm, or notification service. It does not claim government affiliation, endorsement, authority, professional credentials, or access beyond the same approved public sources described on each county page.`,
            `Questions about the site can be sent to ${CONTACT_EMAIL}. Questions about a specific person in custody should go to the jail itself; its phone number is on each county page.`
          ]
        },
        {
          heading: "What the product can and cannot answer",
          paragraphs: [
            "A published county page can report what a verified official current-custody source displayed at a stated successful-fetch time. It can preserve source-published booking and charge fields without changing their meaning, and it can show verified facility contacts and supported operational guidance.",
            "It cannot establish guilt, conviction, court disposition, release eligibility, future release, identity beyond the source display, or legal rights. Custody information changes and should be confirmed with the official institution for time-sensitive decisions."
          ]
        },
        {
          heading: "What a county page includes",
          paragraphs: [
            "Each county page starts with the current roster: every person the official source lists as in custody, with the charges, warrants, or holds it prints for them. Next to the list is the time of the last successful read and the number of people it contained, so a visitor can tell how fresh the copy is.",
            "Below the roster is a guide written for that jail from the sheriff's or county's own pages: where the jail is and who runs it, how visits are scheduled, how to put money on an account, how mail and phone calls work, and what the official site says about bond. Each part names the official page it comes from, and where an official site says nothing on a topic, the guide says so and gives the jail's phone number instead of filling the gap.",
            "Every page also links to a plain-language guide to the state's charge codes and offense levels, so a visitor can read a statute number on the roster without looking it up elsewhere."
          ]
        },
        {
          heading: "How sources are chosen and checked",
          paragraphs: [
            "A county is added only when its sheriff or county government publishes the full current roster at an official address, or links a jail portal as its own inmate search. Sources that need a name search to show anyone, sit behind a CAPTCHA or a block, cut charge text short, leave many people without a charge, or forbid reuse of the data are not used, however large the county.",
            "Each source has its own reader with checks fitted to that roster: the list has to match the count the source prints where it prints one, every line has to be in a form the reader knows, and a list that suddenly shrinks or changes shape is rejected rather than published. When a check fails, the page keeps showing the last complete copy and its time, and the problem is fixed before new data is accepted."
          ]
        },
        {
          heading: "What is left out",
          paragraphs: [
            "Rosters often carry more than a visitor needs. Jail Atlas does not keep or show dates of birth, home addresses, photos, physical descriptions, or internal ID numbers, even when the official source prints them. Case and warrant numbers are dropped from charge text where they can be separated cleanly.",
            "Only current custody is kept. When someone no longer appears on the official roster, they leave the page with the next refresh. Older copies of a roster are deleted automatically; only the two most recent complete copies of each source are kept."
          ]
        },
        {
          heading: "How the rosters stay current",
          paragraphs: [
            "Each county page reads one official roster published by the county or its sheriff's office. Every state is refreshed twice a day. If a roster cannot be read in full, or fails the checks set for that source, the page keeps its last complete copy instead of showing a partial list, and the page shows when that copy was taken.",
            "If a county's roster has not been read successfully for more than 30 hours, its page is taken down until a fresh copy is available, so the site never presents an old list as current."
          ]
        }
      ]}
    />
  );
}
