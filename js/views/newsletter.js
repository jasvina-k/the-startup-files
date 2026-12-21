/* Newsletter: the archive of issues and one page per issue. Issues live in db/newsletter/ (see tools/gen.js). */
(function () {
  const T = window.TSF;
  T.views = T.views || {};
  const list = () => T.issueIndex || [];
  const when = x => x.status === "draft" ? "Draft, not sent yet" : T.srcDate(x.date);

  T.views.newsletter = function (main) {
    const L = list();
    main.innerHTML = `<section class="dir-head band-forest"><div class="wrap">
        <p class="eyebrow mono">Newsletter · ${L.length} ${L.length === 1 ? "issue" : "issues"}</p><h1>The newsletter</h1>
        <p class="lede">One number worth understanding, the rounds we tracked, one company explained in full, and a puzzle. Every figure links to its source.</p></div></section>
      <section class="band band-ivory"><div class="wrap">
        ${L.length ? `<ol class="issue-list">${L.map(x => `<li data-reveal><a href="#/newsletter/${x.slug}">
          <span class="il-no mono">No. ${x.no}</span><span class="il-date mono small">${T.esc(when(x))}</span>
          <span class="il-title">${T.esc(x.title)}</span><span class="il-dek">${T.esc(x.dek)}</span><span class="il-go">Read →</span></a></li>`).join("")}</ol>`
        : `<p class="muted">The first issue is on its way. Sign up below and it will reach you when it is sent.</p>`}
        <div class="issue-nl" id="nl-archive"></div>
      </div></section>`;
    const nl = main.querySelector("#nl-archive"); nl.innerHTML = T.newsletterHTML("nl-archive-email"); T.bindNewsletter(nl);
    T.reveal(main);
  };

  const srcs = S => S && S.length ? `<details class="is-srcs"><summary class="mono small">Sources (${S.length})</summary><ol class="srcs">${S.map(s => T.srcItem(s)).join("")}</ol></details>` : "";
  const block = b => {
    const head = `<p class="is-label mono">${T.esc(b.label)}</p><h2 class="is-title">${T.esc(b.title)}</h2>`;
    const link = b.link ? `<p><a class="more" href="${T.esc(b.link.href.startsWith("/") ? "#" + T.toInternal(b.link.href) : b.link.href)}">${T.esc(b.link.text)} →</a></p>` : "";
    if (b.kind === "raised") return `<section class="is-block is-raised" data-reveal>${head}${(b.paras || []).map(p => `<p class="muted small">${T.esc(p)}</p>`).join("")}
      <ol class="raised">${b.items.map(i => `<li><div class="rz-top"><a href="#/company/${T.esc(i.id)}"><b>${T.esc(i.name)}</b></a><span class="rz-amt mono">${T.esc(i.amount)}</span><span class="rz-when mono small">${T.esc(i.when)}</span></div>
        <p>${T.esc(i.text)} <a class="rz-src small" href="${T.esc(i.src.url)}" target="_blank" rel="noopener">${T.esc(i.src.publisher)}</a></p></li>`).join("")}</ol></section>`;
    if (b.kind === "puzzle") return `<section class="is-block is-puzzle" data-reveal>${head}<ol class="is-clues">${b.paras.map(p => `<li>${T.esc(p)}</li>`).join("")}</ol>${link}</section>`;
    return `<section class="is-block" data-reveal>${head}${b.paras.map(p => `<p>${T.esc(p)}</p>`).join("")}${link}${srcs(b.sources)}</section>`;
  };

  T.views.issue = function (main, slug) {
    const meta = list().find(x => x.slug === slug);
    if (!meta) return T.views.notFound(main);
    const x = (T.issues || {})[slug];
    if (!x) return T.whenLoaded(main, T.load("data/gen/issues/" + slug + ".js"), meta.title, () => T.views.issue(main, slug));
    const L = list(), i = L.indexOf(meta), older = L[i + 1], newer = L[i - 1];
    main.innerHTML = `<article class="issue">
      <header class="dz-head band-forest"><div class="wrap is-wrap">
        <p class="eyebrow mono"><a href="#/newsletter">Newsletter</a> / No. ${x.no} · ${T.esc(when(x))}</p>
        <h1>${T.esc(x.title)}</h1><p class="dz-dek">${T.esc(x.dek)}</p></div></header>
      <div class="wrap is-wrap">
        ${x.status === "draft" ? `<p class="is-draft mono small">Preview of a draft. Not published or sent.</p>` : ""}
        ${x.intro ? `<p class="is-intro">${T.esc(x.intro)}</p>` : ""}
        ${x.blocks.map(block).join("")}
        ${x.outro ? `<p class="is-outro small">${T.esc(x.outro)}</p>` : ""}
        <div class="issue-nl" id="nl-issue"></div>
        <nav class="is-nav">${older ? `<a class="btn btn-line" href="#/newsletter/${older.slug}">← No. ${older.no}</a>` : "<span></span>"}
          ${newer ? `<a class="btn btn-line" href="#/newsletter/${newer.slug}">No. ${newer.no} →</a>` : `<a class="btn btn-line" href="#/newsletter">All issues</a>`}</nav>
      </div></article>`;
    const nl = main.querySelector("#nl-issue"); nl.innerHTML = T.newsletterHTML("nl-issue-email"); T.bindNewsletter(nl);
    T.reveal(main);
  };
})();
