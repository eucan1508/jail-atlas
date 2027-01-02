import { StateCoveragePage, stateCoverageMetadata } from "@/components/state-coverage";

// Cached until the purge right after each roster refresh, so visits never wake the database (see
// app/api/revalidate/route.ts).
export const revalidate = false;

export function generateMetadata() {
  return stateCoverageMetadata("alabama");
}

export default function AlabamaCoveragePage() {
  return <StateCoveragePage state="alabama" />;
}
