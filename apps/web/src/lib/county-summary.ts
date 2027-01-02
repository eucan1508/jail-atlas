import type { CountyCoverageBrief } from "./coverage-catalog";
import type { CountyGuideProfile } from "./county-guides";

const displayDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "America/Chicago"
});

/** Calendar date (YYYY-MM-DD) for a guide's "reviewedAt" text such as "October 3, 2026". */
export function reviewedDateIso(reviewedAt: string): string | null {
  const parsed = new Date(`${reviewedAt} 12:00 UTC`);
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString().slice(0, 10);
}

/**
 * The answer-first paragraph shown under a county page heading. It stands on its own so search
 * and answer engines can quote it without the rest of the page.
 */
export function countyAnswerSummary({
  entry,
  profile,
  recordCount,
  capturedAt
}: {
  entry: CountyCoverageBrief;
  profile: CountyGuideProfile;
  recordCount: number | null;
  capturedAt: Date | null;
}): string {
  const where = `${profile.facilityName} is the county jail for ${entry.county}, ${entry.stateName}, run by the ${profile.operatedBy} in ${entry.seatCity}.`;
  const custody =
    recordCount !== null && capturedAt !== null
      ? ` As of ${displayDate.format(capturedAt)}, the official roster lists ${recordCount} ${
          recordCount === 1 ? "person" : "people"
        } in custody.`
      : "";
  return `${where}${custody} The jail is at ${profile.address}; call ${profile.phone} to confirm visits, deposits, mail, and bail before you go.`;
}

/** Question-style heading for a guidance card, matched on the card's topic. */
export function guidanceQuestion(title: string, facility: string): string {
  const topic = title.toLocaleLowerCase("en-US");
  const has = (...words: string[]) => words.some((word) => topic.includes(word));
  if (has("juvenile"))
    return `How do visits work for juveniles held by the county that runs ${facility}?`;
  if (has("public defender", "court-appointed", "lawyer", "attorney")) {
    return `How does someone held at ${facility} get a court-appointed lawyer?`;
  }
  if (has("court record", "case search", "court case")) {
    return `How do you look up a court case for someone at ${facility}?`;
  }
  if (/\bfines?\b/.test(topic)) return `Where do you pay court fines in a case from ${facility}?`;
  if (has("property")) return `How do you pick up property from ${facility}?`;
  if (has("work release", "huber", "fees", "co-pay", "sentence to serve")) {
    return `What fees and work programs does ${facility} have?`;
  }
  if (has("release")) return `How does release from ${facility} work?`;
  if (has("visit")) return `When can you visit someone at ${facility}?`;
  if (has("money", "commissary", "canteen")) {
    return `How do you put money on an inmate's account at ${facility}?`;
  }
  if (has("mail", "phone", "message", "call")) {
    return `How do you call or send mail to someone at ${facility}?`;
  }
  if (has("communication")) return `How do you contact someone at ${facility}?`;
  if (has("bail", "bond")) return `How do bail and court records work for ${facility}?`;
  if (has("magistrat", "first appearance", "arraign", "court")) {
    return `Which court handles cases after a booking at ${facility}?`;
  }
  if (has("medical")) return `What medical care and programs does ${facility} offer?`;
  if (has("records")) return `How do you request records about ${facility}?`;
  if (has("contact", "office")) return `How do you reach ${facility}?`;
  if (has("victim")) return `How do you get notified when someone leaves ${facility}?`;
  return `What does ${facility} say about ${title.charAt(0).toLocaleLowerCase("en-US")}${title.slice(1)}?`;
}
