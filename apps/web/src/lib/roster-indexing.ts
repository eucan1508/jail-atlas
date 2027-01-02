import type { CountyRosterStatus } from "./live-roster";

/**
 * How long a county whose roster could not be refreshed stays in the index. Its page still shows
 * the verified facility guide, the official source, and a notice that the roster is paused, so it
 * answers a search; the old list itself is never shown. Sources usually come back within days.
 * A county paused longer than this drops out of the index and the sitemap until it refreshes.
 */
export const PAUSED_INDEX_WINDOW_MS = 14 * 24 * 60 * 60 * 1_000;

/**
 * A county page is indexed and listed in the sitemap while it shows a current roster with at
 * least one person, or while its roster has been paused only recently. An empty list or a long
 * pause makes the page noindex and drops it from the sitemap; the next successful refresh brings
 * it back on its own. The page itself stays reachable in every case.
 * A database outage says nothing about the source, so those pages stay indexed meanwhile.
 */
export function isIndexableRosterStatus(
  status: CountyRosterStatus | null,
  nowMs: number = Date.now()
): boolean {
  if (status?.kind === "unavailable") return true;
  if (status?.kind === "paused") {
    return nowMs - status.lastCapturedAt.getTime() <= PAUSED_INDEX_WINDOW_MS;
  }
  return status?.kind === "live" && status.source.recordCount > 0;
}
