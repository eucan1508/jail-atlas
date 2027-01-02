import { StateCoveragePage, stateCoverageMetadata } from "@/components/state-coverage";

// Cached until the purge right after each roster refresh, so visits never wake the database (see
// app/api/revalidate/route.ts).
export const revalidate = false;

export function generateMetadata() {
  return stateCoverageMetadata("north-carolina");
}

export default function NorthCarolinaCoveragePage() {
  return <StateCoveragePage state="north-carolina" />;
}
