import { TrustPage } from "@/components/trust-page";
import { CONTACT_EMAIL } from "@/lib/contact";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  path: "/privacy/",
  title: "Privacy and Data Retention",
  description:
    "Read how Jail Atlas handles public custody records and correction reports, including data minimization, retention, security, and privacy concerns."
});

export default function PrivacyPage() {
  return (
    <TrustPage
      eyebrow="Data minimization"
      path="/privacy/"
      title="Privacy policy and data retention"
      summary="Custody data can affect real people. The product collects only what an approved official source makes necessary for the current-custody task and retains it no longer than the documented source scope permits."
      sections={[
        {
          heading: "Custody records",
          paragraphs: [
            "The product does not create permanent person profiles, booking-history archives, or mugshot galleries. It does not combine records across counties to build a person dossier. Search engines are instructed not to quote roster rows, and roster pagination APIs are noindex, nofollow, and nosnippet.",
            "Current-custody records are retired when the source no longer reports current custody, subject to the approved source-specific grace period needed to complete a safe refresh. Recent-release data is stored only if the official source provides that scope, the scope is documented, and its retention limit is approved."
          ]
        },
        {
          heading: "Logs and operational data",
          paragraphs: [
            "Structured logs use run, source, adapter, outcome, duration, and aggregate-count identifiers. Names, booking identifiers, charge text, contact-form narratives, raw source bodies, cookies, authorization values, and secrets are redacted or omitted. Logs have a separate, time-limited operational retention policy.",
            "The site measures visits with Google Analytics, loaded through Google Tag Manager, and with Cloudflare Web Analytics. Google Analytics sets cookies in your browser (their names begin with _ga) to count visits and show which pages are used. These tools report page addresses, approximate location, and device type in aggregate; we do not send them custody records or correction reports, and a name typed into a roster search goes only to this site and never becomes part of the page address. Google offers a browser add-on that turns Google Analytics off on every site."
          ]
        },
        {
          heading: "Advertising",
          paragraphs: [
            "The site shows ads through Google AdSense. Google and other third-party vendors use cookies to serve ads based on a visitor's prior visits to this site and other sites. Google's advertising cookies let it and its partners show ads based on visits here and elsewhere on the internet.",
            "You can opt out of personalized advertising in Google's Ads Settings (adssettings.google.com). You can also opt out of some third-party vendors' use of cookies for personalized advertising at aboutads.info.",
            "Google reads a page's public content to choose ads for it, as it does on any site that shows its ads. We do not send Google or any advertiser custody records, correction reports, or anything beyond what the public page itself shows."
          ]
        },
        {
          heading: "Correction requests",
          paragraphs: [
            "Correction reports arrive by email. We use the details only to check the reported page against the official source and to reply, and we do not pass them to advertisers or other third parties.",
            "A report does not itself change an official record; discrepancies are checked against the institution that publishes the record."
          ]
        },
        {
          heading: "Security and requests",
          paragraphs: [
            "Data is separated by purpose, credentials remain server-side, database connections use least privilege, and backups follow the same deletion windows.",
            `For a privacy question or request, email ${CONTACT_EMAIL} and name the county page involved. An official record can only be changed by the county that publishes it; when the county's roster changes, the page here follows.`
          ]
        }
      ]}
    />
  );
}
