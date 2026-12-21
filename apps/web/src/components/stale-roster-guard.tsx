"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { Alert } from "@jail-atlas/ui";

const subscribeNever = (): (() => void) => () => {};

/**
 * County pages stay cached until the next roster refresh purges them. If refreshes stop, the
 * cached list would keep looking current, so the browser hides it once it is older than the
 * page's freshness window and says so instead.
 */
export function StaleRosterGuard({
  capturedAt,
  maximumAgeMs,
  county,
  facilityName,
  phone,
  children
}: {
  capturedAt: string;
  maximumAgeMs: number;
  county: string;
  facilityName: string;
  phone: string | null;
  children: ReactNode;
}) {
  // The server render (and the cached HTML) always shows the list; the browser checks its age.
  const stale = useSyncExternalStore(
    subscribeNever,
    () => {
      const age = Date.now() - new Date(capturedAt).getTime();
      return !Number.isFinite(age) || age > maximumAgeMs;
    },
    () => false
  );

  if (!stale) return <>{children}</>;
  return (
    <Alert heading="Roster temporarily unavailable" tone="warning">
      The official {county} roster could not be refreshed recently, so JailAtlas is not showing the
      last list it captured. It returns here after the next successful refresh.
      {phone ? ` To confirm whether someone is held now, call ${facilityName} at ${phone}.` : ""}
    </Alert>
  );
}
