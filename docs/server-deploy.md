# Self-hosted deployment

JailAtlas moved off Neon on 2026-12-21, after the free plan's monthly quota ran out and every read
and refresh was refused. The site and its Postgres database now run on the owner's server, next to
the other projects there; the twice-daily roster refresh runs in GitHub Actions and writes to that
database through an SSH tunnel. Files are in `deploy/server/`. No secret, host address, or personal
data belongs in this repository.

## Layout on the server

- Code: `/opt/jailatlas` (a clone of this repository).
- Secrets: `/opt/jailatlas/.env` (from `deploy/server/env.example`, `chmod 600`).
- Database: Postgres 17 in the `db` service, published only on `127.0.0.1:5436`.
- Site: the `web` service (container `jailatlas-web`, port 3100) on the shared `edge` network,
  served by the shared Caddy through Cloudflare.
- Refresh: the GitHub `Approved live ingest` workflow at 05:23 and 17:23 UTC. It fetches the county
  sources from GitHub's US runners and writes to this database through an SSH tunnel (see "Database
  tunnel for GitHub Actions"). The server's own network is refused by about 40 of the county
  sources, so the refresh must not run from the server on a schedule.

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
10. Set up the database tunnel and the GitHub secrets (next section), then turn on the scheduled
    refresh with the `LIVE_INGEST_ENABLED` secret. Do not add a server cron for the refresh.

## Database tunnel for GitHub Actions

GitHub's runners reach Postgres through SSH with a dedicated account that can only forward to
`127.0.0.1:5436`: no shell, no other ports. Purging and warming the cache use the public site
address, so no port of the site needs to be opened.

On the server (as a sudo user):

1. Create the account:
   `sudo adduser --system --group --shell /usr/sbin/nologin --home /home/jailatlas-tunnel jailatlas-tunnel`
2. Put the tunnel's public key in `/home/jailatlas-tunnel/.ssh/authorized_keys` (directory `700`,
   file `600`, both owned by `jailatlas-tunnel`) as one line:

   ```text
   restrict,port-forwarding,permitopen="127.0.0.1:5436",command="/bin/false" ssh-ed25519 AAAA... jailatlas-github-tunnel
   ```

3. Add to the end of `/etc/ssh/sshd_config` (keep any `AllowUsers` list in step: add the account to
   it), check with `sudo sshd -t`, then `sudo systemctl reload ssh`:

   ```text
   Match User jailatlas-tunnel
       AllowTcpForwarding local
       PermitOpen 127.0.0.1:5436
       X11Forwarding no
       AllowAgentForwarding no
       PermitTTY no
       ForceCommand /bin/false
   ```

4. The SSH port must accept connections from GitHub's runners (any address); check the firewall and
   fail2ban rules for it.
5. Print the host key line for the `DB_TUNNEL_KNOWN_HOSTS` secret, with the server's public address
   in front: `awk -v h=<server address> '{print h, $1, $2}' /etc/ssh/ssh_host_ed25519_key.pub`

Repository secrets (Settings → Secrets and variables → Actions); none of these values belongs in the
repository or in a chat:

| Secret                  | Value                                                                           |
| ----------------------- | ------------------------------------------------------------------------------- |
| `DB_TUNNEL_SSH_KEY`     | The tunnel's private key (whole file, including the BEGIN and END lines)        |
| `DB_TUNNEL_HOST`        | The server's public address                                                     |
| `DB_TUNNEL_KNOWN_HOSTS` | The line from step 5                                                            |
| `DB_TUNNEL_USER`        | Optional; `jailatlas-tunnel` when unset                                         |
| `DB_TUNNEL_PORT`        | Optional; `22` when unset                                                       |
| `DATABASE_URL`          | `postgresql://jailatlas:<POSTGRES_PASSWORD from .env>@127.0.0.1:5436/jailatlas` |
| `REVALIDATE_SECRET`     | The same value as in `.env`                                                     |
| `LIVE_INGEST_ENABLED`   | `true`, only after the checks below pass                                        |

Checks, in order:

1. Run `Database health check` (Actions → Run workflow). It opens the tunnel and reads the database;
   a failure in "Open database tunnel" points to the account, the key, the host key or the firewall.
2. Run `Approved live ingest` with one state and `dry-run`.
3. Run it with `ALL` and `write`, read the county results, then set `LIVE_INGEST_ENABLED=true`.
4. Remove the old refresh line from the deploy user's crontab (`crontab -e`), so the refresh never
   runs from two places.

## Updates

`git pull && C build web && C up -d web` (the worker uses the same image).

## One state, or a dry run

`C run --rm worker sh deploy/server/run-ingest.sh LA dry-run`

## Notes

- The scheduled refresh runs only in GitHub Actions. `deploy/server/run-ingest.sh` stays as a manual
  fallback (for example when GitHub is down); its sources that refuse the server's network will fail
  there.
- Every workflow that reads `DATABASE_URL` opens the tunnel first (`.github/actions/db-tunnel`).
- After a record removal, purge the cache with
  `C run --rm worker sh -c 'curl -X POST -H "Authorization: Bearer $REVALIDATE_SECRET" $SITE_INTERNAL_URL/api/revalidate/'`.
