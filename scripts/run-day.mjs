// Run every JS + DSA test for one plan day:  npm run day -- 3   (add --watch to re-run on save)
import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const watch = args.includes("--watch");
const day = Number(args.find((a) => /^\d+$/.test(a)));
if (!day) {
  console.error("Usage: npm run day -- <day number> [--watch]");
  process.exit(1);
}
const dd = String(day).padStart(2, "0");
const files = [];
const jsDir = join("practice", "js", `day-${dd}`);
if (existsSync(jsDir)) readdirSync(jsDir).filter((f) => f.endsWith(".test.mjs")).forEach((f) => files.push(join(jsDir, f)));
readdirSync(join("practice", "dsa"))
  .filter((f) => f.startsWith(`day-${dd}-`) && f.endsWith(".test.mjs"))
  .forEach((f) => files.push(join("practice", "dsa", f)));

if (!files.length) {
  console.log(`No JS or DSA tests for Day ${day}. Machine coding: npm run mc. Hooks/TS (Days 6, 8): npm run mc:test.`);
  process.exit(0);
}
console.log(`Day ${day}: ${files.length} test file(s)\n`);
const r = spawnSync(process.execPath, ["--test", ...(watch ? ["--watch"] : []), ...files], { stdio: "inherit" });
process.exit(r.status ?? 1);
