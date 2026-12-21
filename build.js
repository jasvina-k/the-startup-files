/*
  Builds the hosted site into dist/: one HTML page per address (/, /play, /companies/ditto, /reports/overlap ...),
  each with its own title, description, canonical link and share tags, plus sitemap.xml and Netlify redirects.
  Run: node build.js   Then deploy dist/.
*/
const fs = require("fs"), path = require("path");
const ROOT = __dirname, OUT = path.join(ROOT, "dist"), SITE = "https://startupfiles.in";

/* 0. check the database; stop on any error */
{ const e = require("./tools/check.js")(); if (e.length) { console.error(`Database check failed (${e.length}):\n- ` + e.join("\n- ")); process.exit(1); } }
/* 1. regenerate the browser files from the database (db/ and data/cases/) */
console.log("Generated", require("./tools/gen.js")());

/* 2. load everything in full for page titles and descriptions */
global.window = {}; global.TSF = window.TSF = {};
for (const f of ["config", "companies", "dossiers/ather-energy", "quickcases", "investigation", "research", "gen/index"]) require(path.join(ROOT, "data", f + ".js"));
TSF.caseList = TSF.caseList.filter(c => !c.stub);
TSF.briefs = {};
for (const f of fs.readdirSync(path.join(ROOT, "db", "companies")).filter(f => f.endsWith(".json"))) TSF.briefs[f.slice(0, -5)] = JSON.parse(fs.readFileSync(path.join(ROOT, "db", "companies", f), "utf8"));
const caseFiles = fs.readdirSync(path.join(ROOT, "data", "cases")).filter(f => f.endsWith(".js") && f !== "validate.js").sort();
caseFiles.forEach(f => require(path.join(ROOT, "data", "cases", f)));
TSF.caseList.sort((a, b) => a.id.localeCompare(b.id));
const T = TSF;
const slug = s => s.toLowerCase().replace(/\(.*?\)/g, m => " " + m.slice(1, -1) + " ").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const clip = (s, n = 155) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };

// companies (same merge rule as js/lib.js)
const byKey = {};
for (const [fund, rows] of Object.entries(T.rawPortfolio)) for (const r of rows) {
  const [name, cat, desc, , key = ""] = r; const k = key || slug(name);
  (byKey[k] ??= { id: slug(name), name, desc, funds: [] }).funds.includes(fund) || byKey[k].funds.push(fund);
}
const companies = Object.values(byKey);

// copy static files
fs.rmSync(OUT, { recursive: true, force: true });
const copy = (rel) => { const src = path.join(ROOT, rel), dst = path.join(OUT, rel); fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.cpSync(src, dst, { recursive: true }); };
["css", "js", "data", "og.png", "robots.txt", "404.html"].forEach(copy);
/* IndexNow key file: proves to Bing and others that we own the site (see tools/indexnow.js) */
{ const k = fs.readFileSync(path.join(ROOT, "tools", "indexnow-key"), "utf8").trim(); copy(k + ".txt"); }
fs.rmSync(path.join(OUT, "data", "cases", "SPEC.md"), { force: true }); fs.rmSync(path.join(OUT, "data", "cases", "validate.js"), { force: true });

// page template
let tpl = fs.readFileSync(path.join(ROOT, "index.html"), "utf8")
  .replace(/(href|src)="(css|js|data)\//g, '$1="/$2/')
  .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="tsf-router" content="path">');
const setMeta = (html, { url, title, desc, body, noindex }) => {
  const full = title ? `${title} · The Startup Files` : "The Startup Files";
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(full)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(desc)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(full)}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(full)}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${SITE}${url}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${SITE}${url}">`)
    .replace("</head>", noindex ? '<meta name="robots" content="noindex">\n</head>' : "</head>")
    .replace('<main id="main" tabindex="-1"></main>', `<main id="main" tabindex="-1"><noscript><div class="wrap" style="padding-block:40px">${body}</div></noscript></main>`);
};
const pages = [];
const page = (url, meta) => {
  const file = url === "/" ? "index.html" : url.slice(1) + ".html";
  const dst = path.join(OUT, file); fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, setMeta(tpl, Object.assign({ url }, meta))); if (!meta.noindex) pages.push(url);
};

const homeDesc = `Independent, sourced research into Indian startups and the funds that back them. Founders, funding and financials for ${companies.length} companies, plus an investigation game.`;
page("/", { title: "", desc: homeDesc, body: `<h1>The Startup Files</h1><p>${esc(homeDesc)}</p><p><a href="/play">Play</a> · <a href="/companies">Companies</a> · <a href="/reports">Reports</a></p>` });

const L = TSF.caseList;
page("/play", { title: "Play: pick a case", desc: clip(`${L.length} investigations into real Indian startups with their names hidden. Read the hint, pick a case and solve eight chapters.`), body: `<h1>Pick a case</h1><ul>${L.map(c => `<li><a href="/play/${c.slug}">${esc(c.caseNo)}: ${esc(c.title)}</a>. ${esc(c.teaser)}</li>`).join("")}</ul>` });
for (const I of L) {
  page(`/play/${I.slug}`, { title: `${I.caseNo}: ${I.title}`, desc: clip(`${I.dek} Eight chapters, points and achievements.`), body: `<h1>${esc(I.title)}</h1><p>${esc(I.dek)}</p><ol>${I.chapters.map(c => `<li><a href="/play/${I.slug}/${c.slug}">${esc(c.title)}</a></li>`).join("")}</ol>` });
  for (const c of I.chapters) page(`/play/${I.slug}/${c.slug}`, { title: `${c.title} · ${I.title}`, desc: clip(`Chapter ${c.n} of ${I.caseNo}, ${I.title}. ${c.intro || "Your scorecard, achievements and where to dig next."}`), body: `<h1>${esc(c.title)}</h1><p>${esc(c.intro || "")}</p>` });
}
page("/play/quick", { title: "Name the startup", desc: clip(`${(T.quickCases || []).length} quick cases: read the clues and guess which Indian startup it is. Every clue is sourced.`), body: `<h1>Name the startup</h1><p>Read the clues, pick the company.</p>` });

page("/companies", { title: "Companies", desc: clip(`All ${companies.length} startups backed by the funds we track, with founders, funding, timelines and sources for each.`), body: `<h1>Companies</h1><ul>${companies.map(c => `<li><a href="/companies/${c.id}">${esc(c.name)}</a>: ${esc(c.desc)}</li>`).join("")}</ul>` });
for (const c of companies) {
  const b = (T.briefs || {})[c.id], d = (T.dossiers || {})[c.id];
  const summary = (d && d.company && d.company.summary) || (b && b.summary) || c.desc;
  const founders = b && b.founders && b.founders.length ? ` Founders: ${b.founders.map(f => f.name).join(", ")}.` : "";
  const lead = summary.toLowerCase().startsWith(c.name.toLowerCase()) ? summary : `${c.name}: ${summary}`;
  const desc = clip(`${lead}${founders} Backed by ${c.funds.join(" and ")}.`);
  page(`/companies/${c.id}`, { title: `${c.name}: founders, funding and timeline`, desc, body: `<h1>${esc(c.name)}</h1><p>${esc(summary)}</p>${founders ? `<p>${esc(founders.trim())}</p>` : ""}<p>Backed by ${esc(c.funds.join(", "))}.</p>` });
}
const issues = (TSF.issueIndex || []);
if (issues.length) {
  page("/newsletter", { title: "The newsletter", desc: clip("A weekly newsletter on Indian startups: one number worth understanding, the funding rounds we tracked and one company explained in full. Every figure sourced."), body: `<h1>The newsletter</h1><ul>${issues.map(x => `<li><a href="/newsletter/${x.slug}">No. ${x.no}: ${esc(x.title)}</a>. ${esc(x.dek)}</li>`).join("")}</ul>` });
  for (const x of issues) page(`/newsletter/${x.slug}`, { title: `No. ${x.no}: ${x.title}`, desc: clip(x.dek), body: `<h1>${esc(x.title)}</h1><p>${esc(x.dek)}</p>`, noindex: x.status !== "published" });
}
{ global.window.TSF = TSF; require(path.join(ROOT, "data", "gen", "tracker.js")); const R = TSF.tracker.rounds, cname = id => (companies.find(c => c.id === id) || { name: id }).name;
  page("/tracker", { title: "Funding tracker", desc: clip(`Every funding round at the Indian startups we follow, newest first, each linked to its source. ${R.length} rounds on record, checked against the news every morning.`),
    body: `<h1>Funding tracker</h1><p>Every funding round at the startups we follow, newest first.</p><ul>${R.slice(0, 40).map(r => `<li>${esc(r.date)}: <a href="/companies/${r.id}">${esc(cname(r.id))}</a>, ${esc(r.round || "round")}${r.amount ? `, ${esc(r.amount)}` : ""} (<a href="${esc(r.src.url)}">${esc(r.src.publisher)}</a>)</li>`).join("")}</ul>` }); }
page("/jobs", { title: "Jobs", desc: "Open roles at the startups we track are coming soon. Sign up to the newsletter to hear when it launches.", body: "<h1>Jobs</h1><p>Coming soon.</p>" });
page("/reports", { title: "Reports", desc: clip(`${T.research.length} reports on Indian startups and the funds that back them. Who makes money, who invests alongside whom, founding years and more.`), body: `<h1>Reports</h1><ul>${T.research.map(r => `<li><a href="/reports/${r.id}">${esc(r.title)}</a>: ${esc(r.question)}</li>`).join("")}</ul>` });
for (const r of T.research) page(`/reports/${r.id}`, { title: r.title, desc: clip(r.summary), body: `<h1>${esc(r.title)}</h1><p>${esc(r.question)}</p><p>${esc(r.summary)}</p>` });

// sitemap + redirects
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "_redirects"), [
  "https://www.startupfiles.in/* https://startupfiles.in/:splat 301!",
  ...TSF.caseList[0].chapters.map(c => `/play/${c.slug} /play/${TSF.caseList[0].slug}/${c.slug} 301`),
  "/investigate /play 301", "/investigate/* /play/:splat 301", "/cases /play/quick 301",
  "/reports/ather-numbers /companies/ather-energy 301", "/directory /companies 301", "/company/* /companies/:splat 301", "/research /reports 301", "/research/* /reports/:splat 301",
  "/* /404.html 404"
].join("\n") + "\n");
console.log(`Built ${pages.length} pages into dist/`);
