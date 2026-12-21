/* App bootstrap: routes, header state, view lifecycle. */
(function () {
  const T = window.TSF;
  const main = document.getElementById("main");

  T.views.notFound = m => { m.innerHTML = `<section class="band band-ivory"><div class="wrap nf"><p class="mono">404 · File not found</p><h1>This file is missing from the archive.</h1><p><a class="btn btn-ink" href="#/">Back to the start</a></p></div></section>`; };

  T.route("/", m => T.views.home(m));
  (T.caseList || []).sort((a, b) => a.id.localeCompare(b.id));
  T.route("/investigate", m => T.views.picker(m));
  /* /investigate/<case> is a case cover; an old /investigate/<chapter> link opens that chapter of Case 001. */
  T.route("/investigate/:a", (m, a) => { const c1 = T.caseList[0]; return c1.chapters.some(c => c.slug === a) ? T.views.chapter(m, c1.slug, a) : T.views.cover(m, a); });
  T.route("/investigate/:c/:slug", (m, c, slug) => T.views.chapter(m, c, slug));
  T.route("/cases", m => T.views.cases(m));
  T.route("/directory", (m, q) => T.views.directory(m, q));
  T.route("/company/:id", (m, id) => T.views.dossier(m, id));
  T.route("/research", m => T.views.research(m));
  T.route("/research/:id", (m, id) => T.views.report(m, id));
  T.route("/newsletter", m => T.views.newsletter(m));
  T.route("/tracker", m => T.views.soon(m, "tracker"));
  T.route("/jobs", m => T.views.soon(m, "jobs"));
  T.route("/newsletter/:slug", (m, s) => T.views.issue(m, s));

  let cleanup = null, lastBase = null;
  function render() {
    const raw = T.currentPath(), [path, qs] = raw.split("?");
    const query = Object.fromEntries(new URLSearchParams(qs || ""));
    if (typeof cleanup === "function") cleanup();
    cleanup = null; T.clearView();
    const r = T.routes.find(x => x.re.test(path));
    const swap = () => {
      T.viewGen++;
      if (r) { const args = path.match(r.re).slice(1).map(decodeURIComponent); cleanup = r.view(main, ...(args.length ? args : [query])); }
      else T.views.notFound(main);
      const base = path.split("/")[1] || "";
      document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("on", a.dataset.nav === base || (base === "company" && a.dataset.nav === "directory") || (base === "cases" && a.dataset.nav === "investigate")));
      document.body.dataset.route = base || "home";
      const nlf = document.getElementById("nl-foot"); if (nlf) nlf.hidden = !base || base === "newsletter";
      if (base !== lastBase || path.startsWith("/investigate/") || path.startsWith("/company/") || path.startsWith("/research/") || path.startsWith("/newsletter/")) window.scrollTo(0, 0);
      lastBase = base;
      const h = main.querySelector("h1"); document.title = (h && path !== "/" ? h.textContent.trim() + " · " : "") + "The Startup Files";
      if (T.pathMode) { const pub = T.toPublic(path === "/" ? "/" : path); const link = document.querySelector('link[rel="canonical"]'); if (link) link.href = "https://startupfiles.in" + pub; const og = document.querySelector('meta[property="og:url"]'); if (og) og.content = "https://startupfiles.in" + pub; }
    };
    if (!T.reduced() && main.childElementCount) { main.classList.add("leaving"); setTimeout(() => { swap(); main.classList.remove("leaving"); }, 140); }
    else swap();
  }

  function header() {
    const p = T.store.get();
    const el = document.getElementById("score-points"); if (!el) return; const prev = +el.textContent; /* header points pill removed; kept safe if it returns */
    el.textContent = p.points;
    const ip = T.invPoints ? T.invPoints() : p.points;
    el.parentElement.title = `${p.points} points: ${ip} from the case, ${p.points - ip} from quick cases. Open your scorecard`;
    if (p.points > prev) { el.parentElement.classList.remove("bump"); void el.offsetWidth; el.parentElement.classList.add("bump"); }
    document.getElementById("score-badges").innerHTML = (T.caseList || []).map(c => `<i class="${T.caseStats && T.caseStats(c).solved ? "on" : ""}" title="${T.esc(c.caseNo + ": " + c.title)}"></i>`).join("");
  }

  const nlf = document.getElementById("nl-foot"); if (nlf) { nlf.innerHTML = T.newsletterHTML("nl-foot-email", true); T.bindNewsletter(nlf); }
  if ((T.issueIndex || []).some(x => x.status === "published") || ((T.issueIndex || []).length && !T.pathMode)) document.querySelectorAll("[data-nl-archive]").forEach(el => el.hidden = false);
  document.getElementById("colophon-author").textContent = (T.config.author ? T.config.author + ". " : "") + T.config.authorLine;
  document.addEventListener("click", e => { const a = e.target.closest("a[data-src]"); if (a) T.store.logSource(a.dataset.src); });
  /* Theme toggle: light by default, choice remembered in this browser. */
  const tog = document.getElementById("theme-tog"), root = document.documentElement;
  const syncTog = () => { const dark = root.getAttribute("data-tsf-theme") === "dark", t = dark ? "Switch to light mode" : "Switch to dark mode"; tog.setAttribute("aria-label", t); tog.dataset.tip = t; tog.setAttribute("aria-pressed", dark); };
  tog.addEventListener("click", () => {
    const dark = root.getAttribute("data-tsf-theme") !== "dark";
    root.classList.add("theme-anim");
    if (dark) root.setAttribute("data-tsf-theme", "dark"); else root.removeAttribute("data-tsf-theme");
    try { localStorage.setItem("tsf.theme", dark ? "dark" : "light"); } catch (e) {}
    syncTog(); clearTimeout(tog.t); tog.t = setTimeout(() => root.classList.remove("theme-anim"), 320);
  });
  syncTog();

  T.on("progress", header);
  window.addEventListener("hashchange", render);
  if (T.pathMode) {
    /* An old #/… link: move it to its real address. */
    if (location.hash.startsWith("#/")) history.replaceState(null, "", T.toPublic(location.hash.slice(1)));
    window.addEventListener("popstate", render);
    window.addEventListener("tsf:route", render);
    /* Turn every internal #/… link into its real address, so crawlers and "open in new tab" work. */
    const fix = root => root.querySelectorAll('a[href^="#/"]').forEach(a => a.setAttribute("href", T.toPublic(a.getAttribute("href").slice(1))));
    fix(document);
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.matches('a[href^="#/"]')) fix(n.parentNode || n); else fix(n); } }))).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]"); if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;
      let href = a.getAttribute("href");
      if (href.startsWith("#/")) href = T.toPublic(href.slice(1));
      if (!href.startsWith("/") || href.startsWith("//") || /\.(js|css|png|xml|txt|json|svg)$/.test(href) || href.startsWith("/data/")) return;
      e.preventDefault();
      const u = new URL(href, location.origin);
      if (u.pathname + u.search === location.pathname + location.search) return;
      history.pushState(null, "", u.pathname + u.search); render();
    });
  }
  header(); render();
})();
