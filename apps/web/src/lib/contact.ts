// Public contact address shown on the contact, about, privacy, and terms pages.
export const CONTACT_EMAIL = "infojailatlas@gmail.com";

/**
 * The contact address as HTML between Cloudflare's documented `email_off` comments, so that
 * Cloudflare's Email Address Obfuscation leaves it readable for crawlers. Built only from
 * constants in this repository.
 */
export function contactEmailHtml({
  subject,
  link = true
}: { subject?: string; link?: boolean } = {}): string {
  const href = `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
  const inner = link ? `<a href="${href}">${CONTACT_EMAIL}</a>` : CONTACT_EMAIL;
  return `<!--email_off-->${inner}<!--/email_off-->`;
}
