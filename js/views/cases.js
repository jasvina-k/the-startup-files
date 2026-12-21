/* Quick cases: one mystery startup per card. Content comes from data/quickcases.js; sources from data/briefs.js. */
(function () {
  const T = window.TSF;
  T.views = T.views || {};
  const PTS = 100;
  const qid = c => "quick." + c.id;
  const L = i => "ABCD"[i];

  T.quickDone = () => (T.quickCases || []).filter(c => T.store.answered(qid(c))).length;

  T.views.cases = function (main) {
    const need = (T.quickCases || []).filter(c => (T.briefIndex || {})[c.id] && !(T.briefs || {})[c.id]);
    if (need.length) return T.whenLoaded(main, Promise.all(need.map(c => T.loadBrief(c.id))), "Name the startup", () => render(main));
    render(main);
  };
  function render(main) {
    const cases = T.quickCases || [];
    const solved = () => cases.filter(c => (T.store.answered(qid(c)) || {}).correct).length;

    main.innerHTML = `<section class="cover band-forest"><div class="wrap qc-head">
        <p class="stamp mono">Quick cases · ${cases.length} mystery startups</p>
        <h1 class="cover-title">Name the startup</h1>
        <p class="cover-dek">Read the clues and pick the company. Each correct answer is worth ${PTS} points.</p>
        <p class="mono small qc-score" id="qc-score"></p>
      </div></section>
      <section class="band band-ivory"><div class="wrap qc-list" id="qc-list"></div></section>`;

    const score = () => { main.querySelector("#qc-score").textContent = `Solved ${solved()} of ${cases.length} · answered ${T.quickDone()}`; };
    const list = main.querySelector("#qc-list");

    cases.forEach((c, n) => {
      const b = (T.briefs || {})[c.id] || { sources: {} };
      const el = T.h(`<article class="q qc-card" data-reveal>
        <p class="q-label mono">File ${String(n + 2).padStart(3, "0")} · ${PTS} pts</p>
        <ul class="qc-clues">${c.clues.map(k => `<li>${T.esc(k.text)}</li>`).join("")}</ul>
        <h3 class="q-text">Which company is this?</h3>
        <div class="q-opts">${c.options.map((o, i) => `<button type="button" class="opt" data-i="${i}"><span class="opt-l mono">${L(i)}</span><span>${T.esc(o)}</span></button>`).join("")}</div>
        <div class="q-out" hidden></div></article>`);
      list.appendChild(el);
      const show = choice => {
        el.querySelectorAll(".opt").forEach((btn, i) => {
          btn.disabled = true;
          if (i === c.answer) btn.classList.add("right"); else if (i === choice) btn.classList.add("wrong");
        });
        const ok = choice === c.answer, out = el.querySelector(".q-out");
        out.hidden = false;
        out.innerHTML = `<p class="verdict ${ok ? "ok" : "no"}">${ok ? "Correct." : "Not quite."}</p><p>${T.esc(c.explain)}</p>
          <p class="small">Clue sources: ${[...new Set(c.clues.map(k => k.src).filter(Boolean))].map(k => T.tag("reported", k, b)).join(" ")}</p>
          <p><a class="more" href="#/company/${c.id}">Open the ${T.esc(c.options[c.answer])} file →</a></p>`;
      };
      const a = T.store.answered(qid(c));
      if (a) show(a.choice);
      el.querySelectorAll(".opt").forEach(btn => btn.addEventListener("click", () => {
        const choice = +btn.dataset.i, ok = choice === c.answer;
        if (T.store.answer(qid(c), { choice, correct: ok }, ok ? PTS : 0)) { show(choice); score(); }
      }));
    });
    score();
    T.reveal(main);
  }
})();
