#!/bin/sh
# Builds and starts the site inside the web container (see compose.server.yaml).
set -eu
corepack pnpm --filter @jail-atlas/web build
exec corepack pnpm --filter @jail-atlas/web exec next start -p 3100 -H 0.0.0.0
