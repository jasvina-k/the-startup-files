/* Experience A: the chapter-based investigation. Content comes from data/investigation.js. */
(function () {
  const T = window.TSF;
  T.views = T.views || {};

  /* The case being played. Every case shares the same 8-chapter structure (see data/cases/SPEC.md). */
  let CUR = null;
  const inv = () => CUR || T.caseList[0];
  T.setCase = c => { CUR = c; };
  T.caseBySlug = slug => (T.caseList || []).find(c => c.slug === slug || c.id === slug);
  const bid = id => inv().id + ":" + id;
  const dos = () => T.dossiers[inv().dossier];
  const chapter = slug => inv().chapters.find(c => c.slug === slug);
  const qid = (ch, key) => `${inv().id}.${ch.n}.${key}`;

  /* Question ids each chapter needs before it counts as complete. */
  const required = ch => ({
    identify: ["id"], founders: ["origin", "order"], money: ["order", "match", "sleuth", "gap"],
    model: ["customer", "classify", "drivers"], financials: ["growth", "reason", "cash"],
    market: ["compare", "tension"], thesis: ["thesis"], briefing: []
  }[ch.type]).map(k => qid(ch, k));

  const chapterDone = ch => required(ch).every(id => T.store.answered(id));

  function maxPoints() {
    if (inv().stub) return inv().max;
    const c = n => inv().chapters[n - 1];
    return c(1).points + c(2).originQ.points + c(2).orderQ.points + c(3).orderQ.points + c(3).matchQ.points * c(3).matchQ.pairs.length +
      c(3).sleuthQ.points + c(3).gapQ.points + c(4).customerQ.points + c(4).classifyQ.points * c(4).classifyQ.items.length + c(4).driversQ.points +
      c(5).growthQ.points + c(5).reasonQ.points * 3 + c(5).reasonQ.bonus + c(5).cashQ.points + c(6).compareQ.points + c(6).tensionQ.points + c(7).points + c(7).bonus;
  }
  T.maxPoints = maxPoints;
  /* Points earned in this case only (quick cases score separately). */
  const invAnswers = () => Object.entries(T.store.get().answers).filter(([k]) => k.startsWith(inv().id + ".")).map(([, v]) => v);
  const invPoints = () => invAnswers().reduce((n, a) => n + (a.pts || 0), 0);
  T.invPoints = invPoints;

  function afterAnswer(ch) {
    if (chapterDone(ch)) {
      T.store.completeChapter(inv().id + "." + ch.n);
      if (ch.type === "financials") T.store.badge(bid("numbers"));
      if (ch.type === "market") T.store.badge(bid("mapper"));
      const allDone = inv().chapters.filter(c => c.type !== "briefing").every(chapterDone);
      if (allDone) T.store.badge(bid("investigator"));
    }
  }

  /* ---------- Shared renderers ---------- */
  const optsLetter = i => "ABCDEFG"[i];

  function mcq(box, ch, key, q, opts) {
    const id = qid(ch, key), a = T.store.answered(id);
    const el = T.h(`<div class="q" data-reveal>
      <p class="q-label mono">${opts.kicker || "Question"}${q.points ? ` · ${q.points} pts` : ""}</p>
      <h3 class="q-text">${T.esc(q.question)}</h3>
      <div class="q-opts">${q.options.map((o, i) => `<button type="button" class="opt" data-i="${i}"><span class="opt-l mono">${optsLetter(i)}</span><span>${T.esc(typeof o === "string" ? o : o.text)}</span></button>`).join("")}</div>
      <div class="q-out" hidden></div></div>`);
    box.appendChild(el);
    const show = (choice) => {
      el.querySelectorAll(".opt").forEach((b, i) => {
        b.disabled = true;
        if (i === q.answer) b.classList.add("right");
        else if (i === choice) b.classList.add("wrong");
      });
      const ok = choice === q.answer, out = el.querySelector(".q-out");
      out.hidden = false;
      out.innerHTML = `<p class="verdict ${ok ? "ok" : "no"}">${ok ? "Correct." : "Not quite."}</p><p>${T.esc(q.explain)}</p>${q.src ? `<p>${T.tag(q.label || "reported", q.src, dos())}</p>` : q.label ? `<p>${T.tag(q.label)}</p>` : ""}`;
    };
    if (a) show(a.choice);
    el.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
      const choice = +b.dataset.i, ok = choice === q.answer;
      if (T.store.answer(id, { choice, correct: ok }, ok ? q.points : 0)) {
        show(choice);
        if (opts.onAnswer) opts.onAnswer(ok);
        afterAnswer(ch);
      }
    }));
    return el;
  }

  function orderPuzzle(box, ch, key, q, items, onDone) {
    const id = qid(ch, key), a = T.store.answered(id);
    const correct = [...items].sort((x, y) => x.date.localeCompare(y.date)).map(x => x.id);
    let order = a ? a.order : shuffle(items.map(x => x.id), correct);
    const el = T.h(`<div class="q" data-reveal><p class="q-label mono">Puzzle · ${q.points} pts</p><h3 class="q-text">${T.esc(q.question)}</h3>
      <ol class="order"></ol><div class="q-actions"><button type="button" class="btn btn-ink check">Check the sequence</button></div><div class="q-out" hidden></div></div>`);
    box.appendChild(el);
    const list = el.querySelector(".order");
    const draw = (locked) => {
      list.innerHTML = order.map((oid, i) => {
        const it = items.find(x => x.id === oid), pos = correct.indexOf(oid) === i;
        return `<li class="order-item ${locked ? (pos ? "right" : "wrong") : ""}" data-id="${oid}">
          <span class="order-n mono">${i + 1}</span><span class="order-t">${T.esc(it.text)}</span>
          ${locked ? `<span class="mono small order-date">${T.fmtDate(it.date)}</span>` : `<span class="order-btns">
            <button type="button" class="ob" data-d="-1" ${i === 0 ? "disabled" : ""} aria-label="Move up">↑</button>
            <button type="button" class="ob" data-d="1" ${i === order.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button></span>`}</li>`;
      }).join("");
      list.querySelectorAll(".ob").forEach(b => b.addEventListener("click", () => {
        const li = b.closest("li"), i = order.indexOf(li.dataset.id), j = i + +b.dataset.d;
        [order[i], order[j]] = [order[j], order[i]]; draw(false);
        const nb = list.querySelector(`[data-id="${li.dataset.id}"] .ob[data-d="${b.dataset.d}"]`); if (nb && !nb.disabled) nb.focus();
      }));
    };
    const finish = (res) => {
      draw(true); el.querySelector(".q-actions").hidden = true;
      const out = el.querySelector(".q-out"); out.hidden = false;
      out.innerHTML = `<p class="verdict ${res.correct ? "ok" : "no"}">${res.correct ? "Exactly right." : `${res.right} of ${items.length} in the right place.`}</p>
        <p class="small">The correct order is shown with dates. ${res.correct ? "" : "Partial credit awarded."}</p>
        <p>${[...new Set(items.map(x => x.src).filter(Boolean))].map(s => T.tag("reported", s, dos())).join(" ")}</p>`;
      order = correct; draw(true);
    };
    if (a) finish(a); else draw(false);
    el.querySelector(".check").addEventListener("click", () => {
      const right = order.filter((oid, i) => correct[i] === oid).length, ok = right === items.length;
      const pts = ok ? q.points : Math.round(q.points * right / items.length / 2);
      const res = { order: [...order], right, correct: ok };
      if (T.store.answer(id, res, pts)) { finish(res); if (onDone) onDone(ok); afterAnswer(ch); }
    });
  }

  function shuffle(arr, avoid) {
    const a = [...arr];
    do { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } }
    while (avoid && a.join() === avoid.join());
    return a;
  }

  function selectGrid(box, ch, key, q, rows, choices, labelFn, pointsEach, explainFn) {
    const id = qid(ch, key), a = T.store.answered(id);
    const el = T.h(`<div class="q" data-reveal><p class="q-label mono">Challenge · ${pointsEach} pts each</p><h3 class="q-text">${T.esc(q.question)}</h3>
      <div class="grid-q">${rows.map((r, i) => `<div class="gq-row" data-i="${i}"><div class="gq-text">${labelFn(r)}</div>
        <div class="seg" role="radiogroup">${choices.map(c => `<button type="button" role="radio" aria-checked="false" class="seg-b" data-v="${T.esc(c)}">${T.esc(T.labels[c] ? T.labels[c].text : c)}</button>`).join("")}</div>
        <div class="gq-out small"></div></div>`).join("")}</div>
      <div class="q-actions"><button type="button" class="btn btn-ink check" disabled>Check answers</button></div><div class="q-out" hidden></div></div>`);
    box.appendChild(el);
    const picks = a ? a.picks : rows.map(() => null);
    const btn = el.querySelector(".check");
    const lock = () => {
      el.querySelectorAll(".gq-row").forEach((row, i) => {
        const right = picks[i] === rows[i].answer;
        row.classList.add(right ? "right" : "wrong");
        row.querySelectorAll(".seg-b").forEach(b => { b.disabled = true; if (b.dataset.v === rows[i].answer) b.classList.add("is-answer"); });
        row.querySelector(".gq-out").innerHTML = explainFn(rows[i], right);
      });
      el.querySelector(".q-actions").hidden = true;
      const n = picks.filter((p, i) => p === rows[i].answer).length, out = el.querySelector(".q-out");
      out.hidden = false; out.innerHTML = `<p class="verdict ${n === rows.length ? "ok" : "no"}">${n} of ${rows.length} correct.</p>`;
    };
    el.querySelectorAll(".gq-row").forEach((row, i) => row.querySelectorAll(".seg-b").forEach(b => {
      if (picks[i] === b.dataset.v) { b.classList.add("on"); b.setAttribute("aria-checked", "true"); }
      b.addEventListener("click", () => {
        picks[i] = b.dataset.v;
        row.querySelectorAll(".seg-b").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
        btn.disabled = picks.some(p => p == null);
      });
    }));
    if (a) lock();
    btn.addEventListener("click", () => {
      const n = picks.filter((p, i) => p === rows[i].answer).length;
      if (T.store.answer(id, { picks: [...picks], correct: n === rows.length }, n * pointsEach)) { lock(); afterAnswer(ch); }
    });
    return el;
  }

  function multiPick(box, ch, key, q, scorer, kicker) {
    const id = qid(ch, key), a = T.store.answered(id);
    const el = T.h(`<div class="q" data-reveal><p class="q-label mono">${kicker}</p><h3 class="q-text">${T.esc(q.question)}</h3>
      <p class="small muted">Select all that apply.</p>
      <div class="q-opts">${q.options.map((o, i) => `<button type="button" class="opt opt-multi" aria-pressed="false" data-i="${i}"><span class="opt-l mono">${optsLetter(i)}</span><span>${T.esc(typeof o === "string" ? o : o.text)}</span></button>`).join("")}</div>
      <div class="q-actions"><button type="button" class="btn btn-ink check" disabled>Submit reasoning</button></div><div class="q-out" hidden></div></div>`);
    box.appendChild(el);
    const sel = new Set(a ? a.picks : []);
    const btn = el.querySelector(".check");
    const lock = (res) => {
      el.querySelectorAll(".opt").forEach((b, i) => { b.disabled = true; if (scorer.isGood(i)) b.classList.add("right"); else if (sel.has(i)) b.classList.add("wrong"); if (sel.has(i)) b.classList.add("picked"); });
      el.querySelector(".q-actions").hidden = true;
      const out = el.querySelector(".q-out"); out.hidden = false;
      out.innerHTML = `<p class="verdict ${res.full ? "ok" : "no"}">${res.full ? "Strong reasoning." : "Partly there."} <span class="mono">+${res.pts}</span></p><p>${T.esc(q.explain)}</p>`;
    };
    el.querySelectorAll(".opt").forEach(b => {
      const i = +b.dataset.i;
      if (sel.has(i)) { b.classList.add("on"); b.setAttribute("aria-pressed", "true"); }
      b.addEventListener("click", () => { sel.has(i) ? sel.delete(i) : sel.add(i); b.classList.toggle("on", sel.has(i)); b.setAttribute("aria-pressed", sel.has(i)); btn.disabled = !sel.size; });
    });
    if (a) lock(a);
    btn.addEventListener("click", () => {
      const res = scorer.score([...sel]);
      if (T.store.answer(id, Object.assign({ picks: [...sel] }, res), res.pts)) { lock(res); afterAnswer(ch); }
    });
  }

  function scoredChoice(box, ch, key, q) {
    const id = qid(ch, key), a = T.store.answered(id);
    const el = T.h(`<div class="q" data-reveal><p class="q-label mono">Interpretation · up to ${q.points} pts</p><h3 class="q-text">${T.esc(q.question)}</h3>
      <div class="q-opts">${q.options.map((o, i) => `<button type="button" class="opt" data-i="${i}"><span class="opt-l mono">${optsLetter(i)}</span><span>${T.esc(o.text)}</span></button>`).join("")}</div>
      <div class="q-out" hidden></div></div>`);
    box.appendChild(el);
    const show = c => {
      el.querySelectorAll(".opt").forEach((b, i) => { b.disabled = true; const s = q.options[i].score; if (s === 2) b.classList.add("right"); else if (i === c) b.classList.add(s ? "partial" : "wrong"); });
      const o = q.options[c], out = el.querySelector(".q-out"); out.hidden = false;
      out.innerHTML = `<p class="verdict ${o.score === 2 ? "ok" : "no"}">${["Careful.", "Reasonable, with a gap.", "Well reasoned."][o.score]} <span class="mono">+${Math.round(q.points * o.score / 2)}</span></p><p>${T.esc(o.note)}</p>${o.score < 2 ? `<p class="small muted">Best reading: ${T.esc(q.options.find(x => x.score === 2).note)}</p>` : ""}`;
    };
    if (a) show(a.choice);
    el.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
      const c = +b.dataset.i, s = q.options[c].score;
      if (T.store.answer(id, { choice: c, correct: s === 2 }, Math.round(q.points * s / 2))) { show(c); afterAnswer(ch); }
    }));
  }

  const clueCard = (c, i) => `<div class="clue" data-reveal style="--i:${i}"><span class="clue-k mono">${T.esc(c.k)}</span><p>${T.esc(c.v)}</p>${T.tag(c.label, c.src, dos())}</div>`;

  /* ---------- Chapter renderers ---------- */
  const R = {};

  R.identify = (box, ch) => {
    box.appendChild(T.h(`<div class="case-file" data-reveal><div class="redact-name"><span class="mono small">SUBJECT</span><span class="redact">██████ ██████</span></div>
      <div class="clues">${ch.clues.map(clueCard).join("")}</div></div>`));
    mcq(box, ch, "id", ch, { kicker: "Identify", onAnswer: () => {
      const r = box.querySelector(".redact"); if (r) { r.textContent = dos().name; r.classList.add("lifted"); }
    } });
    if (T.store.answered(qid(ch, "id"))) { const r = box.querySelector(".redact"); r.textContent = dos().name; r.classList.add("lifted"); }
    box.appendChild(T.h(`<p class="dossier-link" data-reveal><a href="#/company/${dos().id}">Open the full ${T.esc(dos().name)} dossier →</a></p>`));
  };

  R.founders = (box, ch) => {
    const d = dos();
    box.appendChild(T.h(`<div class="founder-files" data-reveal>${d.founders.map((f, i) => `
      <div class="ffile" data-i="${i}"><button type="button" class="ffile-tab" aria-expanded="false"><span class="mono small">FILE ${String(i + 1).padStart(2, "0")}</span><span class="ffile-name">${T.esc(f.name)}</span><span class="ffile-cta mono small">Reveal</span></button>
      <div class="ffile-body"><p class="mono small">${T.esc(f.role)}</p><p>${T.esc(f.bio)}</p>${T.tag(f.label, f.src, d)}</div></div>`).join("")}
      <div class="ffile ffile-origin"><button type="button" class="ffile-tab" aria-expanded="false"><span class="mono small">FILE 03</span><span class="ffile-name">The origin story</span><span class="ffile-cta mono small">Reveal</span></button>
      <div class="ffile-body"><p>${T.esc(d.origin)}</p>${T.tag("reported", d.originSrc || "gic", d)}</div></div></div>`));
    box.querySelectorAll(".ffile-tab").forEach(b => b.addEventListener("click", () => { const f = b.parentElement, o = f.classList.toggle("open"); b.setAttribute("aria-expanded", o); b.querySelector(".ffile-cta").textContent = o ? "Close" : "Reveal"; }));
    mcq(box, ch, "origin", ch.originQ, { kicker: "Origin" });
    orderPuzzle(box, ch, "order", ch.orderQ, ch.orderQ.items);
  };

  R.money = (box, ch) => {
    const d = dos(), cap = id => d.capital.find(c => c.id === id);
    const items = ch.orderQ.ids.map(id => { const c = cap(id); return { id, text: `${c.investors[0].replace(/ \(.*\)/, "")}${c.amount ? ", " + c.amount : ""}`, date: c.date.length === 4 ? c.date + "-06" : c.date, src: c.src }; });
    const tlBox = T.h(`<div class="tl-wrap" data-reveal><div class="sec-head small-head"><h3>The full funding record</h3><span class="mono small">${d.capital.length} events · tap to expand</span></div><div class="tl-slot"></div></div>`);
    const showTL = () => { tlBox.querySelector(".tl-slot").innerHTML = T.timelineHTML(d, d.capital); T.bindTimeline(tlBox); tlBox.hidden = false; };
    orderPuzzle(box, ch, "order", ch.orderQ, items, ok => { if (ok) T.store.badge(bid("money")); showTL(); });
    const id = qid(ch, "match"), a = T.store.answered(id);
    const rows = ch.matchQ.pairs.map(p => { const c = cap(p.round); return { text: `${T.fmtDate(c.date)} · ${c.round} · ${c.amount}`, answer: p.answer }; });
    selectGrid(box, ch, "match", ch.matchQ, rows, ch.matchQ.choices, r => `<span class="mono">${T.esc(r.text)}</span>`, ch.matchQ.points,
      (r, ok) => ok ? "Correct." : `Lead: ${T.esc(r.answer)}.`);
    mcq(box, ch, "sleuth", Object.assign({}, ch.sleuthQ, { options: ch.sleuthQ.options.map(o => o.text), label: "estimated" }), { kicker: "Source check", onAnswer: ok => { if (ok) T.store.badge(bid("sleuth")); } });
    mcq(box, ch, "gap", ch.gapQ, { kicker: "Evidence gap" });
    const n = d.capitalNote;
    box.appendChild(T.h(`<aside class="rnote" data-reveal><p class="rnote-h mono">Research note</p>
      <dl><dt>What we know</dt><dd>${T.esc(n.know)}</dd><dt>What remains unclear</dt><dd>${T.esc(n.unclear)}</dd><dt>The research question</dt><dd>${T.esc(n.question)}</dd></dl></aside>`));
    box.appendChild(tlBox);
    if (T.store.answered(qid(ch, "order"))) showTL(); else tlBox.hidden = true;
  };

  R.model = (box, ch) => {
    const d = dos(), m = d.company.model;
    mcq(box, ch, "customer", ch.customerQ, { kicker: "Customers" });
    const diagram = T.h(`<div class="bm" data-reveal>
      <div class="bm-col"><p class="bm-h mono">Who pays</p><div class="bm-node bm-cust">${T.esc(m.customer || "Individual two-wheeler buyers")} ${T.tag(m.customerLabel || "reported", m.customer ? m.customerSrc : "wiki", d)}</div></div>
      <div class="bm-arrow" aria-hidden="true">→</div>
      <div class="bm-col"><p class="bm-h mono">How money comes in</p>${m.streams.map(s => `<div class="bm-node ${s.label === "analysis" ? "bm-dash" : ""}"><b>${T.esc(s.name)}</b><span class="small">${T.esc(s.detail)}</span>${T.tag(s.label, s.src, d)}</div>`).join("")}</div>
      <div class="bm-arrow" aria-hidden="true">→</div>
      <div class="bm-col"><p class="bm-h mono">Where it goes</p>${m.costs.map(s => `<div class="bm-node bm-cost ${s.label === "analysis" ? "bm-dash" : ""}"><b>${T.esc(s.name)}</b><span class="small">${T.esc(s.detail)}</span>${T.tag(s.label, s.src, d)}</div>`).join("")}</div>
      <p class="bm-note small">${T.esc(m.note)} Dashed boxes are analysis.</p></div>`);
    selectGrid(box, ch, "classify", ch.classifyQ, ch.classifyQ.items, ch.classifyQ.choices, r => T.esc(r.text), ch.classifyQ.points,
      (r, ok) => `${ok ? "Correct" : "It is " + T.labels[r.answer].text.toLowerCase()}. ${r.src ? T.tag(r.answer, r.src, d) : "No source discloses this; it is a hypothesis."}`);
    const drivers = ch.driversQ;
    multiPick(box, ch, "drivers", drivers, {
      isGood: i => drivers.correct.includes(i),
      score: picks => { const g = picks.filter(i => drivers.correct.includes(i)).length, b = picks.length - g; const pts = Math.max(0, g * drivers.points / 2 - b * 20); return { pts, full: g === drivers.correct.length && !b, correct: g === drivers.correct.length && !b }; }
    }, `Profit drivers · ${drivers.points} pts`);
    if (T.store.answered(qid(ch, "classify"))) box.appendChild(diagram);
    else { const ph = T.h(`<p class="locked-note small mono" data-reveal>The business model diagram unlocks after the labelling challenge.</p>`); box.appendChild(ph); T.onView("progress", () => { if (T.store.answered(qid(ch, "classify")) && ph.isConnected) { ph.replaceWith(diagram); } }); }
  };

  R.financials = (box, ch) => {
    const d = dos(), F = d.financials;
    let sel = F.years[F.years.length - 1].fy;
    const panel = T.h(`<div class="fin" data-reveal>
      <div class="fin-tabs" role="tablist">${F.years.map(y => `<button type="button" role="tab" class="fin-tab" data-fy="${y.fy}">${y.fy}</button>`).join("")}</div>
      <div class="fin-grid"><div class="fin-chart"></div><div class="fin-side"></div></div>
      <p class="small muted">${T.esc(F.note)}</p></div>`);
    box.appendChild(panel);
    const draw = () => {
      panel.querySelector(".fin-chart").innerHTML = T.finChart(F.years, sel);
      panel.querySelectorAll(".fin-tab").forEach(b => { b.classList.toggle("on", b.dataset.fy === sel); b.setAttribute("aria-selected", b.dataset.fy === sel); });
      const i = F.years.findIndex(y => y.fy === sel), y = F.years[i], p = F.years[i - 1];
      const ch = (a, b) => (a != null && b != null) ? ((a / b - 1) * 100) : null;
      const delta = (v, inv) => v == null ? "" : `<span class="delta ${(inv ? -v : v) >= 0 ? "up" : "down"}">${v >= 0 ? "▲" : "▼"} ${Math.abs(v).toFixed(1)}%</span>`;
      const row = (k, v, dv, inv, note) => `<div class="fin-row"><span class="fin-k">${k}</span><span class="fin-v mono">${v}</span>${dv != null ? delta(dv, inv) : "<span></span>"}${note ? `<span class="fin-note small">${T.esc(note)}</span>` : ""}</div>`;
      panel.querySelector(".fin-side").innerHTML = `<p class="fin-year mono">${y.fy} ${T.tag(y.label, y.src, d)}</p>
        ${row("Revenue from operations", T.fmtCr(y.revenue), p && ch(y.revenue, p.revenue))}
        ${row("Total expenses", y.expenses == null ? "Not disclosed here" : T.fmtCr(y.expenses), p && ch(y.expenses, p.expenses), true)}
        ${y.loss == null && y.profit != null ? row("Profit for the year", "+" + T.fmtCr(y.profit), p && p.profit != null ? ch(y.profit, p.profit) : null, false, y.lossNote)
          : row("Loss for the year", y.loss == null ? "Not disclosed here" : "−" + T.fmtCr(y.loss), p && p.loss != null && y.loss != null ? ch(y.loss, p.loss) : null, true, y.lossNote)}
        ${row("EBITDA", y.ebitda == null ? "Not disclosed here" : (y.ebitda < 0 ? "−" : "") + T.fmtCr(y.ebitda), null)}
        ${row("Operating cash flow", y.ocf == null ? "Not disclosed here" : (y.ocf < 0 ? "−" : "+") + T.fmtCr(y.ocf), null)}
        ${y.borrowingsCurrent != null ? row("Current borrowings", T.fmtCr(y.borrowingsCurrent), null) : ""}
        ${y.units ? row(F.unitsLabel || "Vehicles sold", y.units.toLocaleString("en-IN"), null) : ""}`;
      panel.querySelectorAll(".bar-g").forEach(g => { const go = () => { sel = g.dataset.fy; draw(); }; g.addEventListener("click", go); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }); });
    };
    panel.querySelectorAll(".fin-tab").forEach(b => b.addEventListener("click", () => { sel = b.dataset.fy; draw(); }));
    draw();
    const lq = F.latestQuarter;
    if (lq) box.appendChild(T.h(`<p class="fin-q small" data-reveal><span class="mono">LATEST QUARTER</span> ${T.esc(lq.period)}: revenue ${T.fmtCr(lq.revenue)}${lq.loss != null ? `, loss ${T.fmtCr(lq.loss)}${lq.lossPrior != null ? ` against ${T.fmtCr(lq.lossPrior)} a year earlier` : ""}` : lq.profit != null ? `, profit ${T.fmtCr(lq.profit)}` : ""}. ${T.tag(lq.label, lq.src, d)}</p>`));
    mcq(box, ch, "growth", ch.growthQ, { kicker: "Calculate" });
    const rq = ch.reasonQ;
    multiPick(box, ch, "reason", rq, {
      isGood: i => rq.options[i].good,
      score: picks => { const g = picks.filter(i => rq.options[i].good).length, b = picks.length - g, goodN = rq.options.filter(o => o.good).length; const full = g === goodN && !b; return { pts: Math.max(0, g * rq.points - b * rq.points) + (full ? rq.bonus : 0), full, correct: full }; }
    }, `Reasoning · up to ${rq.points * 3 + rq.bonus} pts`);
    scoredChoice(box, ch, "cash", ch.cashQ);
  };

  R.market = (box, ch) => {
    const d = dos(), M = d.market;
    box.appendChild(T.h(`<div class="mkt" data-reveal><p class="lede-s">${T.esc(M.context)} ${T.tag(M.contextLabel)}</p>
      <div class="tablebox"><table class="peer"><thead><tr><th>Company</th><th>Model</th><th>Notes</th><th>Label</th></tr></thead>
      <tbody>${M.peers.map(p => `<tr class="${p.name === d.name ? "self" : ""}"><td><b>${T.esc(p.name)}</b></td><td>${T.esc(p.type)}</td><td>${T.esc(p.notes)}</td><td>${T.tag(p.label, p.src, d)}</td></tr>`).join("")}</tbody></table></div></div>`));
    mcq(box, ch, "compare", ch.compareQ, { kicker: "Compare models" });
    mcq(box, ch, "tension", ch.tensionQ, { kicker: "Follow the shareholders" });
    box.appendChild(T.h(`<aside class="rnote" data-reveal><p class="rnote-h mono">Risk register ${T.tag("analysis")}</p><ul>${M.risks.map(r => `<li>${T.esc(r)}</li>`).join("")}</ul></aside>`));
  };

  R.thesis = (box, ch) => {
    const d = dos(), id = qid(ch, "thesis"), a = T.store.answered(id), F = d.financials.years;
    const f26 = F[F.length - 1];
    box.appendChild(T.h(`<div class="brief" data-reveal><p class="mono small">DOSSIER SUMMARY · ${T.esc(d.name).toUpperCase()}</p>
      <div class="brief-grid">${(ch.brief || []).map(x => `<div><span class="big mono ${x.neg ? "neg" : ""}">${T.esc(x.big)}</span><span class="small">${T.esc(x.text)}</span>${T.tag(x.label, x.src, d)}</div>`).join("")}</div></div>`));
    const el = T.h(`<div class="q thesis" data-reveal><p class="q-label mono">Your position · up to ${ch.points + ch.bonus} pts</p>
      <h3 class="q-text">Would you investigate this company further as a potential investment?</h3>
      <div class="positions">${ch.positions.map(p => `<button type="button" class="pos" data-id="${p.id}" aria-pressed="false"><b>${T.esc(p.label)}</b><span class="small">${T.esc(p.note)}</span></button>`).join("")}</div>
      <label class="mono small" for="thesis-text">Your reasoning (at least ${ch.minChars} characters; cite evidence and name a risk)</label>
      <textarea id="thesis-text" rows="5" placeholder="${T.esc(ch.placeholder || "Example: cite one figure from the dossier, say what it tells you, and name the biggest risk you see...")}"></textarea>
      <div class="q-actions"><span class="mono small count">0 / ${ch.minChars}</span><button type="button" class="btn btn-ink submit" disabled>File my thesis</button></div>
      <div class="q-out" hidden></div></div>`);
    box.appendChild(el);
    let pos = a ? a.position : null;
    const ta = el.querySelector("textarea"), btn = el.querySelector(".submit"), cnt = el.querySelector(".count");
    const update = () => { cnt.textContent = `${ta.value.trim().length} / ${ch.minChars}`; btn.disabled = !pos || ta.value.trim().length < ch.minChars; };
    el.querySelectorAll(".pos").forEach(b => { if (b.dataset.id === pos) { b.classList.add("on"); b.setAttribute("aria-pressed", "true"); }
      b.addEventListener("click", () => { pos = b.dataset.id; el.querySelectorAll(".pos").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); update(); }); });
    ta.addEventListener("input", update);
    const reveal = (res) => {
      el.querySelectorAll(".pos").forEach(b => b.disabled = true); ta.readOnly = true; el.querySelector(".q-actions").hidden = true;
      const v = d.view, out = el.querySelector(".q-out"); out.hidden = false;
      out.innerHTML = `<p class="verdict ok">Thesis filed. <span class="mono">+${res.pts}</span></p>
        <p class="small">${res.ev ? "You cited evidence." : "Try citing a specific figure next time."} ${res.risk ? "You named a risk." : "Naming a risk earns more credit."}</p>
        <div class="editorial"><p class="mono small">THE RESEARCHER'S VIEW ${T.tag("analysis")}</p>
        <div class="ed-cols"><div><h4>Strengths</h4><ul>${v.strengths.map(s => `<li>${T.esc(s)}</li>`).join("")}</ul></div>
        <div><h4>Risks</h4><ul>${v.risks.map(s => `<li>${T.esc(s)}</li>`).join("")}</ul></div>
        <div><h4>Unanswered</h4><ul>${v.questions.map(s => `<li>${T.esc(s)}</li>`).join("")}</ul></div></div>
        <p class="ed-verdict">${T.esc(v.verdict)}</p>
        <p class="small muted">This is our reading of public evidence. It does not describe any investor's actual reasons, which have not been published.</p></div>`;
    };
    if (a) { ta.value = a.text; reveal(a); }
    btn.addEventListener("click", () => {
      const txt = ta.value.trim(), low = txt.toLowerCase();
      const ev = ch.evidenceWords.some(w => low.includes(w)) || /\d/.test(txt), risk = ch.riskWords.some(w => low.includes(w));
      const pts = ch.points + (ev ? ch.bonus / 2 : 0) + (risk ? ch.bonus / 2 : 0);
      const res = { position: pos, text: txt, ev, risk, pts, correct: ev && risk };
      if (T.store.answer(id, res, pts)) { T.store.setThesis(Object.assign({ caseId: inv().id }, res)); if (ev && risk) T.store.badge(bid("diligence")); reveal(res); afterAnswer(ch); }
    });
  };

  R.briefing = (box) => {
    const p = T.store.get(), all = invAnswers(), I = inv(), pts = invPoints(), th = T.store.answered(qid(I.chapters[6], "thesis"));
    const qs = all.length, right = all.filter(x => x.correct).length;
    const chaptersDone = I.chapters.filter(c => c.type !== "briefing" && chapterDone(c)).length;
    const max = maxPoints(), pct = Math.min(100, Math.round(pts / max * 100));
    const rank = pct >= 85 ? "Lead analyst" : pct >= 65 ? "Senior associate" : pct >= 40 ? "Associate" : "Analyst in training";
    const pos = th ? I.chapters[6].positions.find(x => x.id === th.position) : null;
    box.appendChild(T.h(`<div class="scorecard" data-reveal>
      <div class="sc-main"><p class="mono small">INVESTIGATION SCORECARD · ${T.esc(I.caseNo).toUpperCase()}</p>
        <p class="sc-points mono">${pts}<span>/ ${max}</span></p><p class="sc-rank">${rank}</p>
        <div class="meter"><i style="width:${pct}%"></i></div></div>
      <dl class="sc-stats">
        <div><dt>Chapters completed</dt><dd class="mono">${chaptersDone} / 7</dd></div>
        <div><dt>Questions answered</dt><dd class="mono">${qs}</dd></div>
        <div><dt>Answered fully right</dt><dd class="mono">${right}</dd></div>
        <div><dt>Sources opened</dt><dd class="mono">${p.log.length} / ${Object.keys(dos().sources).length}</dd></div>
        ${T.quickDone && T.quickDone() ? `<div><dt>Quick cases solved</dt><dd class="mono">${(T.quickCases || []).filter(c => (T.store.answered("quick." + c.id) || {}).correct).length} / ${(T.quickCases || []).length}</dd></div>` : ""}
        <div><dt>Achievements</dt><dd class="mono">${I.badges.filter(b => p.badges.includes(bid(b.id))).length} / ${I.badges.length}</dd></div>
        <div><dt>Your position</dt><dd>${pos ? T.esc(pos.label) : "Not filed yet"}</dd></div>
      </dl></div>`));
    box.appendChild(T.h(`<div class="badges" data-reveal>${I.badges.map(b => T.badgeHTML(b, p.badges.includes(bid(b.id)))).join("")}</div>`));
    box.appendChild(T.h(`<div class="final-cta" data-reveal>
      <a class="btn btn-gold" href="#/company/${dos().id}">Read the full dossier</a>
      ${I.reportLink ? `<a class="btn btn-line" href="${I.reportLink}">See the underlying research</a>` : ""}
      <a class="btn btn-line" href="#/investigate">Choose another case</a>
      <a class="btn btn-line" href="#/directory">Explore all ${T.companies.length} companies</a>
      <button type="button" class="btn btn-ghost reset">Reset this case</button></div>`));
    let armed = false;
    box.querySelector(".reset").addEventListener("click", e => {
      if (!armed) { armed = true; e.target.textContent = "Click again to erase this case's progress"; setTimeout(() => { armed = false; e.target.textContent = "Reset this case"; }, 4000); return; }
      T.store.resetCase(I.id); T.toast("Progress for this case cleared."); T.go("/investigate/" + I.slug);
    });
  };

  /* ---------- Shell ---------- */

  /* Chapter state: done, active (the next one to play) or locked (after the active one). */
  const LOCK = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  function chState(c) {
    const I = inv(), list = I.chapters;
    const nextIdx = list.findIndex(x => x.type !== "briefing" && !chapterDone(x));
    const idx = list.indexOf(c);
    if (c.type === "briefing") return "active"; /* the scorecard is always viewable */
    if (chapterDone(c)) return "done";
    if (nextIdx === -1) return "active";
    if (idx === nextIdx) return "active";
    return idx > nextIdx ? "locked" : "active";
  }
  T.chState = chState;

  function rail(active) {
    const I = inv(), max = maxPoints(), pts = invPoints();
    return `<aside class="rail">
      <a class="rail-case" href="#/investigate/${I.slug}"><span class="mono small">${T.esc(I.caseNo)}</span><b>${T.esc(I.title)}</b></a>
      <div class="meter meter-thin" role="progressbar" aria-label="Case points" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${pts}"><i style="width:${Math.min(100, Math.round(pts / max * 100))}%"></i></div>
      <div class="rail-meta"><span><b>${pts}</b> / ${max} pts</span><span><b>${I.chapters.filter(c => c.type !== "briefing" && chapterDone(c)).length}</b> / 7 done</span></div>
      <ol class="rail-list">${I.chapters.map(c => {
        const st = chState(c), done = st === "done";
        if (st === "locked" && c.slug !== active) return `<li><span class="rl-lock" title="Finish the earlier chapters first"><span class="mono">${String(c.n).padStart(2, "0")}</span><span>${T.esc(c.title)}</span>${LOCK}</span></li>`;
        return `<li><a href="#/investigate/${I.slug}/${c.slug}" class="${c.slug === active ? "on" : ""} ${done ? "done" : ""}">
          <span class="mono">${done ? "✓" : String(c.n).padStart(2, "0")}</span><span>${T.esc(c.title)}</span><span class="tick"></span></a></li>`;
      }).join("")}</ol></aside>`;
  }

  /* Progress for any case, without changing the case being played. */
  function caseStats(c) {
    const keep = CUR; CUR = c;
    const chs = c.chapters.filter(x => x.type !== "briefing"), done = chs.filter(chapterDone).length;
    const res = { done, total: chs.length, pts: invPoints(), max: maxPoints(), started: invAnswers().length > 0, solved: done === chs.length };
    CUR = keep; return res;
  }
  T.caseStats = caseStats;

  /* The case picker: a compact grid of case tiles. A short hook at a glance; the full hint on hover or focus. */
  const ICONS = {
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
    gem: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3 7.5 9 12 21l4.5-12L15 3"/>',
    game: '<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 12.5h4M9 10.5v4M15.5 11.5h.01M18 13.5h.01"/>',
    bricks: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 9.3h18M3 14.6h18M9 4v5.3M15 9.3v5.3M9 14.6V20"/>',
    ring: '<circle cx="12" cy="13" r="7"/><path d="M9 5.5 10.5 3h3L15 5.5"/>',
    leaf: '<path d="M20 4c-9 0-15 4.5-15 11.5 0 2.5 2 4.5 4.5 4.5C16.5 20 20 13 20 4z"/><path d="M4 20c3.5-5.5 7-8 11-10"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M2.5 12H5M19 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/>',
    basket: '<path d="M3 10h18l-2 10H5z"/><path d="M8 10l3-6M16 10l-3-6M9 14v3M12 14v3M15 14v3"/>',
    shirt: '<path d="M8 3 3 6l2 5 3-1v11h8V10l3 1 2-5-5-3c0 2-1.8 3.5-4 3.5S8 5 8 3z"/>'
  };
  const HUES = ["#2563A6", "#0F9488", "#B7791F", "#6E5BC6", "#C2453A", "#1F8A5B", "#3BA9C9", "#D97706", "#7C3AED", "#BE185D"];
  /* Leaderboard in the style of a fairground strength tester: the meter shows this player's real points
     (saved in their browser); the rankings come from data/leaderboard.js and are labelled when they are samples. */
  function leaderboard() {
    const LB = T.leaderboard || { entries: [] }, sample = LB.source !== "live";
    const rows = (LB.entries || []).slice().sort((a, b) => b.points - a.points).slice(0, 5);
    const max = (T.caseList || []).reduce((n, c) => n + caseStats(c).max, 0) + (T.quickCases || []).length * 100;
    const mine = T.store.get().points, SEG = 12, lit = max ? Math.min(SEG, Math.round(mine / max * SEG)) : 0;
    const fmt = n => n.toLocaleString("en-IN");
    /* stick figure; the winner has both arms up */
    const FIG = win => `<svg class="pd-fig" viewBox="0 0 40 52" aria-hidden="true"><circle cx="20" cy="9" r="6.5"/><path d="M20 15.5v18"/>${win ? `<path d="M20 21 9 9M20 21l11-12"/>` : `<path d="M20 21l-10 7M20 21l10 7"/>`}<path d="M20 33.5l-8 15M20 33.5l8 15"/></svg>`;
    const podium = [rows[1], rows[0], rows[2]].map((r, i) => r ? `<div class="pd pd-${[2, 1, 3][i]}" role="img" aria-label="Rank ${[2, 1, 3][i]}: ${T.esc(r.name)}, ${fmt(r.points)} points" title="${T.esc(r.name)}">
        ${FIG([2, 1, 3][i] === 1)}<span class="pd-step"><span class="mono">${fmt(r.points)}</span></span></div>` : "<div></div>").join("");
    return `<section class="lb-band"><div class="wrap"><div class="lb2">
      <div class="st" role="img" aria-label="Your score: ${fmt(mine)} of ${fmt(max)} possible points">
        <span class="st-bell ${lit === SEG ? "rung" : ""}" aria-hidden="true"></span>
        <span class="st-col" aria-hidden="true">${Array.from({ length: SEG }, (_, i) => `<i class="${SEG - i <= lit ? "on" : ""}" style="--k:${(SEG - 1 - i) / (SEG - 1)}"></i>`).join("")}</span>
        <p class="st-you"><span class="mono">${fmt(mine)}</span><span>your points</span></p>
      </div>
      <div class="lb2-board">
        <div class="lb2-head"><h2>Leaderboard</h2>${sample ? `<span class="lb-tag mono" title="Sample entries to show the layout. Live rankings are not available yet.">Sample</span>` : ""}</div>
        <div class="lb2-body"><div class="podium">${podium}</div>
        ${rows.length > 3 ? `<ol class="lb2-rest" start="4">${rows.slice(3).map((r, i) => `<li><span class="mono">${i + 4}</span><span>${T.esc(r.name)}</span><span class="mono">${fmt(r.points)}</span></li>`).join("")}</ol>` : ""}</div>
        ${sample ? `<p class="lb-note small">Sample entries. Live rankings are not available yet; your points are saved in this browser.</p>` : ""}
      </div></div></div></section>`;
  }

  T.views.picker = function (main) {
    const L = T.caseList || [], solved = L.filter(c => caseStats(c).solved).length;
    main.innerHTML = `${leaderboard()}<section class="pick-head"><div class="wrap ph-in">
        <div><h1>Pick a case</h1><p>${L.length} investigations into real startups. The company stays anonymous until you solve its case.</p></div>
        <div class="ph-stats"><span><b>${solved}</b>/${L.length} solved</span><a href="#/cases"><b>${(T.quickCases || []).length}</b> quick cases →</a></div>
      </div></section>
      <section class="pick-body"><div class="wrap"><div class="pick-grid">${L.map((c, i) => {
        const st = caseStats(c), pct = Math.min(100, Math.round(st.pts / st.max * 100)), hue = c.accent || HUES[i % HUES.length];
        const name = st.solved ? c.name || (T.dossiers[c.dossier] || {}).name || "" : "";
        const state = st.solved ? `<span class="pk-st ok" title="Solved">✓ ${T.esc(name)}</span>` : st.started ? `<span class="pk-st on">${st.done}/${st.total}</span>` : `<span class="pk-st">New</span>`;
        return `<a class="pk ${st.solved ? "is-solved" : ""}" href="#/investigate/${c.slug}" style="--hue:${hue}" aria-label="${T.esc(c.caseNo + ": " + c.title + ". " + (c.teaser || ""))}">
          <span class="pk-ico" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[c.icon] || ICONS.card}</svg></span>
          <span class="pk-t">${T.esc(c.title)}</span>
          <span class="pk-hook">${T.esc(c.hook || "")}</span>
          <span class="pk-more" aria-hidden="true">${T.esc(c.teaser || "")}</span>
          <span class="pk-f"><span class="pk-tag">${T.esc(c.sector || "")}</span><span class="pk-dots d-${(c.difficulty || "").toLowerCase()}" title="${T.esc(c.difficulty || "")}"><i></i><i></i><i></i></span>${state}</span>
          <span class="pk-bar" aria-hidden="true"><i style="width:${pct}%"></i></span></a>`;
      }).join("")}</div></div></section>`;
    T.reveal(main);
  };

  T.views.cover = function (main, slug) {
    const c = slug ? T.caseBySlug(slug) : T.caseList[0];
    if (!c) return T.views.notFound(main);
    if (c.stub) return T.whenLoaded(main, T.loadCase(c), c.title, () => T.views.cover(main, slug));
    CUR = c;
    const I = inv(), p = T.store.get();
    const next = I.chapters.find(c => c.type !== "briefing" && !chapterDone(c)) || I.chapters[7];
    const started = invAnswers().length > 0;
    main.innerHTML = `<section class="cover band-forest">
      <div class="wrap cover-in">
        <div class="cover-file" data-reveal>
          <p class="stamp"><a href="#/investigate" class="stamp-back">All cases</a> · ${T.esc(I.caseNo)}</p>
          <h1 class="cover-title">${T.esc(I.title)}</h1>
          <p class="cover-dek">${T.esc(I.dek)}</p>
          <div class="cover-meta"><span>${T.esc(I.difficulty || "")}</span><span>${T.esc(I.sector || "")}</span><span>8 chapters</span><span>${maxPoints()} points</span><span>${I.badges.length} achievements</span></div>
          <div class="cover-progress"><div class="cp-row"><span>Your progress</span><span><b>${I.chapters.filter(c => c.type !== "briefing" && chapterDone(c)).length}</b> of 7 chapters · <b>${invPoints()}</b> pts</span></div><div class="meter" role="progressbar" aria-label="Case points" aria-valuemin="0" aria-valuemax="${maxPoints()}" aria-valuenow="${invPoints()}"><i style="width:${Math.min(100, Math.round(invPoints() / maxPoints() * 100))}%"></i></div></div>
          <a class="btn btn-gold btn-big" href="#/investigate/${I.slug}/${next.slug}">${started ? "Continue: " + T.esc(next.title) : "Open the case file"} →</a>
        </div>
        <ol class="cover-chapters">${I.chapters.map(c => {
          const st = chState(c), label = { done: "Complete", active: c === next ? (started ? "Continue" : "Start here") : "Open", locked: "Locked" }[st];
          const inner = `<span class="cc-n">${st === "done" ? "✓" : c.n}</span><span class="cc-t">${T.esc(c.title)}</span><span class="cc-s">${st === "locked" ? LOCK : ""}${label}</span>`;
          return st === "locked" ? `<li data-reveal><span class="cc-lock st-locked" title="Finish the earlier chapters first">${inner}</span></li>`
            : `<li data-reveal><a class="st-${st === "active" && c !== next ? "open" : st}" href="#/investigate/${I.slug}/${c.slug}">${inner}</a></li>`;
        }).join("")}</ol>
      </div></section>
      <section class="band band-ivory"><div class="wrap"><div class="sec-head"><span class="mono sec-no">Achievements</span><h2>What you can unlock in this case</h2></div>
      <div class="badges">${I.badges.map(b => T.badgeHTML(b, p.badges.includes(bid(b.id)))).join("")}</div></div></section>`;
    T.reveal(main);
  };

  T.views.chapter = function (main, caseSlug, slug) {
    const kc = T.caseBySlug(caseSlug); if (!kc) return T.views.notFound(main);
    if (kc.stub) { const sc = kc.chapters.find(c => c.slug === slug); return T.whenLoaded(main, T.loadCase(kc), sc ? sc.title : kc.title, () => T.views.chapter(main, caseSlug, slug)); }
    CUR = kc;
    const ch = chapter(slug);
    if (!ch) return T.views.notFound(main);
    const I = inv(), idx = I.chapters.indexOf(ch), prev = I.chapters[idx - 1], next = I.chapters[idx + 1];
    main.innerHTML = `<div class="game" style="--ch:${ch.accent}">
      ${rail(slug)}
      <article class="chapter">
        <header class="ch-head"><p class="ch-no mono">${T.esc(I.caseNo)} · Chapter ${String(ch.n).padStart(2, "0")} of 08</p><h1>${T.esc(ch.title)}</h1>
          ${ch.intro ? `<p class="ch-intro">${T.esc(ch.intro)}</p>` : ""}</header>
        <div class="ch-body"></div>
        <nav class="ch-nav">${prev ? `<a class="btn btn-line" href="#/investigate/${I.slug}/${prev.slug}">← ${T.esc(prev.title)}</a>` : `<a class="btn btn-line" href="#/investigate/${I.slug}">← Case file</a>`}
          ${next ? `<a class="btn btn-ink next" href="#/investigate/${I.slug}/${next.slug}">${T.esc(next.title)} →</a>` : ""}</nav>
      </article></div>`;
    const body = main.querySelector(".ch-body");
    if (chState(ch) === "locked") {
      const open = I.chapters.find(c => chState(c) === "active");
      body.innerHTML = `<div class="locked-panel"><span class="lp-ico">${LOCK}</span><h2>This chapter is locked</h2>
        <p>Finish the earlier chapters first. Each one builds on what you found in the last.</p>
        <a class="btn btn-ink" href="#/investigate/${I.slug}/${open.slug}">Go to chapter ${open.n}: ${T.esc(open.title)} →</a></div>`;
      const nb = main.querySelector(".ch-nav .next"); if (nb) nb.remove();
      T.reveal(main); return;
    }
    if (ch.type === "briefing") body.parentElement.querySelector(".ch-intro") || body.before(T.h(`<p class="ch-intro">What you uncovered, what you scored, and where to dig next.</p>`));
    R[ch.type](body, ch);
    const nextBtn = main.querySelector(".ch-nav .next");
    const sync = () => { if (nextBtn) nextBtn.classList.toggle("ready", chapterDone(ch)); };
    sync(); T.onView("progress", sync);
    T.reveal(main);
  };
})();
