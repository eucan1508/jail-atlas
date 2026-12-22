#!/bin/sh
# Manual fallback only: the scheduled refresh runs in GitHub Actions (live-ingest.yml), because
# several county sources refuse the server's network. Refreshes every approved state, then deletes
# superseded snapshots, purges the page cache, and renders every listed page again.
# Usage (from the repository root):
#   docker compose -f compose.server.yaml run --rm worker sh deploy/server/run-ingest.sh
# Optional first argument: one state code, or "dry-run" as second argument for a dry run.
set -u
cd /app

STATES="IA MN TX AR OK MO KS AL FL GA SC OH IL NC TN KY IN LA"
[ -n "${1:-}" ] && [ "${1}" != "ALL" ] && STATES="$1"
MODE="${2:-write}"

export NODE_ENV=production INGEST_MODE=live INGEST_NETWORK_ACCESS=enabled ALLOW_LIVE_SOURCE_FETCHES=true
if [ "$MODE" = "dry-run" ]; then
  export INGEST_DATABASE_WRITES=disabled
  DRY="--dry-run"
else
  export INGEST_DATABASE_WRITES=enabled
  DRY=""
fi
# One allowlist for every state, kept in the workflow file so both places stay in step.
SOURCE_HOST_ALLOWLIST=$(grep -m1 'SOURCE_HOST_ALLOWLIST:' .github/workflows/live-ingest.yml | sed 's/.*SOURCE_HOST_ALLOWLIST: *//')
export SOURCE_HOST_ALLOWLIST

for state in $STATES; do
  echo "=== $state $(date -u +%FT%TZ)"
  corepack pnpm --filter @jail-atlas/ingest-worker exec tsx src/cli.ts run --state="$state" $DRY \
    > "/tmp/ingest-$state.log" 2>&1
  status=$?
  INGEST_STATE="$state" node .github/scripts/ingest-report.mjs "/tmp/ingest-$state.log" 2>/dev/null | grep -E '^\|' || true
  [ $status -ne 0 ] && echo "state $state finished with failures"
done

[ "$MODE" = "dry-run" ] && exit 0

echo "=== prune snapshots"
(cd packages/database && node scripts/prune-snapshots.mjs --apply) || echo "prune failed"

if [ -n "${REVALIDATE_SECRET:-}" ]; then
  echo "=== purge and warm"
  curl --fail --silent --show-error --max-time 30 -X POST \
    -H "Authorization: Bearer $REVALIDATE_SECRET" "$SITE_INTERNAL_URL/api/revalidate/" || echo "purge failed"
  urls=$(curl --fail --silent --max-time 60 "$SITE_INTERNAL_URL/sitemap.xml" |
    grep -oE '<loc>[^<]+</loc>' | sed -E 's#</?loc>##g; s#^https://[^/]+#'"$SITE_INTERNAL_URL"'#')
  count=0
  for url in $urls; do
    curl --silent --output /dev/null --max-time 60 "$url" || true
    count=$((count + 1))
  done
  echo "rendered $count pages"
fi
