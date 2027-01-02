import Link from "next/link";
import type { ReactNode } from "react";

const internalLink = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Renders guide prose, turning [label](/path/) into a link to another page of this site. */
export function GuideText({ text }: { text: string }): ReactNode {
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(internalLink)) {
    const [whole, label, href] = match;
    const start = match.index;
    if (start > cursor) parts.push(text.slice(cursor, start));
    parts.push(
      <Link href={href ?? "/"} key={`${start}-${href}`}>
        {label}
      </Link>
    );
    cursor = start + whole.length;
  }
  if (cursor < text.length) parts.push(text.slice(cursor));
  return <>{parts}</>;
}

/** The same prose with link markup removed, for metadata and structured data. */
export function plainGuideText(text: string): string {
  return text.replace(internalLink, "$1");
}
