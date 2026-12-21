/*
  Shared helpers for the funding tracker: paths, the company list, feeds, article text and matching.
  Nothing here calls a model. See README.md in this folder for how the pieces fit.
*/
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.join(here, "..", "..");
export const DB = path.join(ROOT, "db", "companies");
export const TRACK = path.join(ROOT, "db", "tracker");
export const CONFIG = JSON.parse(fs.readFileSync(path.join(here, "config.json"), "utf8"));
const UA = "Mozilla/5.0 (compatible; StartupFilesTracker/1.0; +https://startupfiles.in)";

export const readJSON = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return d; } };
export const writeJSON = (f, v) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(v, null, 1) + "\n"); };
export const slug = s => String(s).toLowerCase().replace(/\(.*?\)/g, m => " " + m.slice(1, -1) + " ").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/* the site's checker rejects em and en dashes anywhere */
export const noDash = s => typeof s === "string" ? s.replace(/\s*[–—]\s*/g, ", ").replace(/,\s*,/g, ",") : s;
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* Companies we follow that have a research file in db/companies, with the names we search for. */
export function loadCompanies() {
  const require = createRequire(import.meta.url);
  globalThis.window = globalThis.window || {};
  globalThis.TSF = window.TSF = window.TSF || {};
  require(path.join(ROOT, "data", "companies.js"));
  const byKey = {};
  for (const [fund, rows] of Object.entries(TSF.rawPortfolio)) for (const r of rows) {
    const [name, , desc, , key = ""] = r;
    const c = (byKey[key || slug(name)] ??= { id: slug(name), name, desc, funds: [] });
    if (!c.funds.includes(fund)) c.funds.push(fund);
  }
  const out = [];
  for (const c of Object.values(byKey)) {
    const file = path.join(DB, c.id + ".json");
    if (CONFIG.skip.includes(c.id) || !fs.existsSync(file)) continue;
    const b = readJSON(file, {});
    const base = c.name.replace(/\s*\(.*?\)\s*/g, " ").trim();
    const names = [...new Set([base, ...(CONFIG.aliases[c.id] || [])])].filter(n => n.length >= 3);
    const founders = (b.founders || []).map(f => f.name).filter(Boolean);
    out.push({ ...c, names, founders, hq: b.hq || null, ambiguous: CONFIG.ambiguous.includes(c.id), file });
  }
  return out;
}

/* ---------- feeds ---------- */
const tag = (xml, t) => { const m = xml.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`, "i")); return m ? m[1] : ""; };
const decode = s => String(s).replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const unCdata = s => String(s).replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
export const stripTags = s => decode(unCdata(s).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
export const isoDate = d => { const t = new Date(d); return isNaN(t) ? null : t.toISOString().slice(0, 10); };

export async function getText(url, timeoutMs = 20000) {
  const res = await fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "en-IN,en" }, redirect: "follow", signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return { text: await res.text(), finalUrl: res.url };
}

export async function readFeed(feed) {
  const { text } = await getText(feed.url);
  return (text.match(/<item[\s>][\s\S]*?<\/item>/gi) || []).map(it => {
    const src = it.match(/<source[^>]*>([\s\S]*?)<\/source>/i);
    return {
      title: stripTags(tag(it, "title")),
      url: decode(tag(it, "link")).trim(),
      date: isoDate(decode(tag(it, "pubDate"))),
      summary: stripTags(tag(it, "description")).slice(0, 600),
      publisher: src ? stripTags(src[1]) : feed.name,
      via: feed.name,
    };
  }).filter(x => x.title && x.url);
}

/* Google News search, a few company names per query, limited to the last week. */
export async function googleNewsItems(companies, log) {
  const G = CONFIG.googleNews, items = [];
  if (!G.enabled) return items;
  const quoted = companies.filter(c => !c.ambiguous).flatMap(c => c.names.slice(0, 1)).map(n => `"${n}"`);
  for (let i = 0; i < quoted.length; i += G.namesPerQuery) {
    const q = `(${quoted.slice(i, i + G.namesPerQuery).join(" OR ")}) (raises OR funding OR "Series") ${G.window}`;
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-IN&gl=IN&ceid=IN:en`;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try { items.push(...await readFeed({ name: "Google News", url })); break; }
      catch (e) {
        if (/429/.test(e.message) && attempt < 3) { await sleep(G.pauseMs * 8 * attempt); continue; }
        log(`Google News query ${i / G.namesPerQuery + 1} failed: ${e.message}`); break;
      }
    }
    await sleep(G.pauseMs);
  }
  return items;
}

/* ---------- matching ---------- */
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const FUND = new RegExp(CONFIG.fundingWords, "i");
const NOISE = new RegExp(CONFIG.noiseWords, "i");

/* Which followed company, if any, does this headline plausibly report funding for? Case-sensitive on the
   name so "Even" the word does not match "Even" the company; ambiguous names also need a founder's name. */
export function matchItem(item, companies) {
  const hay = `${item.title} ${item.summary}`;
  if (!FUND.test(hay) || NOISE.test(item.title)) return [];
  if (CONFIG.skipPublishers.some(p => (item.publisher || "").toLowerCase() === p.toLowerCase() || item.title.endsWith(" - " + p))) return [];
  return companies.filter(c => {
    const named = c.names.some(n => new RegExp(`(^|[^A-Za-z0-9])${esc(n)}([^A-Za-z0-9]|$)`).test(item.title) || new RegExp(`(^|[^A-Za-z0-9])${esc(n)}([^A-Za-z0-9]|$)`).test(item.summary));
    if (!named) return false;
    if (!c.ambiguous) return true;
    return c.founders.some(f => hay.toLowerCase().includes(f.split(" ").slice(-1)[0].toLowerCase()));
  });
}

/* Article body as plain text: paragraphs first, whole page as a fallback. */
export async function articleText(url) {
  /* Google News links are script redirects; we cannot follow them without a browser, so use the feed text */
  if (/^https?:\/\/news\.google\.com\//.test(url)) throw new Error("Google News redirect, headline only");
  const { text, finalUrl } = await getText(url);
  const paras = (text.match(/<p[\s>][\s\S]*?<\/p>/gi) || []).map(stripTags).filter(p => p.length > 40);
  const body = (paras.length >= 3 ? paras.join("\n") : stripTags(text)).slice(0, CONFIG.articleChars);
  return { body, finalUrl };
}

export const norm = s => String(s || "").toLowerCase().replace(/[\s,]+/g, " ").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').trim();
/* "$8 million" -> "8", "₹50 crore" -> "50", for comparing amounts */
export const amountKey = s => (String(s || "").match(/\d+(?:\.\d+)?/) || [""])[0];
