/*
  The human step. Nothing reaches a company file until it passes through here.

  node review.mjs list                     pending proposals, one line each
  node review.mjs show <id>                everything the tracker found and checked
  node review.mjs approve <id>             write the round into db/companies/<company>.json
  node review.mjs reject <id> [reason]     move it to rejected/ with the reason
  node review.mjs approve-checked          approve only proposals that pass the strict rule in extract.mjs
  node review.mjs report                   markdown summary of pending items (used as the PR body)

  <id> can be a unique prefix.
*/
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { TRACK, DB, ROOT, readJSON, writeJSON } from "./lib.mjs";
import { autoApprovable } from "./extract.mjs";

const require = createRequire(import.meta.url);
const check = require(path.join(ROOT, "tools", "check.js"));
const dir = d => path.join(TRACK, d);
const pending = () => fs.existsSync(dir("pending")) ? fs.readdirSync(dir("pending")).filter(f => f.endsWith(".json")).sort().map(f => readJSON(path.join(dir("pending"), f))) : [];

function find(id) {
  const all = pending().filter(p => p.id.startsWith(id));
  if (all.length !== 1) { console.error(all.length ? `"${id}" matches ${all.length} proposals; give more of the id.` : `No pending proposal "${id}".`); process.exit(1); }
  return all[0];
}
const move = (p, to, extra = {}) => {
  fs.rmSync(path.join(dir("pending"), p.id + ".json"));
  writeJSON(path.join(dir(to), p.id + ".json"), { ...p, ...extra, decided: new Date().toISOString() });
};
const flags = p => [p.mode === "rules" ? "rules" : p.extracted.confidence, !p.checks.quote_found && "quote not found", !p.checks.amount_found && "amount not in text", p.checks.possible_duplicate && "possible duplicate"].filter(Boolean).join(", ");

function apply(p, by) {
  const file = path.join(DB, p.company + ".json");
  const before = fs.readFileSync(file, "utf8");
  const b = JSON.parse(before), a = p.apply;
  b.sources = b.sources || {};
  if (b.sources[a.source.key]) a.source.key += "-2", a.funding.src = a.milestone.src = a.source.key;
  const { key, ...src } = a.source;
  b.sources[key] = src;
  b.funding = [...(b.funding || []), a.funding].sort((x, y) => String(x.date).localeCompare(String(y.date)));
  b.milestones = [...(b.milestones || []), a.milestone].sort((x, y) => String(x.date).localeCompare(String(y.date)));
  fs.writeFileSync(file, JSON.stringify(b, null, 1) + "\n");
  const errs = check().filter(e => e.startsWith(p.company + ":"));
  if (errs.length) { fs.writeFileSync(file, before); return errs; }
  move(p, "approved", { approved_by: by });
  return null;
}

const [cmd = "list", id, ...rest] = process.argv.slice(2);
if (cmd === "list") {
  const ps = pending();
  if (!ps.length) console.log("Nothing pending.");
  for (const p of ps) console.log(`${p.id}\n   ${p.company_name}: ${p.extracted.round || "?"} ${p.extracted.amount || "?"} | ${flags(p)}\n   ${p.article.title}\n`);
} else if (cmd === "show") {
  console.log(JSON.stringify(find(id), null, 2));
} else if (cmd === "approve") {
  const p = find(id), errs = apply(p, "person");
  console.log(errs ? `Not applied, the company file failed checks:\n- ${errs.join("\n- ")}` : `Added to db/companies/${p.company}.json. Run node build.js, then deploy.`);
  if (errs) process.exit(1);
} else if (cmd === "reject") {
  const p = find(id); move(p, "rejected", { reason: rest.join(" ") || "rejected" }); console.log(`Rejected ${p.id}.`);
} else if (cmd === "approve-checked") {
  let n = 0;
  for (const p of pending().filter(autoApprovable)) { if (!apply(p, "auto: passed every check")) { n++; console.log(`Auto-approved ${p.id}`); } }
  console.log(`${n} auto-approved. ${pending().length} left for a person.`);
} else if (cmd === "report") {
  const ps = pending(), ok = fs.existsSync(dir("approved")) ? fs.readdirSync(dir("approved")).filter(f => f.endsWith(".json")).length : 0;
  const lines = ["## Funding tracker", "", `${ps.length} proposal(s) need a person. Merging this PR publishes the rounds already written into company files.`, ""];
  for (const p of ps) lines.push(`- **${p.company_name}**: ${p.extracted.round || "?"}, ${p.extracted.amount || "?"} (${flags(p)})  `, `  [${p.article.title}](${p.article.url})  `, `  > ${p.extracted.evidence_quote || "no quote"}  `, `  \`node tools/tracker/review.mjs approve ${p.id}\``, "");
  lines.push(`Approved so far: ${ok}.`);
  console.log(lines.join("\n"));
} else { console.error("Commands: list, show, approve, reject, approve-checked, report"); process.exit(1); }
