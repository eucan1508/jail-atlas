import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL, contactEmailHtml } from "@/lib/contact";

describe("contact address markup", () => {
  it("wraps the linked address in Cloudflare's email_off comments so crawlers can read it", () => {
    expect(contactEmailHtml({ subject: "Jail Atlas correction" })).toBe(
      `<!--email_off--><a href="mailto:${CONTACT_EMAIL}?subject=Jail%20Atlas%20correction">${CONTACT_EMAIL}</a><!--/email_off-->`
    );
  });

  it("can write the address as plain text", () => {
    expect(contactEmailHtml({ link: false })).toBe(
      `<!--email_off-->${CONTACT_EMAIL}<!--/email_off-->`
    );
  });
});
