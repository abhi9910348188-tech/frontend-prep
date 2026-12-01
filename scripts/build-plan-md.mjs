// Generates /plan/*.md from tracker/plan-data.js so the markdown and the tracker never drift apart.
// Usage: npm run plan:md
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const PLAN = require("../tracker/plan-data.js");
const Metrics = require("../tracker/metrics.js");

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "plan");
mkdirSync(outDir, { recursive: true });

const pad = (n) => String(n).padStart(2, "0");
const blockLabel = Object.fromEntries(PLAN.blocks.map((b) => [b.id, b.label]));
const pretty = (iso) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const fmt = Metrics.formatMinutes;

// Per-day files
for (const d of PLAN.days) {
  const iso = Metrics.dateForDay(PLAN, d.day);
  const prev = d.day > 1 ? `[← Day ${d.day - 1}](day-${pad(d.day - 1)}.md)` : "";
  const next = d.day < PLAN.days.length ? `[Day ${d.day + 1} →](day-${pad(d.day + 1)}.md)` : "";
  const md = `# Day ${d.day} · ${pretty(iso)} · ${d.theme}

Question-bank sections: ${d.sections.join(", ")} · Machine-coding build: **${d.build}**

## Your files

${(d.files || []).map((f) => `- [${f.replace(/^practice\//, "")}](../${f})`).join("\n")}

Run today's JS and DSA tests: \`npm run day -- ${d.day}\` · Machine coding: \`npm run mc\`

## Tasks

${d.tasks.map((t) => `- [ ] **${blockLabel[t.block]}:** ${t.text}`).join("\n")}

## Log

| Block | Planned | Actual |
| --- | --- | --- |
${PLAN.blocks.map((b) => `| ${b.label} | ${fmt(b.minutes)} | |`).join("\n")}

- Applications sent:
- Referral messages:
- Energy (1–5):

## Notes

-

---

${["[Plan overview](README.md)", prev, next].filter(Boolean).join(" · ")}
`;
  writeFileSync(join(outDir, `day-${pad(d.day)}.md`), md);
}

// Overview
const planned = Metrics.plannedFocusMinutes(PLAN);
const overview = `# ${PLAN.title}

${pretty(PLAN.startDate)} – ${pretty(Metrics.dateForDay(PLAN, PLAN.days.length))} · Source question bank: [open](${PLAN.questionBankUrl}) · Live plan doc: [open](${PLAN.planDocUrl})

> Generated from \`tracker/plan-data.js\` by \`npm run plan:md\`. Edit the data file, not this one.

## Daily schedule (${fmt(planned)} planned)

| Time | Block | What you do |
| --- | --- | --- |
${PLAN.blocks.map((b) => `| ${b.time} | ${b.label} | ${b.what} |`).join("\n")}

Breaks: 10:30–10:45, lunch 13:00–14:00, walk 16:30–17:00, family 18:00–20:00.

## The 15 days

| Day | Date | Theme | Sections | Build |
| --- | --- | --- | --- | --- |
${PLAN.days
  .map((d) => `| [${d.day}](day-${pad(d.day)}.md) | ${pretty(Metrics.dateForDay(PLAN, d.day))} | ${d.theme} | ${d.sections.join(", ")} | ${d.build} |`)
  .join("\n")}

Phases: ${PLAN.phases.map((p) => `${p.name} (Days ${p.days[0]}–${p.days[1]})`).join(" → ")}.
Machine coding (section 10) and DSA (section 11) run every afternoon.

## Rules

${PLAN.rules.map((r, i) => `${i + 1}. ${r}`).join("\n")}

**After Day 15:** 1 polyfill, 1 build or design, 1 DSA problem and 1–2 hours of applications every day, plus a full mock every Saturday, until you get an offer.
`;
writeFileSync(join(outDir, "README.md"), overview);

console.log(`Wrote plan/README.md and ${PLAN.days.length} day files.`);
