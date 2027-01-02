/**
 * Shared editorial checks. Tests run these over every piece of site copy so a stock phrase or a
 * sentence copied between pages fails the build instead of reaching readers.
 */

/** Stock phrases that add nothing for the reader. Matched without regard to case. */
export const bannedPhrases: readonly string[] = [
  "in today's digital age",
  "navigating the complexities",
  "it's important to note",
  "it is important to note",
  "whether you're looking for",
  "whether you are looking for",
  "this comprehensive guide",
  "let's dive in",
  "look no further",
  "understanding the intricacies",
  "in conclusion",
  "everything you need to know",
  "when it comes to",
  "rest assured",
  "in the realm of",
  "plays a crucial role",
  "a wide range of",
  "delve into",
  "seamless",
  "peace of mind"
];

export function findBannedPhrases(text: string): string[] {
  const lower = text.toLowerCase().replace(/[\u2018\u2019]/g, "'");
  return bannedPhrases.filter((phrase) => lower.includes(phrase));
}

/** Splits copy into sentences long enough to be worth comparing. */
export function sentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+(?=[A-Z"(])/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.split(/\s+/).length >= 6);
}

/**
 * Reduces a sentence to its wording with the place names taken out, so "Iowa jails are X" and
 * "Ohio jails are X" compare as the same sentence.
 */
export function maskedSentence(
  sentence: string,
  placeNames: readonly string[],
  { keepNumbers = false }: { keepNumbers?: boolean } = {}
): string {
  let masked = sentence;
  for (const name of [...placeNames].sort((a, b) => b.length - a.length)) {
    masked = masked.split(name).join("#");
  }
  masked = masked.toLowerCase();
  if (!keepNumbers) masked = masked.replace(/\d+/g, "0");
  return masked.replace(/[^a-z0-9#]+/g, " ").trim();
}

/**
 * Sentences that appear under more than one key once place names are masked. Returns each
 * repeated sentence with the keys that share it.
 */
export function repeatedSentences(
  entries: readonly Readonly<{ key: string; text: string }>[],
  placeNames: readonly string[],
  /** Keep numbers when they are the content, as in "in 39-13-101, 39 is the title". */
  options: { keepNumbers?: boolean } = {}
): { sentence: string; keys: string[] }[] {
  const seen = new Map<string, Set<string>>();
  for (const { key, text } of entries) {
    for (const sentence of sentences(text)) {
      const masked = maskedSentence(sentence, placeNames, options);
      const keys = seen.get(masked) ?? new Set<string>();
      keys.add(key);
      seen.set(masked, keys);
    }
  }
  return [...seen.entries()]
    .filter(([, keys]) => keys.size > 1)
    .map(([sentence, keys]) => ({ sentence, keys: [...keys] }));
}

/** Official hosts end in one of these, or appear in the explicit list below. */
const officialSuffixes = [".gov", ".us", ".mil"];
const officialHosts = new Set([
  // State court systems and legislatures that do not use a .gov address.
  "www.sccourts.org",
  // Arkansas runs its online services, including the inmate search, on its ark.org portal.
  "apps.ark.org",
  "inmate.ark.org",
  "www.oscn.net",
  "pa.alacourt.com",
  "wcca.wicourts.gov",
  "websrv.myfloridacounty.com",
  "pubapps.fdc.myflorida.com",
  "www.fdc.myflorida.com",
  "www.iowacourts.state.ia.us",
  // County governments that publish on a .org address.
  "app.miottawa.org",
  "ucnj.org",
  // Maricopa County Sheriff's Office, Arizona.
  "mcso.org",
  // The Postal Service publishes its mailing standards on this host.
  "pe.usps.com"
]);

export function isOfficialHost(url: string): boolean {
  let host: string;
  try {
    host = new URL(url).hostname.toLowerCase();
  } catch {
    return false;
  }
  if (officialHosts.has(host)) return true;
  return officialSuffixes.some((suffix) => host.endsWith(suffix) || host.includes(`${suffix}.`));
}
