// Applies bNN.apply.json files to county-guides.ts. Usage: tsx apply.mts <repo apps/web> <apply.json...>
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const [web, ...files] = process.argv.slice(2);
const path = `${web}/src/lib/county-guides.ts`;
const mod = await import(pathToFileURL(path).href);
const profiles: Record<string, any> = {};
for (const key of mod.countyGuideKeys) {
  const [s, c] = key.split("/");
  profiles[key] = JSON.parse(JSON.stringify(mod.findCountyGuide(s, c)));
}
const problems: string[] = [];
let stats = { edits: 0, sections: 0, appended: 0, faqAdded: 0, faqRemoved: 0, counties: 0 };
const today = process.env.REVIEWED_AT ?? "";
for (const f of files) {
  const data = JSON.parse(readFileSync(f, "utf8"));
  for (const [key, ops] of Object.entries<any>(data)) {
    const p = profiles[key];
    if (!p) { problems.push(`${key}: no such county`); continue; }
    let touched = false;
    for (const e of ops.edits ?? []) {
      const before = JSON.stringify(p);
      const find = JSON.stringify(e.find).slice(1, -1);
      const n = before.split(find).length - 1;
      if (n !== 1) { problems.push(`${key}: find occurs ${n} times: ${e.find.slice(0, 70)}`); continue; }
      Object.assign(p, JSON.parse(before.replace(find, () => JSON.stringify(e.replace).slice(1, -1))));
      stats.edits++; touched = true;
    }
    for (const a of ops.appendToSection ?? []) {
      const sec = p.sections.find((x: any) => x.title === a.title);
      if (!sec) { problems.push(`${key}: no section "${a.title}"`); continue; }
      if (a.sourceUrl && a.sourceUrl !== sec.sourceUrl) { problems.push(`${key}: append source differs for "${a.title}"`); continue; }
      sec.body = `${sec.body.trim()} ${a.text.trim()}`; stats.appended++; touched = true;
    }
    for (const s of ops.addSections ?? []) {
      if (p.sections.some((x: any) => x.title === s.title)) { problems.push(`${key}: section exists "${s.title}"`); continue; }
      p.sections.push({ title: s.title, body: s.body, sourceLabel: s.sourceLabel, sourceUrl: s.sourceUrl });
      stats.sections++; touched = true;
    }
    for (const q of ops.removeFaq ?? []) {
      const i = p.faq.findIndex((x: any) => x.question === q);
      if (i < 0) { problems.push(`${key}: no faq "${q}"`); continue; }
      p.faq.splice(i, 1); stats.faqRemoved++; touched = true;
    }
    for (const q of ops.addFaq ?? []) { p.faq.push({ question: q.question, answer: q.answer }); stats.faqAdded++; touched = true; }
    if (touched) { stats.counties++; if (today) p.reviewedAt = today; }
  }
}
// Reader-facing text names a site without "www." or a scheme (a unit test enforces it).
for (const p of Object.values(profiles)) {
  const clean = (t: string) => t.replace(/https?:\/\//g, "").replace(/\bwww\./g, "");
  p.overview = clean(p.overview);
  for (const s of p.sections) s.body = clean(s.body);
  for (const q of p.faq) { q.question = clean(q.question); q.answer = clean(q.answer); }
}
const src = readFileSync(path, "utf8");
const start = src.indexOf("const profiles: Readonly<Record<string, CountyGuideProfile>> = ");
const end = src.indexOf("\nexport function findCountyGuide");
const head = "const profiles: Readonly<Record<string, CountyGuideProfile>> = ";
writeFileSync(path, src.slice(0, start) + head + JSON.stringify(profiles, null, 2) + ";\n" + src.slice(end));
console.log(JSON.stringify(stats)); console.log(problems.join("\n") || "no problems");
