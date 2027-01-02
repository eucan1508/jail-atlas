import { TrustPage } from "@/components/trust-page";
import { CONTACT_EMAIL } from "@/lib/contact";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  path: "/cookies/",
  title: "Cookie Policy",
  description:
    "Which cookies Google AdSense, Google Analytics, and Cloudflare set on JailAtlas, and how to block or clear them in your browser."
});

export default function CookiesPage() {
  return (
    <TrustPage
      eyebrow="Cookies"
      path="/cookies/"
      title="Cookie policy"
      summary="This policy lists the cookies set by the advertising and measurement services the site loads. The site sets none of its own."
      sections={[
        {
          heading: "Essential operation",
          paragraphs: [
            "JailAtlas sets no cookies or browser storage of its own. The cookies you may see come from the Google and Cloudflare services described below.",
            "If your browser blocks cookies, the rosters, guides, and source links work the same. Corrections are sent by email, so no form stores anything in your browser."
          ]
        },
        {
          heading: "Advertising cookies",
          paragraphs: [
            "The site shows ads through Google AdSense. Google and other third-party vendors set cookies to serve ads based on a visitor's prior visits to this site and other sites, and to measure how ads perform.",
            "You can opt out of personalized advertising in Google's Ads Settings (adssettings.google.com), or opt out of some third-party vendors' cookies at aboutads.info."
          ]
        },
        {
          heading: "Measurement cookies",
          paragraphs: [
            "Google Analytics, loaded through Google Tag Manager, sets cookies whose names begin with _ga. They let the site count visits and see which pages are used. They are not needed to read a roster, and blocking them does not change what the pages show.",
            "Cloudflare, the network that delivers the site, also runs its Web Analytics script to measure page loads."
          ]
        },
        {
          heading: "Managing storage",
          paragraphs: [
            "You can clear or block cookies in your browser settings. Clearing them does not change what the pages show and does not delete an official county record.",
            `For privacy questions, email ${CONTACT_EMAIL}.`
          ]
        }
      ]}
    />
  );
}
