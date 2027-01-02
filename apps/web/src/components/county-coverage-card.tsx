import Link from "next/link";
import type { CountyCoverageBrief } from "@/lib/coverage-catalog";

export function CountyCoverageCard({
  entry,
  href,
  published = true,
  paused = false,
  actionLabel = "View county page"
}: {
  entry: CountyCoverageBrief;
  href?: string;
  published?: boolean;
  /** The county stays listed while its roster waits for a fresh copy. */
  paused?: boolean;
  actionLabel?: string;
}) {
  const stateCode = {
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
  }[entry.state];

  return (
    <article className="surface-card coverage-card">
      <div className="coverage-card__topline">
        <span className="coverage-card__state" aria-hidden="true">
          {stateCode}
        </span>
        <span className="coverage-card__status">
          {paused ? "Roster paused" : published ? "Live roster" : "Audit pending"}
        </span>
      </div>
      <div className="coverage-card__body">
        <p className="eyebrow">
          {entry.stateName} · {entry.seatCity}
        </p>
        <h3>{entry.county}</h3>
        <p>{entry.description}</p>
      </div>
      <div className="coverage-card__footer">
        <span>JailAtlas roster</span>
        <div className="coverage-card__actions">
          {href ? (
            <Link href={href}>
              {actionLabel} <span aria-hidden="true">↗</span>
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
