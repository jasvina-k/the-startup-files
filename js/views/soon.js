/* Placeholder pages for sections that are not built yet. They show no tracker or job data. */
(function () {
  const T = window.TSF;
  T.views = T.views || {};
  const PAGES = {
    tracker: { title: "Funding tracker", text: "New funding rounds at the startups we follow, each with its source, will be listed here." },
    jobs: { title: "Jobs", text: "Open roles at the startups we track will be listed here, linked to each company's own careers page." }
  };
  T.views.soon = function (main, kind) {
    const P = PAGES[kind];
    main.innerHTML = `<section class="dir-head band-forest"><div class="wrap">
        <p class="eyebrow mono"><span class="soon-tag">Coming soon</span></p><h1>${T.esc(P.title)}</h1>
        <p class="lede">${T.esc(P.text)} This page is not live yet.</p></div></section>
      <section class="band band-ivory"><div class="wrap"><div id="nl-soon"></div>
        <p class="small muted soon-more">Meanwhile, browse <a href="#/directory">all companies</a> or <a href="#/investigate">play a case</a>.</p></div></section>`;
    const nl = main.querySelector("#nl-soon"); nl.innerHTML = T.newsletterHTML("nl-soon-email"); T.bindNewsletter(nl);
  };
})();
