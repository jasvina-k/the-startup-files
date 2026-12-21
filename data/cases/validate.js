/* Validates one case file against SPEC.md. Usage: node data/cases/validate.js data/cases/<id>.js */
const path = require("path"), fs = require("fs");
const file = path.resolve(process.argv[2]);
global.window = {}; global.TSF = window.TSF = {};
const errs = [], E = m => errs.push(m);
try { require(file); } catch (e) { console.log("LOAD ERROR: " + e.message); process.exit(1); }
const c = (TSF.caseList || [])[0]; if (!c) { console.log("No TSF.caseList entry"); process.exit(1); }
const d = (TSF.dossiers || {})[c.dossier]; if (!d) { console.log("No dossier for " + c.dossier); process.exit(1); }
const S = d.sources || {}, LABELS = ["verified", "reported", "estimated", "analysis", "nd"];
const src = (where, k, need) => { if (k == null) { if (need) E(`${where}: missing src`); return; } if (!S[k]) E(`${where}: src "${k}" not in sources`); };
const lab = (where, l) => { if (!LABELS.includes(l)) E(`${where}: bad label "${l}"`); };
const opts = (where, q, n) => { if (!q) return E(`${where}: missing`); if (!Array.isArray(q.options) || q.options.length !== n) E(`${where}: needs ${n} options`); if (q.answer != null && !(q.answer >= 0 && q.answer < (q.options || []).length)) E(`${where}: answer index out of range`); if (!q.question) E(`${where}: no question`); };
const txt = JSON.stringify({ c, d }); if (/[–—]/.test(txt)) E("contains an em or en dash");
for (const [k, s] of Object.entries(S)) { if (!s.url || !/^https?:\/\//.test(s.url)) E(`source ${k}: bad url`); if (!s.title || !s.publisher) E(`source ${k}: needs title and publisher`); }
["id", "name", "tagline", "summary"].forEach(k => { if (k === "summary" ? !(d.company && d.company.summary) : !d[k]) E(`dossier.${k} missing`); });
if (d.id !== c.dossier) E("dossier.id must equal case.dossier");
(d.company.facts || []).forEach((f, i) => { lab(`facts[${i}]`, f.label); if (f.label !== "analysis") src(`facts[${i}]`, f.src, f.label !== "nd"); });
const m = d.company.model || {}; if (!m.customer) E("company.model.customer missing"); if (m.customerSrc) src("model.customerSrc", m.customerSrc);
["streams", "costs"].forEach(k => (m[k] || []).forEach((s, i) => { lab(`model.${k}[${i}]`, s.label); if (s.label !== "analysis") src(`model.${k}[${i}]`, s.src, true); }));
if (!(d.founders || []).length) E("founders missing"); (d.founders || []).forEach((f, i) => { lab(`founders[${i}]`, f.label); src(`founders[${i}]`, f.src, true); });
if (!d.origin) E("origin missing"); src("originSrc", d.originSrc, true);
(d.timeline || []).forEach((t, i) => { lab(`timeline[${i}]`, t.label); src(`timeline[${i}]`, t.src, t.label !== "analysis"); if (!/^\d{4}(-\d{2})?$/.test(t.date)) E(`timeline[${i}] date "${t.date}"`); });
const capIds = new Set(); (d.capital || []).forEach((r, i) => { capIds.add(r.id); lab(`capital[${i}]`, r.label); src(`capital[${i}]`, r.src, true); if (!/^\d{4}(-\d{2})?$/.test(r.date)) E(`capital[${i}] date "${r.date}"`); if (!Array.isArray(r.investors)) E(`capital[${i}] investors must be an array`); });
if (!d.capitalNote || !d.capitalNote.know) E("capitalNote missing");
const F = d.financials || {}; if (!(F.years || []).length || F.years.length < 3) E("financials.years needs 3 to 5 years");
(F.years || []).forEach((y, i) => { if (typeof y.revenue !== "number") E(`financials.years[${i}].revenue must be a number`); if (y.loss != null && y.loss < 0) E(`years[${i}].loss must be positive (use profit for profit years)`); lab(`years[${i}]`, y.label); src(`years[${i}]`, y.src, true); });
if (F.latestQuarter) src("latestQuarter", F.latestQuarter.src, true);
const M = d.market || {}; if ((M.peers || []).length < 4) E("market.peers needs 4 to 5"); if (!(M.risks || []).length) E("market.risks missing");
(M.peers || []).forEach((p, i) => { lab(`peers[${i}]`, p.label); if (p.src) src(`peers[${i}]`, p.src); });
const V = d.view || {}; ["strengths", "risks", "questions"].forEach(k => { if ((V[k] || []).length !== 3) E(`view.${k} needs 3`); }); if (!V.verdict) E("view.verdict missing");
// case
["id", "caseNo", "slug", "dossier", "title", "dek", "teaser", "sector", "fund", "difficulty"].forEach(k => { if (!c[k]) E(`case.${k} missing`); });
if (!/^case-\d{3}$/.test(c.id)) E("case.id must look like case-002");
const CH = ["identify", "founders", "money", "model", "financials", "market", "thesis", "briefing"];
if (CH.includes(c.slug) || c.slug === "quick") E("case.slug clashes with a chapter slug");
if (new RegExp(d.name.split(/[\s.(]/)[0], "i").test(c.title + " " + c.teaser + " " + c.dek)) E("title, dek or teaser names the company");
if (!["Rainmatter", "Gruhas", "NKSquared", "WTFund"].includes(c.fund)) E("case.fund invalid");
if (!["Starter", "Intermediate", "Advanced"].includes(c.difficulty)) E("case.difficulty invalid");
const ch = c.chapters || []; if (ch.length !== 8) E("needs 8 chapters");
ch.forEach((x, i) => { if (x.n !== i + 1 || x.slug !== CH[i] || x.type !== CH[i]) E(`chapter ${i + 1} must be n=${i + 1} slug/type=${CH[i]}`); });
const g = n => ch[n - 1] || {};
const c1 = g(1); if ((c1.clues || []).length !== 6) E("ch1 needs 6 clues"); (c1.clues || []).forEach((k, i) => { lab(`ch1 clue ${i}`, k.label); if (k.label !== "analysis") src(`ch1 clue ${i}`, k.src, true); }); opts("ch1", c1, 4); if (c1.points !== 100) E("ch1 points 100");
if (c1.options && c1.options[c1.answer] && !c1.options[c1.answer].toLowerCase().includes(d.name.toLowerCase().split(/[\s.(]/)[0])) E("ch1 correct option should be the company name");
const c2 = g(2); opts("ch2.originQ", c2.originQ, 4); if (!c2.orderQ || (c2.orderQ.items || []).length !== 5) E("ch2.orderQ needs 5 items"); else { const ds = c2.orderQ.items.map(x => x.date); if (new Set(ds).size !== 5) E("ch2 order items need distinct dates"); c2.orderQ.items.forEach((x, i) => { src(`ch2 order ${i}`, x.src, true); if (!/^\d{4}-\d{2}$/.test(x.date)) E(`ch2 order ${i} date must be YYYY-MM`); }); }
const c3 = g(3); if (!c3.orderQ || (c3.orderQ.ids || []).length !== 5) E("ch3.orderQ needs 5 ids"); else { c3.orderQ.ids.forEach(id => { if (!capIds.has(id)) E(`ch3 order id ${id} not in capital`); }); const ds = c3.orderQ.ids.map(id => (d.capital.find(r => r.id === id) || {}).date); if (new Set(ds).size !== 5) E("ch3 order rounds need distinct dates"); }
if (!c3.matchQ || (c3.matchQ.pairs || []).length !== 3 || (c3.matchQ.choices || []).length !== 4) E("ch3.matchQ needs 3 pairs and 4 choices"); else c3.matchQ.pairs.forEach(p => { if (!capIds.has(p.round)) E(`ch3 match round ${p.round} not in capital`); if (!c3.matchQ.choices.includes(p.answer)) E(`ch3 match answer ${p.answer} not in choices`); });
opts("ch3.sleuthQ", c3.sleuthQ, 4); opts("ch3.gapQ", c3.gapQ, 4);
const c4 = g(4); opts("ch4.customerQ", c4.customerQ, 4); if (!c4.classifyQ || (c4.classifyQ.items || []).length !== 5) E("ch4.classifyQ needs 5 items"); else c4.classifyQ.items.forEach((x, i) => { if (!["verified", "reported", "analysis"].includes(x.answer)) E(`ch4 classify ${i} answer`); if (x.answer !== "analysis") src(`ch4 classify ${i}`, x.src, true); });
if (!c4.driversQ || (c4.driversQ.options || []).length !== 4 || (c4.driversQ.correct || []).length !== 2) E("ch4.driversQ needs 4 options and 2 correct");
const c5 = g(5); opts("ch5.growthQ", c5.growthQ, 4); if (!c5.reasonQ || (c5.reasonQ.options || []).length !== 5 || c5.reasonQ.options.filter(o => o.good).length !== 3) E("ch5.reasonQ needs 5 options, exactly 3 good");
if (!c5.cashQ || (c5.cashQ.options || []).length !== 4 || c5.cashQ.options.filter(o => o.score === 2).length !== 1) E("ch5.cashQ needs 4 options, exactly one score 2");
const c6 = g(6); opts("ch6.compareQ", c6.compareQ, 4); opts("ch6.tensionQ", c6.tensionQ, 4);
const c7 = g(7); if ((c7.positions || []).length !== 3) E("ch7 positions 3"); if ((c7.brief || []).length !== 4) E("ch7 brief needs 4 items"); (c7.brief || []).forEach((b, i) => { lab(`ch7 brief ${i}`, b.label); if (b.label !== "analysis") src(`ch7 brief ${i}`, b.src, true); });
if ((c7.evidenceWords || []).length < 8 || (c7.riskWords || []).length < 6) E("ch7 needs evidenceWords and riskWords");
if ((c.badges || []).map(b => b.id).join() !== "investigator,money,numbers,sleuth,mapper,diligence") E("badges must be the 6 standard ids in order");
console.log(errs.length ? `FAIL (${errs.length})\n- ` + errs.join("\n- ") : `OK: ${c.caseNo} ${c.title} (${d.name}), ${Object.keys(S).length} sources`);
process.exit(errs.length ? 1 : 0);
