/* Checks every company file in db/companies/ against db/SCHEMA.md. Run: node tools/check.js  (build.js runs it first) */
const fs = require("fs"), path = require("path");
const DB = path.join(__dirname, "..", "db", "companies");
const LABELS = ["verified", "reported", "estimated", "analysis", "nd"];
const DATE = /^(\d{4}(-\d{2}(-\d{2})?)?|FY\d{2})$/;

module.exports = function check() {
  const errs = [];
  for (const f of fs.readdirSync(DB).filter(f => f.endsWith(".json")).sort()) {
    const id = f.slice(0, -5), E = m => errs.push(`${id}: ${m}`);
    let b; try { b = JSON.parse(fs.readFileSync(path.join(DB, f), "utf8")); } catch (e) { E("not valid JSON (" + e.message + ")"); continue; }
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) E("file name must be a lowercase slug");
    const S = b.sources || {};
    for (const [k, s] of Object.entries(S)) if (!s || !/^https?:\/\//.test(s.url || "")) E(`source ${k} needs an http(s) url`);
    const items = [["milestones", b.milestones], ["funding", b.funding]].flatMap(([n, L]) => (L || []).map((x, i) => [`${n}[${i}]`, x]))
      .concat([["kamath", b.kamath], ["financials", b.financials]].filter(([, x]) => x && typeof x === "object"));
    for (const [where, x] of items) {
      if (x.src && !S[x.src]) E(`${where}: source "${x.src}" not in sources`);
      if (x.label && !LABELS.includes(x.label)) E(`${where}: bad label "${x.label}"`);
      if (x.date && !DATE.test(x.date)) E(`${where}: bad date "${x.date}"`);
    }
    if (/[–—]/.test(JSON.stringify(b))) E("contains an em or en dash");
  }
  return errs;
};
if (require.main === module) { const e = module.exports(); console.log(e.length ? `FAIL (${e.length})\n- ` + e.join("\n- ") : "OK: all company files pass"); process.exit(e.length ? 1 : 0); }
