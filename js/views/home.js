/* Home: the opening experience. */
(function () {
  const T = window.TSF;

  T.views = T.views || {};
  /* Writing: the latest posts from data/posts.js. Hidden until there is at least one post. */
  function writing() {
    const P = (T.posts || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 3);
    if (!P.length) return "";
    const href = u => /^https?:/.test(u) ? `href="${T.esc(u)}" target="_blank" rel="noopener"` : `href="#${T.esc(T.toInternal(u))}"`;
    return `<section class="band writing-band"><div class="wrap">
      <div class="sec-head"><h2>Writing</h2></div>
      <ol class="writing">${P.map(p => `<li><a ${href(p.url)}><span class="wr-date mono small">${T.esc(T.srcDate(p.date))}</span>
        <span class="wr-t">${T.esc(p.title)}</span>${p.dek ? `<span class="wr-d">${T.esc(p.dek)}</span>` : ""}</a></li>`).join("")}</ol>
    </div></section>`;
  }

  T.views.home = function (main) {
    const C = T.companies, inv = T.investigation;
    const counts = Object.keys(T.funds).map(f => [f, C.filter(c => c.funds.includes(f)).length]);
    const p = T.store.get();
    const L = T.caseList || [], solvedN = L.filter(c => T.caseStats && T.caseStats(c).solved).length, startedN = L.filter(c => T.caseStats && T.caseStats(c).started).length;

    const F = (T.home || {}).featured, fc = F && T.company(F.id);
    main.innerHTML = `
    <section class="hero hero-ed">
      <div class="hero-in hero-grid">
        <div class="hero-copy">
          ${F ? `<p class="hero-kicker">${T.esc(F.kicker)}</p>
          <h1 class="hero-title">${T.esc(F.headline)}</h1>
          <p class="hero-sub">${T.esc(F.dek)}</p>` : `<h1 class="hero-title">The Startup Files</h1>`}
          <div class="hero-acts">${fc ? `<a class="btn btn-ink" href="#/company/${fc.id}">Read the ${T.esc(fc.name)} file</a>` : ""}<a class="btn btn-line" href="#/investigate">Solve a case</a></div>
        </div>
        ${fc ? `<aside class="filecard" id="home-file" aria-label="Company file: ${T.esc(fc.name)}"><p class="fcd-k">Company file</p><p class="fcd-name">${T.esc(fc.name)}</p><p class="muted small">Opening the file…</p></aside>` : ""}
      </div>
    </section>

    <section class="band ways-band">
      <div class="wrap">
        <ol class="ways">
          <li><a href="#/investigate"><span class="ways-k">Play</span><span class="ways-t">Solve a case</span>
            <span class="ways-d">${startedN ? `You have solved ${solvedN} of ${L.length} cases. Pick up the next one.` : `${L.length} investigations into real startups. The company's name stays hidden until you solve it.`}</span><span class="ways-go" aria-hidden="true">→</span></a></li>
          <li><a href="#/directory"><span class="ways-k">Companies</span><span class="ways-t">Look up a company</span>
            <span class="ways-d">Founders, funding, timelines and sources for all ${C.length} startups we track.</span><span class="ways-go" aria-hidden="true">→</span></a></li>
          <li><a href="#/research"><span class="ways-k">Reports</span><span class="ways-t">Read the reports</span>
            <span class="ways-d">What the data shows across every fund we track.</span><span class="ways-go" aria-hidden="true">→</span></a></li>
        </ol>
      </div>
    </section>

    <section class="band" id="home-more">
      <div class="wrap">
        <div class="sec-head"><h2>Funds we track</h2><span class="muted small">More funds are being added.</span><a class="more" href="#/directory">All companies →</a></div>
        <div class="vehicles">
          ${counts.map(([f, n]) => `<a class="vehicle" href="#/directory?fund=${f}" style="--c:${T.funds[f].color}" data-reveal>
            <span class="vehicle-n">${n}</span><span class="vehicle-name">${f}</span>
            <span class="vehicle-b">${T.esc(T.funds[f].blurb)}</span></a>`).join("")}
        </div>
      </div>
    </section>

    <section class="band band-parchment"><div class="wrap" id="home-nl"></div></section>

    ${writing()}`;

    /* the file card is built from the company's own research file, so its figures always match it */
    const card = main.querySelector("#home-file");
    if (card) T.loadBrief(fc.id).then(() => {
      const b = fc.brief; if (!b || !card.isConnected) return;
      const D = { sources: b.sources || {} }, tag = x => x && x.src ? T.tag(x.label || "reported", x.src, D) : "";
      const Fi = b.financials || {}, cap = t => t ? t.charAt(0).toUpperCase() + t.slice(1) : "";
      const last = (b.funding || []).slice().sort((x, y) => String(x.date).localeCompare(String(y.date))).pop();
      const row = (k, v, t) => v ? `<div class="fcd-row"><dt>${k}</dt><dd>${v}${t ? ` <span class="fcd-tag">${t}</span>` : ""}</dd></div>` : "";
      card.innerHTML = `<p class="fcd-k">Company file</p><p class="fcd-name">${T.esc(fc.name)}</p>
        <p class="fcd-sum">${T.esc(String(b.summary || fc.desc).split(/(?<=\.)\s/)[0])}</p>
        <dl class="fcd-rows">
          ${row("Founded", T.esc([b.founded, b.hq].filter(Boolean).join(", ")))}
          ${row("Backed by", T.esc(fc.funds.join(", ")))}
          ${row(`Revenue ${T.esc(Fi.fy || "")}`, T.esc(Fi.revenue || ""), tag(Fi))}
          ${row(`Profit ${T.esc(Fi.fy || "")}`, T.esc(cap(Fi.profit || "")), tag(Fi))}
          ${last ? row("Latest round", T.esc(`${cap(last.amount || "")}${last.lead ? " from " + [].concat(last.lead)[0] : ""}, ${T.fmtDate(last.date)}`), tag(last)) : ""}
        </dl>
        <a class="more" href="#/company/${fc.id}">Open the full file →</a>`;
    }).catch(() => { card.innerHTML = `<p class="fcd-k">Company file</p><p class="fcd-name">${T.esc(fc.name)}</p><a class="more" href="#/company/${fc.id}">Open the file →</a>`; });

    const nl = main.querySelector("#home-nl"); if (nl) { nl.innerHTML = T.newsletterHTML("nl-home"); T.bindNewsletter(nl); }
    T.reveal(main);
  };
})();
