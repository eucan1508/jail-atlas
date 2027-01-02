#!/usr/bin/env node
// Crawls a running copy of the site and measures its editorial text: how much of each page is
// shared template, which pages are near-copies, repeated FAQ answers, metadata, and links.
// Rosters, navigation, and the footer are left out of the text comparison.
//
//   node scripts/content-audit.mjs --base http://localhost:3000 --out ../../docs/content-quality/audit --label before
//
// Nothing here reads or stores a person's record: roster sections are skipped before any text is kept.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((pairs, value, index, all) => {
    if (value.startsWith("--")) pairs.push([value.slice(2), all[index + 1] ?? "true"]);
    return pairs;
  }, [])
);
const base = (args.base ?? "http://localhost:3000").replace(/\/$/, "");
const outDir = args.out ?? "audit";
const label = args.label ?? "run";
const maxPages = Number(args.max ?? 1200);
const concurrency = Number(args.concurrency ?? 4);

const VOID = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "source",
  "track",
  "wbr"
]);
const STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming"
];
const STATE_PATTERN = new RegExp(`\\b(?:${STATES.join("|")})\\b`, "g");

function decode(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, " ");
}

function attribute(attributes, name) {
  const match = attributes.match(new RegExp(`\\b${name}="([^"]*)"`, "i"));
  return match ? decode(match[1]) : null;
}

/** Elements whose text is not editorial: chrome, forms, and anything that lists people. */
function excluded(tag, attributes) {
  if (["script", "style", "nav", "form", "noscript", "svg", "template"].includes(tag)) return true;
  const classes = attribute(attributes, "class") ?? "";
  if (tag === "header" && /\bsite-header\b/.test(classes)) return true;
  if (tag === "footer") return true;
  return /\b(?:roster-section|roster-table|roster-explorer|breadcrumbs|skip-link)\b/.test(classes);
}

function parsePage(html) {
  const head = html.slice(0, html.indexOf("</head>") + 7);
  const page = {
    title: decode(head.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "").trim(),
    description: attribute(head.match(/<meta name="description"[^>]*>/)?.[0] ?? "", "content"),
    canonical: attribute(head.match(/<link rel="canonical"[^>]*>/)?.[0] ?? "", "href"),
    robots: attribute(head.match(/<meta name="robots"[^>]*>/)?.[0] ?? "", "content"),
    ogTitle: attribute(head.match(/<meta property="og:title"[^>]*>/)?.[0] ?? "", "content"),
    schemaTypes: [...new Set([...html.matchAll(/"@type":"([A-Za-z]+)"/g)].map((m) => m[1]))],
    headings: [],
    links: [],
    faq: [],
    text: ""
  };
  const tokens = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g;
  const stack = [];
  let skipDepth = 0;
  let inMain = false;
  let last = 0;
  let heading = null;
  let faq = null;
  const chunks = [];
  const push = (raw) => {
    if (!inMain || skipDepth > 0) return;
    const text = decode(raw).replace(/\s+/g, " ");
    if (!text.trim()) return;
    chunks.push(text);
    if (heading) heading.text += text;
    if (faq?.inSummary) faq.question += text;
    else if (faq) faq.answer += text;
  };
  for (const token of html.matchAll(tokens)) {
    push(html.slice(last, token.index));
    last = token.index + token[0].length;
    if (token[0].startsWith("<!--")) continue;
    const closing = token[1] === "/";
    const tag = token[2].toLowerCase();
    const attributes = token[3] ?? "";
    if (!closing) {
      if (tag === "a") {
        const href = attribute(attributes, "href");
        if (href) page.links.push({ href, inMain: inMain && skipDepth === 0 });
      }
      if (VOID.has(tag) || attributes.trimEnd().endsWith("/")) continue;
      const skip = skipDepth > 0 || excluded(tag, attributes);
      stack.push({ tag, skip: skip && skipDepth === 0 });
      if (skip) skipDepth += skipDepth > 0 || excluded(tag, attributes) ? 1 : 0;
      if (tag === "main") inMain = true;
      if (/^h[1-6]$/.test(tag) && inMain && skipDepth === 0)
        heading = { level: Number(tag[1]), text: "" };
      if (
        tag === "details" &&
        inMain &&
        skipDepth === 0 &&
        /\bfaq-item\b/.test(attribute(attributes, "class") ?? "")
      ) {
        faq = { question: "", answer: "", inSummary: false };
      }
      if (tag === "summary" && faq) faq.inSummary = true;
      if (
        ["p", "li", "h1", "h2", "h3", "h4", "dt", "dd", "td", "th", "summary", "div"].includes(tag)
      )
        push(" \n ");
    } else {
      // Close back to the matching open tag; stray closers are ignored.
      const at = stack.map((entry) => entry.tag).lastIndexOf(tag);
      if (at < 0) continue;
      while (stack.length > at) {
        stack.pop();
        if (skipDepth > 0) skipDepth -= 1;
      }
      if (tag === "main") inMain = false;
      if (/^h[1-6]$/.test(tag) && heading) {
        page.headings.push({ level: heading.level, text: heading.text.trim() });
        heading = null;
      }
      if (tag === "summary" && faq) faq.inSummary = false;
      if (tag === "details" && faq) {
        page.faq.push({ question: faq.question.trim(), answer: faq.answer.trim() });
        faq = null;
      }
      if (["p", "li", "h1", "h2", "h3", "h4", "dd", "td", "summary", "div"].includes(tag))
        push(" \n ");
    }
  }
  page.text = chunks
    .join("")
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();
  return page;
}

function pageType(path) {
  if (path === "/") return "home";
  if (/^\/[^/]+\/[^/]+\/custody\/$/.test(path)) return "custody";
  if (/^\/[^/]+\/[^/]+\/jail-guide\/$/.test(path)) return "jail-guide";
  if (/^\/coverage\/[^/]+\/$/.test(path)) return "state";
  if (/^\/charge-terms\/[^/]+\/$/.test(path)) return "charge-terms";
  if (/^\/guides\/[^/]+\/$/.test(path)) return "guide";
  return "other";
}

/** Lowercased words with the page's own place names and all numbers masked, so a text that only
 * swaps the county or state name still compares as the same text. */
function normalizedWords(text, path) {
  let value = text.replace(STATE_PATTERN, " statename ");
  const county = path.match(/^\/[^/]+\/([^/]+)\/(?:custody|jail-guide)\/$/)?.[1];
  if (county) {
    for (const word of county.replace(/-(?:county|parish)$/, "").split("-")) {
      if (word.length > 2) value = value.replace(new RegExp(`\\b${word}\\b`, "gi"), " placename ");
    }
  }
  return value
    .toLowerCase()
    .replace(/\d[\d,.:/-]*/g, " # ")
    .replace(/[^a-z#'\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function shingles(words, size = 5) {
  const set = new Set();
  for (let index = 0; index + size <= words.length; index += 1)
    set.add(words.slice(index, index + size).join(" "));
  return set;
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  const [small, large] = a.size < b.size ? [a, b] : [b, a];
  for (const item of small) if (large.has(item)) shared += 1;
  return shared / (a.size + b.size - shared);
}

async function get(path) {
  try {
    const response = await fetch(base + path, {
      redirect: "manual",
      headers: { "user-agent": "JailAtlasContentAudit/1.0" }
    });
    const location = response.headers.get("location");
    const html =
      response.status === 200 && (response.headers.get("content-type") ?? "").includes("html")
        ? await response.text()
        : "";
    return { status: response.status, location, html };
  } catch (error) {
    return { status: 0, location: null, html: "", error: String(error) };
  }
}

function internalPath(href, from) {
  if (/^(?:mailto:|tel:|#|javascript:)/i.test(href)) return null;
  let url;
  try {
    url = new URL(href, base + from);
  } catch {
    return null;
  }
  if (url.origin !== new URL(base).origin && url.hostname !== "jailatlas.com") return null;
  if (
    /\.(?:xml|txt|png|svg|ico|jpg|webp|css|js|pdf)$/i.test(url.pathname) ||
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/_next/")
  )
    return null;
  return url.pathname;
}

const sitemapXml = await fetch(base + "/sitemap.xml")
  .then((r) => r.text())
  .catch(() => "");
const sitemapPaths = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname
);
const queue = ["/", ...sitemapPaths];
const seen = new Set(queue);
const pages = new Map();
const inbound = new Map();

async function worker() {
  for (;;) {
    const path = queue.shift();
    if (path === undefined) return;
    const result = await get(path);
    const record = {
      path,
      status: result.status,
      location: result.location,
      type: pageType(path),
      inSitemap: sitemapPaths.includes(path)
    };
    if (result.html) {
      Object.assign(record, parsePage(result.html));
      for (const link of record.links) {
        const target = internalPath(link.href, path);
        if (!target) continue;
        if (!inbound.has(target)) inbound.set(target, new Set());
        if (target !== path) inbound.get(target).add(path);
        if (!seen.has(target) && seen.size < maxPages) {
          seen.add(target);
          queue.push(target);
        }
      }
    }
    pages.set(path, record);
  }
}
// Workers drain a shared queue; an idle worker exits, so loop until the queue stays empty.
for (;;) {
  await Promise.all(Array.from({ length: concurrency }, worker));
  if (queue.length === 0) break;
}

const ok = [...pages.values()].filter((page) => page.status === 200 && page.text !== undefined);
for (const page of ok) {
  page.words = page.text.split(/\s+/).filter(Boolean).length;
  page.shingles = shingles(normalizedWords(page.text, page.path));
  page.indexable = !/noindex/i.test(page.robots ?? "");
}

// Template share: the part of a page's text that most pages of the same type also carry.
const byType = new Map();
for (const page of ok) byType.set(page.type, [...(byType.get(page.type) ?? []), page]);
for (const [, group] of byType) {
  if (group.length < 4) continue;
  const counts = new Map();
  for (const page of group)
    for (const item of page.shingles) counts.set(item, (counts.get(item) ?? 0) + 1);
  for (const page of group) {
    let shared = 0;
    for (const item of page.shingles) if (counts.get(item) >= group.length * 0.5) shared += 1;
    page.templateShare = page.shingles.size ? shared / page.shingles.size : 0;
    page.uniqueWordsEstimate = Math.round(page.words * (1 - page.templateShare));
  }
}

const nearDuplicates = [];
for (let a = 0; a < ok.length; a += 1) {
  for (let b = a + 1; b < ok.length; b += 1) {
    const score = jaccard(ok[a].shingles, ok[b].shingles);
    if (score >= 0.6)
      nearDuplicates.push({ a: ok[a].path, b: ok[b].path, similarity: Number(score.toFixed(3)) });
  }
}
nearDuplicates.sort((x, y) => y.similarity - x.similarity);

function repeated(values) {
  const groups = new Map();
  for (const [key, path] of values) {
    if (!key) continue;
    groups.set(key, [...(groups.get(key) ?? []), path]);
  }
  return [...groups]
    .filter(([, paths]) => paths.length > 1)
    .map(([value, paths]) => ({ value, count: paths.length, paths: paths.slice(0, 6) }));
}
const mask = (text, path) => normalizedWords(text, path).join(" ");
const faqAnswers = repeated(
  ok.flatMap((page) => page.faq.map((item) => [mask(item.answer, page.path), page.path]))
);
const faqQuestions = repeated(
  ok.flatMap((page) => page.faq.map((item) => [mask(item.question, page.path), page.path]))
);
const indexable = ok.filter((page) => page.indexable);

const median = (numbers) => {
  const sorted = [...numbers].sort((x, y) => x - y);
  return sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;
};
const typeSummary = [...byType].map(([type, group]) => ({
  type,
  pages: group.length,
  indexable: group.filter((page) => page.indexable).length,
  medianWords: median(group.map((page) => page.words)),
  medianTemplateShare:
    group[0].templateShare === undefined
      ? null
      : Number(median(group.map((page) => page.templateShare)).toFixed(3)),
  medianUniqueWords:
    group[0].uniqueWordsEstimate === undefined
      ? null
      : median(group.map((page) => page.uniqueWordsEstimate))
}));

const all = [...pages.values()];
const report = {
  label,
  base,
  generatedAt: new Date().toISOString(),
  totals: {
    crawled: all.length,
    ok: ok.length,
    indexable: indexable.length,
    inSitemap: sitemapPaths.length,
    notFound: all.filter((page) => page.status === 404).length,
    redirects: all.filter((page) => page.status >= 300 && page.status < 400).length,
    failed: all.filter((page) => page.status === 0 || page.status >= 500).length
  },
  typeSummary,
  nearDuplicatePairs: {
    at80: nearDuplicates.filter((pair) => pair.similarity >= 0.8).length,
    at60: nearDuplicates.length,
    top: nearDuplicates.slice(0, 40)
  },
  faq: {
    items: ok.reduce((sum, page) => sum + page.faq.length, 0),
    repeatedAnswers: faqAnswers.length,
    repeatedAnswerInstances: faqAnswers.reduce((sum, item) => sum + item.count, 0),
    repeatedQuestions: faqQuestions.length,
    topRepeatedAnswers: faqAnswers
      .sort((x, y) => y.count - x.count)
      .slice(0, 15)
      .map((item) => ({ ...item, value: item.value.slice(0, 160) }))
  },
  metadata: {
    duplicateTitles: repeated(indexable.map((page) => [page.title, page.path])),
    duplicateDescriptions: repeated(indexable.map((page) => [page.description, page.path])),
    missingDescription: indexable.filter((page) => !page.description).map((page) => page.path),
    canonicalMismatch: indexable
      .filter((page) => !page.canonical || new URL(page.canonical).pathname !== page.path)
      .map((page) => page.path),
    h1Problems: ok
      .filter((page) => page.headings.filter((h) => h.level === 1).length !== 1)
      .map((page) => page.path),
    headingSkips: ok
      .filter((page) =>
        page.headings.some((h, i, list) => i > 0 && h.level > list[i - 1].level + 1)
      )
      .map((page) => page.path)
  },
  links: {
    broken: all
      .filter((page) => page.status === 404 || page.status === 0 || page.status >= 500)
      .map((page) => ({
        path: page.path,
        status: page.status,
        linkedFrom: [...(inbound.get(page.path) ?? [])].slice(0, 5)
      })),
    redirected: all
      .filter((page) => page.status >= 300 && page.status < 400)
      .map((page) => ({
        path: page.path,
        to: page.location,
        linkedFrom: [...(inbound.get(page.path) ?? [])].slice(0, 3)
      })),
    orphans: indexable
      .filter((page) => page.path !== "/" && (inbound.get(page.path)?.size ?? 0) === 0)
      .map((page) => page.path),
    sitemapNotIndexable: ok
      .filter((page) => page.inSitemap && !page.indexable)
      .map((page) => page.path),
    indexableNotInSitemap: indexable.filter((page) => !page.inSitemap).map((page) => page.path)
  },
  pages: ok
    .map((page) => ({
      path: page.path,
      type: page.type,
      indexable: page.indexable,
      words: page.words,
      templateShare:
        page.templateShare === undefined ? null : Number(page.templateShare.toFixed(3)),
      uniqueWordsEstimate: page.uniqueWordsEstimate ?? null,
      faqItems: page.faq.length,
      inboundLinks: inbound.get(page.path)?.size ?? 0,
      title: page.title,
      schemaTypes: page.schemaTypes
    }))
    .sort((x, y) => x.path.localeCompare(y.path))
};

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, `${label}.json`), JSON.stringify(report, null, 2) + "\n");
console.log(
  JSON.stringify(
    {
      totals: report.totals,
      typeSummary,
      nearDuplicatePairs: {
        at80: report.nearDuplicatePairs.at80,
        at60: report.nearDuplicatePairs.at60
      },
      faq: {
        items: report.faq.items,
        repeatedAnswers: report.faq.repeatedAnswers,
        repeatedAnswerInstances: report.faq.repeatedAnswerInstances
      },
      duplicateTitles: report.metadata.duplicateTitles.length,
      duplicateDescriptions: report.metadata.duplicateDescriptions.length,
      canonicalMismatch: report.metadata.canonicalMismatch.length,
      h1Problems: report.metadata.h1Problems.length,
      broken: report.links.broken.length,
      orphans: report.links.orphans.length
    },
    null,
    1
  )
);
