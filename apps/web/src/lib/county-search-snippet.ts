import type { CountyCoverageBrief, CoverageState } from "./coverage-catalog";
import type { CountyGuideProfile } from "./county-guides";

const stateCodes: Record<CoverageState, string> = {
  iowa: "IA",
  minnesota: "MN",
  texas: "TX",
  arkansas: "AR",
  oklahoma: "OK",
  missouri: "MO",
  kansas: "KS",
  alabama: "AL",
  florida: "FL",
  georgia: "GA",
  "south-carolina": "SC",
  ohio: "OH",
  illinois: "IL",
  "north-carolina": "NC",
  tennessee: "TN",
  kentucky: "KY",
  indiana: "IN",
  louisiana: "LA",
  wisconsin: "WI"
};

/**
 * The search result title. The state code tells apart counties that share a name across states,
 * and Texas searchers often call the roster a "jail log".
 */
export function countySearchTitle(entry: CountyCoverageBrief): string {
  const base = `${entry.county} Jail Roster (${stateCodes[entry.state]}) – Current Inmates`;
  const withJailLog = `${base} & Jail Log`;
  if (entry.state === "texas" && withJailLog.length <= 60) return withJailLog;
  // Long names ("St. John the Baptist Parish") drop "Current" to stay within 60 characters.
  return base.length <= 60
    ? base
    : `${entry.county} Jail Roster (${stateCodes[entry.state]}) – Inmates`;
}

// Search results cut descriptions at about 160 characters.
const MAX_DESCRIPTION_LENGTH = 160;

/**
 * The search result description, written from the latest published roster when there is one.
 * The longest wording that fits is used, so long facility names lose detail rather than get cut.
 */
export function countySearchDescription({
  entry,
  profile,
  recordCount
}: {
  entry: CountyCoverageBrief;
  profile: CountyGuideProfile | undefined;
  recordCount: number | null;
}): string {
  const facility = profile?.facilityName ?? `${entry.county} Jail`;
  const state = stateCodes[entry.state];
  const places = [`${facility}, ${entry.seatCity}, ${state}`, `${facility}, ${state}`];
  const candidates =
    recordCount === null
      ? places.flatMap((place) => [
          `${place}: jail roster and inmate search from the official source, plus visiting, money, phone, and bail rules.`,
          `${place}: jail roster and inmate search, plus visiting, money, and bail rules.`
        ])
      : places.flatMap((place) => {
          const count =
            recordCount === 0
              ? "No one listed"
              : `${recordCount} ${recordCount === 1 ? "person" : "people"}`;
          return [
            `${count} in custody at ${place}. Updated twice daily from the official roster. Search names, charges, visiting, and money rules.`,
            `${count} in custody at ${place}. Updated twice daily from the official roster. Search names and charges.`,
            `${count} in custody at ${place}, updated twice daily. Search names and charges.`
          ];
        });
  return (
    candidates.find((candidate) => candidate.length <= MAX_DESCRIPTION_LENGTH) ?? candidates.at(-1)!
  );
}
