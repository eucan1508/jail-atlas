# Self-hosted deployment

JailAtlas moved off Neon on 2026-12-21, after the free plan's monthly quota ran out and every read
and refresh was refused. The site, its Postgres database, and the twice-daily roster refresh now run
together on the owner's server, next to the other projects there. Files are in `deploy/server/`. No
secret, host address, or personal data belongs in this repository.

## Layout on the server

- Code: `/opt/jailatlas` (a clone of this repository).
- Secrets: `/opt/jailatlas/.env` (from `deploy/server/env.example`, `chmod 600`).
- Database: Postgres 17 in the `db` service, published only on `127.0.0.1:5436`.
- Site: the `web` service (container `jailatlas-web`, port 3100) on the shared `edge` network,
  served by the shared Caddy through Cloudflare.
- Refresh: host cron runs `deploy/server/run-ingest.sh` in the `worker` service at 05:23 and 17:23
  UTC (away from other projects' 11:30 UTC job).

All commands run from `/opt/jailatlas`; `C` stands for `docker compose -f compose.server.yaml`.

## First install

1. `git clone https://github.com/eucan1508/jail-atlas.git /opt/jailatlas`
2. Create `.env` from `deploy/server/env.example`. Copy `BRAND_NAME`, `CURSOR_SIGNING_SECRET`, and
   `CORRECTION_FORM_HMAC_SECRET` from Vercel's Production environment; generate new
   `POSTGRES_PASSWORD` and `REVALIDATE_SECRET` with `openssl rand -hex 32`.
3. `C build web && C up -d db`
4. Create the schema: `C run --rm worker corepack pnpm db:migrate`
5. Approve every county in the live state lists:
   `C run --rm worker corepack pnpm --filter @jail-atlas/ingest-worker source:approve-all -- --confirm=APPROVE_ALL`
6. First refresh (about an hour): `C run --rm worker sh deploy/server/run-ingest.sh`
7. Start the site: `C up -d web` (it builds on start, about 2 minutes), then check
   `docker exec jailatlas-web curl -s -o /dev/null -w '%{http_code}' http://localhost:3100/`.
8. Caddy: copy `deploy/server/jailatlas.caddy.example` to the shared sites folder as
   `jailatlas.caddy`, match its certificate lines to the other site files, and reload Caddy.
9. Run `sh deploy/server/run-ingest.sh` once more through the worker so it purges and warms the
   now-running site, then point Cloudflare's DNS for jailatlas.com and www to the server.
10. Cron (`crontab -e` as the deploy user):

    ```text
    23 5,17 * * * cd /opt/jailatlas && docker compose -f compose.server.yaml run --rm worker sh deploy/server/run-ingest.sh >> /var/log/jailatlas-ingest.log 2>&1
    ```

## Updates

`git pull && C build web && C up -d web` (the worker uses the same image).

## One state, or a dry run

`C run --rm worker sh deploy/server/run-ingest.sh LA dry-run`

## Notes

- The GitHub `Approved live ingest` workflow cannot reach this database. Keep the
  `LIVE_INGEST_ENABLED` repository secret unset so it stays a no-op.
- After a record removal, purge the cache with
  `C run --rm worker sh -c 'curl -X POST -H "Authorization: Bearer $REVALIDATE_SECRET" $SITE_INTERNAL_URL/api/revalidate/'`.
