/*
  One tracker run: read feeds, keep headlines that name a followed company next to funding words,
  read each article, extract the round, check it, and write a proposal to db/tracker/pending/.
  It never edits a company file. That only happens in review.mjs, after a person (or the strict
  auto-approve rule) says yes.

  Usage:  node run.mjs [--mode auto|claude|rules] [--dry] [--no-google]
*/
import fs from "node:fs";
import path from "node:path";
import { CONFIG, TRACK, loadCompanies, readFeed, googleNewsItems, matchItem, articleText, readJSON, writeJSON } from "./lib.mjs";
import { extractWithClaude, extractWithRules, buildProposal, MODEL } from "./extract.mjs";

const args = process.argv.slice(2);
const flag = n => { const i = args.indexOf(n); return i >= 0 ? (args[i + 1] || true) : null; };
const DRY = args.includes("--dry");
const log = (...a) => console.log(...a);

const credsLikely = () => !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.ANTHROPIC_PROFILE
  || fs.existsSync(path.join(process.env.HOME || "", ".config", "anthropic")));
let mode = flag("--mode") || process.env.TRACKER_MODE || "auto";
if (mode === "auto") mode = credsLikely() ? "claude" : "rules";

const SEEN = path.join(TRACK, "seen.json");
const seen = readJSON(SEEN, {});
const canon = u => String(u).replace(/[?#].*$/, "").replace(/\/$/, "");

async function main() {
  const t0 = Date.now();
  const companies = loadCompanies();
  log(`Following ${companies.length} companies. Mode: ${mode}${mode === "claude" ? ` (${MODEL})` : ""}${DRY ? ", dry run" : ""}.`);

  /* every source URL already cited in a company file, so we never propose what we already have */
  const known = new Set();
  for (const c of companies) for (const s of Object.values(readJSON(c.file, {}).sources || {})) if (s.url) known.add(canon(s.url));

  let items = [];
  for (const f of CONFIG.feeds) {
    try { const got = await readFeed(f); items.push(...got); log(`  ${f.name}: ${got.length} items`); }
    catch (e) { log(`  ${f.name}: failed (${e.message})`); }
  }
  if (!args.includes("--no-google")) {
    const g = await googleNewsItems(companies, log); items.push(...g); log(`  Google News: ${g.length} items`);
  }

  /* match, dedupe, cap */
  const cands = [], seenNow = new Set();
  for (const it of items) {
    const key = canon(it.url);
    if (known.has(key) || seen[key] || seenNow.has(key)) continue;
    for (const c of matchItem(it, companies)) {
      seenNow.add(key);
      cands.push({ item: it, company: c });
    }
  }
  /* the same round shows up in several outlets; keep one headline per company per run, newest first */
  cands.sort((a, b) => (b.item.date || "").localeCompare(a.item.date || ""));
  const perCompany = {}, queue = [];
  for (const x of cands) { if ((perCompany[x.company.id] = (perCompany[x.company.id] || 0) + 1) <= 2) queue.push(x); }
  const work = queue.slice(0, CONFIG.maxCandidatesPerRun);
  log(`${items.length} items, ${cands.length} matched, ${work.length} to read.`);

  const stats = { proposed: 0, not_a_round: 0, errors: 0, input_tokens: 0, output_tokens: 0 };
  for (const { item, company } of work) {
    const key = canon(item.url);
    let article = { ...item, body: `${item.title}. ${item.summary}` };
    try { const a = await articleText(item.url); if (a.body.length > 300) article = { ...item, url: a.finalUrl || item.url, body: a.body }; }
    catch (e) { log(`  [${company.id}] could not read article (${e.message}); using the feed summary`); }

    let r;
    try { r = mode === "claude" ? await extractWithClaude(company, article) : extractWithRules(company, article); }
    catch (e) {
      if (e.message === "NO_CREDENTIALS") { log("  No Claude credentials found; switching this run to rules mode."); mode = "rules"; r = extractWithRules(company, article); }
      else throw e;
    }
    if (r.error) { log(`  [${company.id}] ${r.error}`); stats.errors++; continue; }
    if (r.usage) { stats.input_tokens += r.usage.input; stats.output_tokens += r.usage.output; }

    const x = r.extracted;
    /* a model's "no" is final; a keyword rule's "no" is not, so a later Claude run can look again */
    if (!DRY && (mode === "claude" || (x.is_new_funding_round && x.same_company))) seen[key] = { at: new Date().toISOString().slice(0, 10), company: company.id, round: x.is_new_funding_round && x.same_company };
    if (!x.is_new_funding_round || !x.same_company) { stats.not_a_round++; log(`  [${company.id}] skipped: ${x.reason}`); continue; }

    const proposal = buildProposal(company, item, article, r, mode, key);
    const ck = proposal.checks, id = proposal.id;
    stats.proposed++;
    log(`  [${company.id}] PROPOSED ${x.round || "?"} ${x.amount || "?"} (${x.confidence}${ck.possible_duplicate ? `, possible duplicate of ${ck.possible_duplicate}` : ""})`);
    if (!DRY) writeJSON(path.join(TRACK, "pending", id + ".json"), proposal);
  }

  if (!DRY) writeJSON(SEEN, seen);
  const run = { at: new Date().toISOString(), mode, model: mode === "claude" ? MODEL : "rules", items: items.length, matched: cands.length, read: work.length, ...stats, seconds: Math.round((Date.now() - t0) / 1000) };
  if (!DRY) {
    const runs = readJSON(path.join(TRACK, "runs.json"), []); runs.unshift(run);
    writeJSON(path.join(TRACK, "runs.json"), runs.slice(0, 90));
  }
  log(`Done: ${stats.proposed} proposed, ${stats.not_a_round} not new rounds, ${stats.errors} errors in ${run.seconds}s.` + (stats.input_tokens ? ` Tokens in/out: ${stats.input_tokens}/${stats.output_tokens}.` : ""));
}

main().catch(e => { console.error(e); process.exit(1); });
