#!/usr/bin/env node
/**
 * Checks that the official pages cited in the state guides, charge guides, and editorial guides
 * still answer. Run it from a network in the United States (the GitHub workflow "External link
 * check" does); many state sites refuse connections from elsewhere.
 *
 *   node scripts/check-external-links.mjs [--json report.json]
 *
 * One request per address, a few at a time, never more than one at once to the same host. A
 * missing page (404, 410) or a name that no longer resolves fails the run. A refusal (401, 403,
 * 406, 429), a server error, or a timeout is reported as "could not check" and does not fail,
 * because those say nothing about whether the page exists.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sources = [
  "src/lib/state-guides.ts",
  "src/lib/charge-guides.ts",
  "src/lib/guides.ts",
  "src/lib/guide-articles-a.ts",
  "src/lib/guide-articles-b.ts"
];
const userAgent = "JailAtlasLinkCheck/1.0 (+https://jailatlas.com/contact/)";
const timeoutMs = 25_000;

/**
 * Hosts that answer 404 to automated requests for pages a person can open in a browser. A 404
 * from one of these is reported as "could not check" and has to be looked at by hand.
 * drc.ohio.gov: three pages read in a browser on 2027-01-02 returned 404 to this script the same day.
 */
const unreliableHosts = new Set(["drc.ohio.gov"]);

function collect() {
  const found = new Map();
  for (const file of sources) {
    let text;
    try {
      text = readFileSync(join(root, file), "utf8");
    } catch {
      continue;
    }
    for (const match of text.matchAll(/"(https?:\/\/[^"\s]+)"/g)) {
      const url = match[1];
      if (!found.has(url)) found.set(url, file);
    }
  }
  return [...found.entries()].map(([url, file]) => ({ url, file }));
}

async function check(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      headers: { "user-agent": userAgent, accept: "text/html,application/pdf;q=0.9,*/*;q=0.5" },
      redirect: "follow",
      signal: controller.signal
    });
    await response.body?.cancel();
    const finalUrl = response.url && response.url !== url ? response.url : undefined;
    if (response.ok) return { result: "ok", status: response.status, finalUrl };
    if ([404, 410].includes(response.status)) {
      const result = unreliableHosts.has(new URL(url).host) ? "unchecked" : "missing";
      return { result, status: response.status };
    }
    return { result: "unchecked", status: response.status };
  } catch (error) {
    const code = error?.cause?.code ?? error?.name ?? "error";
    if (code === "ENOTFOUND") return { result: "missing", status: code };
    return { result: "unchecked", status: code };
  } finally {
    clearTimeout(timer);
  }
}

const links = collect();
const byHost = new Map();
for (const link of links) {
  const host = new URL(link.url).host;
  byHost.set(host, [...(byHost.get(host) ?? []), link]);
}

const results = [];
const queues = [...byHost.values()];
async function worker() {
  for (;;) {
    const queue = queues.shift();
    if (!queue) return;
    for (const link of queue) {
      results.push({ ...link, ...(await check(link.url)) });
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));

const count = (result) => results.filter((entry) => entry.result === result).length;
console.log(
  `${results.length} links: ${count("ok")} ok, ${count("missing")} missing, ${count("unchecked")} could not check`
);
for (const entry of results.filter((item) => item.result !== "ok")) {
  console.log(`${entry.result.toUpperCase()} ${entry.status} ${entry.url} (${entry.file})`);
}
for (const entry of results.filter((item) => item.result === "ok" && item.finalUrl)) {
  console.log(`MOVED ${entry.url} -> ${entry.finalUrl}`);
}

const jsonIndex = process.argv.indexOf("--json");
if (jsonIndex > 0 && process.argv[jsonIndex + 1]) {
  writeFileSync(process.argv[jsonIndex + 1], `${JSON.stringify(results, null, 2)}\n`);
}
process.exit(count("missing") > 0 ? 1 : 0);
