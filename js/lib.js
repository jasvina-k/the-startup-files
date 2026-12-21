/* Core helpers: data normalisation, progress store, router, small DOM utilities. */
(function () {
  const T = window.TSF;

  /* ---------- DOM ---------- */
  T.h = function (html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  T.esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  T.slug = s => s.toLowerCase().replace(/\(.*?\)/g, m => " " + m.slice(1, -1) + " ").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  T.reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  T.fmtCr = n => n == null ? "n/d" : "₹" + Math.abs(n).toLocaleString("en-IN", { maximumFractionDigits: 2 }) + " cr";
  T.fmtDate = d => {
    if (!d) return "";
    const [y, m] = String(d).split("-");
    if (!m) return y;
    return ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+m - 1] + " " + y;
  };

  /* ---------- Funds ---------- */
  T.funds = {
    Rainmatter: { code: "RM", color: "var(--rm)", blurb: "Zerodha's fund and incubator for fintech, health, climate and media.", membership: "verified" },
    Gruhas: { code: "GR", color: "var(--gr)", blurb: "Nikhil Kamath and Abhijeet Pai's seed-to-growth partnership.", membership: "verified" },
    NKSquared: { code: "NK", color: "var(--nk)", blurb: "The Kamath brothers' investment firm, Series A to pre-IPO.", membership: "reported" },
    WTFund: { code: "WT", color: "var(--wt)", blurb: "Non-dilutive ₹20 lakh grants for founders under 25.", membership: "verified" }
  };

  /* ---------- Evidence labels ---------- */
  T.labels = {
    verified: { text: "Verified", tip: "Supported by a primary or reliable source." },
    reported: { text: "Reported", tip: "Published by a secondary source; not independently verified." },
    estimated: { text: "Estimated", tip: "Derived using a disclosed method or described as an estimate." },
    analysis: { text: "Analysis", tip: "An interpretation based on the evidence." },
    nd: { text: "Not disclosed", tip: "Could not be established from public sources." }
  };
  T.tag = (label, src, dossier) => {
    const L = T.labels[label] || T.labels.nd;
    let s = `<span class="ev ev-${label}" title="${T.esc(L.tip)}">${L.text}</span>`;
    if (src && dossier && dossier.sources[src]) {
      const S = dossier.sources[src];
      s += `<a class="fn" data-src="${T.esc(src)}" href="${T.esc(S.url)}" target="_blank" rel="noopener" title="${T.esc(S.publisher + ": " + S.title)}">${T.esc(S.publisher)}</a>`;
    }
    return s;
  };

  /* ---------- Companies ---------- */
  function buildCompanies() {
    const byId = {}, byKey = {};
    for (const [fund, rows] of Object.entries(T.rawPortfolio)) {
      for (const r of rows) {
        const [name, cat, desc, note = "", key = "", sectorOverride = ""] = r;
        const k = key || T.slug(name);
        let c = byKey[k];
        if (!c) {
          const id = T.slug(name);
          c = byKey[k] = byId[id] = {
            id, name, desc, funds: [], categories: {}, notes: {},
            sector: sectorOverride || T.sectorMap[cat] || "Software & services",
            subsector: cat, cohort: null, acquired: false
          };
        }
        if (!c.funds.includes(fund)) c.funds.push(fund);
        c.categories[fund] = cat;
        if (note) c.notes[fund] = note;
        if (note === "Acquired") c.acquired = true;
        if (fund === "WTFund") c.cohort = note;
      }
    }
    const list = Object.values(byId);
    const dossierIds = new Set((T.caseList || []).map(x => x.dossier));
    for (const c of list) {
      const f = T.companyFacts[c.id] || {};
      const br = (T.briefIndex || {})[c.id];
      c.bi = br || null;
      c.brief = (T.briefs || {})[c.id] || null;
      c.founded = f.founded || (br && br.founded) || null;
      c.stage = f.stage || (c.funds.includes("WTFund") ? "Grant (pre-seed)" : c.acquired ? "Acquired" : null);
      c.latest = f.latest || (c.cohort ? { date: { "C1/24": "2024-09", "C2/24": "2024-12", "C1/25": "2025-12" }[c.cohort] || null, label: "WTFund grant, cohort " + c.cohort } : null);
      c.hasFinancials = !!f.financials || !!(br && br.fin);
      c.status = f.status || (dossierIds.has(c.id) ? "researched" : null) || (br ? "briefed" : null) || (c.funds.every(x => x === "NKSquared") ? "reported" : "listed");
      c.dossier = (T.dossiers || {})[c.id] || null;
      c.multi = c.funds.length > 1;
    }
    list.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
    return list;
  }
  T.companies = buildCompanies();
  T.company = id => T.companies.find(c => c.id === id);
  T.sectors = [...new Set(T.companies.map(c => c.sector))].sort();
  T.statusText = {
    researched: "Researched dossier",
    briefed: "Research file",
    listed: "Membership verified",
    reported: "Membership reported"
  };

  /* ---------- Loading on demand ----------
     Every page gets a small index (data/gen/index.js). A company's full research file, or a case's full
     chapters, load the first time they are needed, by script tag so it also works opened from disk. */
  const loading = {};
  T.load = src => loading[src] || (loading[src] = new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = (T.pathMode ? "/" : "") + src; s.onload = ok;
    s.onerror = () => { delete loading[src]; s.remove(); fail(new Error("Could not load " + src)); };
    document.head.appendChild(s);
  }));
  T.loadBrief = id => T.load("data/gen/briefs/" + id + ".js").then(() => { const c = T.company(id); if (c) c.brief = (T.briefs || {})[id] || null; return c; });
  T.loadCase = c => !c.stub ? Promise.resolve(c) : T.load("data/cases/" + c.file).then(() => {
    const L = T.caseList, i = L.findIndex(x => x.id === c.id && x !== c);
    if (i >= 0) { Object.assign(c, L[i], { stub: false }); L.splice(i, 1); }
    const co = T.company(c.dossier); if (co) co.dossier = (T.dossiers || {})[c.dossier] || null;
    return c;
  });
  /* Show a loading state, then render when the file arrives, unless the reader has moved on. */
  T.viewGen = 0;
  T.whenLoaded = (main, promise, heading, render) => {
    const g = T.viewGen;
    main.innerHTML = `<section class="band band-ivory"><div class="wrap loading-view" aria-busy="true"><p class="mono small muted">Opening the file…</p><h1>${T.esc(heading)}</h1></div></section>`;
    promise.then(() => { if (g === T.viewGen) render(); }).catch(() => {
      if (g === T.viewGen) main.innerHTML = `<section class="band band-ivory"><div class="wrap nf"><p class="mono">Could not load</p><h1>${T.esc(heading)}</h1><p>This file did not load. Check your connection and try again.</p><p><a class="btn btn-ink" href="">Try again</a></p></div></section>`;
    });
  };

  /* ---------- Progress store (localStorage, fails soft) ---------- */
  const KEY = "tsf.progress.v1";
  const blank = () => ({ points: 0, answers: {}, chapters: {}, badges: [], thesis: null, log: [] });
  let mem = blank();
  try { const raw = localStorage.getItem(KEY); if (raw) mem = Object.assign(blank(), JSON.parse(raw)); } catch (e) {}
  /* Progress saved before multiple cases existed belongs to Case 001. */
  (() => { const ch = {}; for (const [k, v] of Object.entries(mem.chapters)) ch[/^\d+$/.test(k) ? "case-001." + k : k] = v; mem.chapters = ch; mem.badges = mem.badges.map(b => b.includes(":") ? b : "case-001:" + b); })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} };
  T.store = {
    get: () => mem,
    answered: id => mem.answers[id],
    answer(id, data, pts) {
      if (mem.answers[id]) return false;
      mem.answers[id] = Object.assign({ at: Date.now(), pts: pts || 0 }, data);
      mem.points += pts || 0;
      save(); T.emit("progress"); return true;
    },
    completeChapter(key) { if (!mem.chapters[key]) { mem.chapters[key] = Date.now(); save(); T.emit("progress"); } },
    badge(id) {
      if (mem.badges.includes(id)) return;
      mem.badges.push(id); save(); T.emit("progress");
      const [cid, bid] = id.split(":"), cs = (T.caseList || []).find(x => x.id === cid), b = cs && cs.badges.find(x => x.id === bid);
      if (b) T.toast(`<span class="toast-glyph">${b.glyph}</span><span><b>${T.esc(b.name)}</b><br>${T.esc(b.desc)}</span>`, "badge");
    },
    setThesis(t) { mem.thesis = t; save(); T.emit("progress"); },
    logSource(id) { if (id && !mem.log.includes(id)) { mem.log.push(id); save(); } },
    reset() { mem = blank(); save(); T.emit("progress"); },
    resetCase(cid) {
      Object.keys(mem.answers).forEach(k => { if (k.startsWith(cid + ".")) { mem.points -= mem.answers[k].pts || 0; delete mem.answers[k]; } });
      Object.keys(mem.chapters).forEach(k => { if (k.startsWith(cid + ".")) delete mem.chapters[k]; });
      mem.badges = mem.badges.filter(b => !b.startsWith(cid + ":")); mem.points = Math.max(0, mem.points);
      if (mem.thesis && mem.thesis.caseId === cid) mem.thesis = null; save(); T.emit("progress");
    }
  };

  /* ---------- Events ---------- */
  const handlers = {};
  T.on = (ev, fn) => (handlers[ev] = handlers[ev] || []).push(fn);
  let scoped = {};
  T.onView = (ev, fn) => (scoped[ev] = scoped[ev] || []).push(fn);
  T.clearView = () => { scoped = {}; };
  T.emit = (ev, d) => [...(handlers[ev] || []), ...(scoped[ev] || [])].forEach(fn => fn(d));

  /* ---------- Toasts ---------- */
  T.toast = function (html, kind) {
    const stack = document.getElementById("toasts");
    const el = T.h(`<div class="toast ${kind ? "toast-" + kind : ""}">${html}</div>`);
    stack.appendChild(el);
    setTimeout(() => el.classList.add("out"), 3600);
    setTimeout(() => el.remove(), 4200);
  };

  /* ---------- Reveal on scroll (content is visible by default; this only adds polish) ---------- */
  T.reveal = function (root) {
    if (T.reduced() || !("IntersectionObserver" in window)) return;
    const els = root.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add("in"); else { el.classList.add("pre"); io.observe(el); } });
  };

  /* ---------- Router ---------- */
  T.routes = [];
  T.route = (pattern, view) => T.routes.push({ re: new RegExp("^" + pattern.replace(/:(\w+)/g, "([^/]+)") + "$"), view });
  /* Two addressing modes. Hash mode (#/company/ditto) works anywhere, including opened from disk.
     Path mode (/companies/ditto) is switched on by a meta tag in the hosted build and gives every page its own address. */
  T.pathMode = !!document.querySelector('meta[name="tsf-router"][content="path"]');
  const PUB = [["/cases", "/play/quick"], ["/investigate", "/play"], ["/directory", "/companies"], ["/company", "/companies"], ["/research", "/reports"]];
  const swapPrefix = (p, pairs) => { for (const [a, b] of pairs) { if (p === a || p.startsWith(a + "/") || p.startsWith(a + "?")) return b + p.slice(a.length); } return p; };
  T.toPublic = p => swapPrefix(p, PUB);
  T.toInternal = p => {
    if (p === "/companies" || p.startsWith("/companies?")) return "/directory" + p.slice(10);
    return swapPrefix(p, [["/play/quick", "/cases"], ["/play", "/investigate"], ["/companies", "/company"], ["/reports", "/research"]]);
  };
  T.go = path => {
    if (!T.pathMode) { location.hash = "#" + path; return; }
    history.pushState(null, "", T.toPublic(path)); window.dispatchEvent(new Event("tsf:route"));
  };
  T.currentPath = () => {
    if (!T.pathMode || location.hash.startsWith("#/")) return (location.hash.replace(/^#/, "") || "/");
    const pth = location.pathname.replace(/\/index\.html$/, "").replace(/\.html$/, "").replace(/\/+$/, "") || "/";
    return T.toInternal(pth) + location.search;
  };
})();
