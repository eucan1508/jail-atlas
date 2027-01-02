import { TrustPage } from "@/components/trust-page";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  path: "/editorial-policy/",
  title: "Editorial Policy: How Guides Are Written and Checked",
  description:
    "How JailAtlas writes and checks its guides: official sources only, named local examples, separate dates for data and text, and how to report an error."
});

export default function EditorialPolicyPage() {
  return (
    <TrustPage
      eyebrow="Editorial policy"
      path="/editorial-policy/"
      title="How our guides are written and checked"
      summary="The rosters on this site come from official jail sources by an automated process. The explanations around them are written text, and this page says how that text is produced, checked, dated, and corrected."
      sections={[
        {
          heading: "Two kinds of content, two kinds of dates",
          paragraphs: [
            "A roster is data. It is read from the sheriff's or county's own source on a schedule, and every roster page shows when that copy was captured. Nobody edits it by hand.",
            "A guide is text: the notes about a jail's visiting, phone, and mail rules, the state pages, the charge glossaries, and the articles under Guides. Each one shows the date its sources were last read. That date changes only when the sources are read again, not when a page is rebuilt or a roster refreshes."
          ]
        },
        {
          heading: "What counts as a source",
          paragraphs: [
            "Statements of fact come from official pages: a sheriff's office, a county or state government, a court system, a legislature's published statutes, or a federal agency. Each guide lists the pages it relies on.",
            "Inmate-search aggregators, bail bond companies, law firm marketing pages, and search-result summaries are not used as the basis for a fact. Where an official site does not say something, the guide is meant to leave it out and tell you whom to call. Practical suggestions, such as calling the jail to confirm, are the site's own."
          ]
        },
        {
          heading: "Local rules stay local",
          paragraphs: [
            "Jail procedures differ from one county to the next. When a guide describes how something works in practice, it names the county or state and links that jurisdiction's own page. An example from one jail is not the rule everywhere."
          ]
        },
        {
          heading: "How text is written and reviewed",
          paragraphs: [
            "Guides are drafted by AI writing tools from notes that AI tools took on official pages. Every draft is then checked three times by AI tools, not by a person: each claim against its source, a read for plain and accurate wording, and a comparison with the rest of the site so that pages do not repeat one another.",
            "Automated tests run on every change. They reject stock phrases, sentences copied between states or counties with the names swapped, links to unofficial sources, and review dates in the future.",
            "The site does not claim expert authorship it does not have. Guides carry no individual byline. No human editor and no attorney has reviewed them."
          ]
        },
        {
          heading: "What the guides do not do",
          paragraphs: [
            "They do not give legal advice, predict the outcome of a case, or recommend a bail bond company, attorney, or paid service. A roster entry is a record of a booking, not a finding of guilt, and county pages carry that notice."
          ]
        },
        {
          heading: "Corrections",
          paragraphs: [
            "If a guide is wrong or out of date, use the corrections page and include the page address and the official source that shows the right information. A confirmed error is fixed in the text, and the review date is updated because the source was read again.",
            "Requests about a person's roster entry are handled separately under the corrections and privacy pages, because the entry comes from the official source and not from this site's writing."
          ]
        }
      ]}
    />
  );
}
