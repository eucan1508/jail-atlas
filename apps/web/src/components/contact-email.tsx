import { CONTACT_EMAIL, contactEmailHtml } from "@/lib/contact";

/**
 * The public contact address, written so a crawler can read it.
 *
 * Cloudflare's Email Address Obfuscation rewrites any address it finds in the page into a link
 * to /cdn-cgi/l/email-protection, which only works with JavaScript and returns 404 to crawlers.
 * Cloudflare leaves an address alone when it sits between its documented `email_off` comments.
 * React cannot render an HTML comment from JSX, so the markup is set as HTML. Both values come
 * from constants in this repository, never from user input.
 */
export function ContactEmail({ subject, link = true }: { subject?: string; link?: boolean }) {
  return (
    <span
      dangerouslySetInnerHTML={{
        __html: contactEmailHtml(subject === undefined ? { link } : { subject, link })
      }}
    />
  );
}

/** Splits a sentence on the contact address so the address can be rendered by ContactEmail. */
export function withContactEmail(text: string) {
  if (!text.includes(CONTACT_EMAIL)) return text;
  const parts = text.split(CONTACT_EMAIL);
  return parts.flatMap((part, index) =>
    index < parts.length - 1 ? [part, <ContactEmail key={index} />] : [part]
  );
}
