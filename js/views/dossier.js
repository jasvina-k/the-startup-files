/* Company dossier: nine sections. Full research when a dossier file exists; an honest research brief otherwise. */
(function () {
  const T = window.TSF;
  T.views = T.views || {};

  const SECTIONS = ["The Company", "The Founders", "The Timeline", "The Capital", "The Financials", "The Market", "The Researcher's View", "Sources & Methodology", "Related Investigations"];

  /* Starting questions for companies not yet researched, by sector. These are prompts, not findings. */
  const PROMPTS = {
    "Fintech": ["Is it regulated by RBI, SEBI or IRDAI, and under which licence?", "Does revenue come from fees, interest spread or subscriptions?", "How concentrated is it on one partner bank or platform?"],
    "Health & wellness": ["Who pays: the patient, an employer or an insurer?", "Does it need clinical evidence or regulatory approval to scale?", "Is the product a one-off purchase or a recurring relationship?"],
    "Climate": ["Does the economics work without subsidies or carbon credits?", "Is the customer a household, a business or a government?", "How capital-intensive is each new unit of capacity?"],
    "Consumer": ["What share of sales comes from its own channels versus marketplaces?", "What is the gross margin after discounts and returns?", "How much does it spend to acquire each repeat customer?"],
    "AI & deep tech": ["How long until a commercial product, and what must be proven first?", "Is the core technology patented or easily copied?", "Who are the first paying customers and what do they pay for?"],
    "Software & services": ["Is revenue recurring, and how quickly do customers leave?", "Does it sell to small businesses or large enterprises?", "What does it cost to serve each additional customer?"],
    "Media": ["Is revenue from subscriptions, advertising or brand partnerships?", "How dependent is reach on one platform's algorithm?", "Can the audience be monetised beyond content?"],
    "Mobility": ["What is the cost per unit today and the path to lowering it?", "How exposed is it to battery and commodity prices?", "Do government incentives shape demand?"],
    "Education": ["Who pays: the learner, parents or an employer?", "How are outcomes measured and proven?", "Is demand seasonal or tied to exam cycles?"],
    "Real estate": ["Does it earn transaction fees or hold assets on its balance sheet?", "How sensitive is demand to interest rates?", "What regulatory approvals does each project need?"]
  };

  function shell(main, c, title, dek, accent, bodyHTML) {
    main.innerHTML = `<article class="dossier" style="--acc:${accent}">
      <header class="dz-head band-forest"><div class="wrap">
        <p class="eyebrow mono"><a href="#/directory">Companies</a> / ${T.esc(c.sector)} / ${T.esc(c.name)}</p>
        <div class="dz-title-row"><h1>${T.esc(title)}</h1><div class="dz-marks">${c.funds.map(f => T.fundMark(f)).join("")}</div></div>
        <p class="dz-dek">${T.esc(dek)}</p>
        <div class="dz-meta mono small">
          <span>Sector <b>${T.esc(c.sector)}</b></span><span>Founded <b>${c.founded || "n/d"}</b></span><span>Stage <b>${T.esc(c.stage || "n/d")}</b></span>
          <span>Status <b>${T.statusText[c.status]}</b></span>${c.dossier ? `<span>Updated <b>${T.fmtDate(c.dossier.updated)}</b></span>` : ""}</div>
      </div></header>
      <div class="wrap dz-grid">
        <nav class="dz-toc" aria-label="Dossier sections"><ol>${SECTIONS.map((s, i) => `<li><a href="#" data-sec="s${i + 1}"><span class="mono">${String(i + 1).padStart(2, "0")}</span> ${s}</a></li>`).join("")}</ol></nav>
        <div class="dz-body">${bodyHTML}</div>
      </div></article>`;
    main.querySelectorAll(".dz-toc a").forEach(a => a.addEventListener("click", e => {
      e.preventDefault(); const el = main.querySelector("#" + a.dataset.sec);
      if (el) el.scrollIntoView({ behavior: T.reduced() ? "auto" : "smooth", block: "start" });
    }));
    if ("IntersectionObserver" in window) {
      const links = main.querySelectorAll(".dz-toc a");
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle("on", l.dataset.sec === e.target.id)); }), { rootMargin: "-30% 0px -60% 0px" });
      main.querySelectorAll(".dz-sec").forEach(s => io.observe(s));
    }
    T.bindTimeline(main);
    T.reveal(main);
  }

  const sec = (i, inner, extra) => `<section class="dz-sec" id="s${i}" data-reveal><h2><span class="mono">${String(i).padStart(2, "0")}</span>${SECTIONS[i - 1]}</h2>${extra || ""}${inner}</section>`;
  const nd = (what, how) => `<div class="nd-box"><span class="ev ev-nd">Not disclosed</span><p><b>${T.esc(what)}</b></p>${how ? `<p class="small">${T.esc(how)}</p>` : ""}</div>`;

  function related(c) {
    const same = T.companies.filter(x => x.id !== c.id && x.sector === c.sector).slice(0, 6);
    const fund = T.companies.filter(x => x.id !== c.id && x.funds.some(f => c.funds.includes(f)) && x.sector !== c.sector);
    const pick = fund.sort((a, b) => (b.status === "researched") - (a.status === "researched") || (b.multi - a.multi)).slice(0, 6);
    const li = x => `<li><a href="#/company/${x.id}"><b>${T.esc(x.name)}</b><span class="small muted">${T.esc(x.desc)}</span></a>${T.fundMarks(x.funds)}</li>`;
    const reports = T.research.filter(r => (r.id === "overlap" && c.multi) || (r.id === "wtfund-cohorts" && c.funds.includes("WTFund")) || r.id === "four-vehicles");
    return `<div class="rel"><div><h3 class="mono small">Same sector · ${T.esc(c.sector)}</h3><ul>${same.map(li).join("")}</ul></div>
      <div><h3 class="mono small">Same vehicle</h3><ul>${pick.map(li).join("")}</ul></div>
      <div><h3 class="mono small">Related research</h3><ul>${reports.map(r => `<li><a href="#/research/${r.id}"><b>${r.no} · ${T.esc(r.title)}</b><span class="small muted">${T.esc(r.kind)}</span></a></li>`).join("")}</ul></div></div>`;
  }

  function membership(c) {
    return c.funds.map(f => {
      const S = T.config.fundSources[f], lbl = T.funds[f].membership;
      return `<li>${T.fundMark(f, true)} <b>${f}</b> <span class="muted">${T.esc(c.categories[f])}${c.notes[f] ? " · " + T.esc(c.notes[f]) : ""}</span>
        <span class="ev ev-${lbl}">${T.labels[lbl].text}</span><a class="fn" href="${T.esc(S.url)}" target="_blank" rel="noopener">${T.esc(S.label)}</a></li>`;
    }).join("");
  }

  /* ---------- Full researched dossier ---------- */
  function full(main, c) {
    const d = c.dossier, tag = (l, s) => T.tag(l, s, d), F = d.financials;
    const sorted = [...d.capital];
    let sel = F.years[F.years.length - 1].fy;
    const body =
      sec(1, `<p class="dz-lede">${T.esc(d.company.summary)}</p>
        <dl class="facts">${d.company.facts.map(f => `<div><dt>${T.esc(f.k)}</dt><dd>${T.esc(f.v)} ${tag(f.label, f.src)}</dd></div>`).join("")}</dl>
        <h3 class="h3">How the business model works</h3><p class="small muted">${T.esc(d.company.model.note)}</p>
        <div class="two-lists"><div><p class="mono small">REVENUE</p><ul>${d.company.model.streams.map(s => `<li><b>${T.esc(s.name)}</b>: ${T.esc(s.detail)} ${tag(s.label, s.src)}</li>`).join("")}</ul></div>
        <div><p class="mono small">COSTS</p><ul>${d.company.model.costs.map(s => `<li><b>${T.esc(s.name)}</b>: ${T.esc(s.detail)} ${tag(s.label, s.src)}</li>`).join("")}</ul></div></div>`) +
      sec(2, `<div class="founders">${d.founders.map(f => `<div class="founder"><p class="f-name">${T.esc(f.name)}</p><p class="mono small">${T.esc(f.role)}</p><p>${T.esc(f.bio)}</p>${tag(f.label, f.src)}</div>`).join("")}</div>
        <blockquote class="pull">${T.esc(d.origin)}</blockquote>`) +
      sec(3, T.timelineHTML(d, d.timeline)) +
      sec(4, `<div class="cap-sum mono small"><span>${d.capital.length} recorded events</span><span>${d.capital.filter(x => x.amount).length} with a disclosed amount</span><span>Backers in this record: ${[...new Set(d.capital.flatMap(x => x.investors.map(i => i.replace(/ \(.*\)/, ""))))].length}</span></div>
        ${T.timelineHTML(d, sorted)}
        <aside class="rnote"><p class="rnote-h mono">Research note</p><dl><dt>What we know</dt><dd>${T.esc(d.capitalNote.know)}</dd><dt>What remains unclear</dt><dd>${T.esc(d.capitalNote.unclear)}</dd><dt>The research question</dt><dd>${T.esc(d.capitalNote.question)}</dd></dl></aside>
        <h3 class="h3">Backed by</h3><ul class="memb">${membership(c)}</ul>`) +
      sec(5, `<div class="fin"><div class="fin-tabs" role="tablist">${F.years.map(y => `<button type="button" class="fin-tab" data-fy="${y.fy}">${y.fy}</button>`).join("")}</div>
        <div class="fin-grid"><div class="fin-chart"></div><div class="fin-side"></div></div><p class="small muted">${T.esc(F.note)}</p></div>
        <div class="tablebox"><table class="fin-table"><thead><tr><th>${T.esc(F.unit)}</th>${F.years.map(y => `<th>${y.fy}</th>`).join("")}</tr></thead><tbody>
          <tr><td>Revenue from operations</td>${F.years.map(y => `<td class="mono">${y.revenue.toLocaleString("en-IN")}</td>`).join("")}</tr>
          <tr><td>Revenue growth</td>${F.years.map((y, i) => `<td class="mono">${i ? ((y.revenue / F.years[i - 1].revenue - 1) * 100).toFixed(1) + "%" : "n/d"}</td>`).join("")}</tr>
          <tr><td>Total expenses</td>${F.years.map(y => `<td class="mono">${y.expenses == null ? "n/d" : y.expenses.toLocaleString("en-IN")}</td>`).join("")}</tr>
          <tr><td>Profit or (loss) for the year</td>${F.years.map(y => y.loss != null ? `<td class="mono neg">(${y.loss.toLocaleString("en-IN")})</td>` : y.profit != null ? `<td class="mono">${y.profit.toLocaleString("en-IN")}</td>` : `<td class="mono">n/d</td>`).join("")}</tr>
          <tr><td>EBITDA</td>${F.years.map(y => `<td class="mono">${y.ebitda == null ? "n/d" : y.ebitda.toLocaleString("en-IN")}</td>`).join("")}</tr>
          <tr><td>Operating cash flow</td>${F.years.map(y => `<td class="mono">${y.ocf == null ? "n/d" : y.ocf.toLocaleString("en-IN")}</td>`).join("")}</tr>
          <tr><td>Evidence</td>${F.years.map(y => `<td>${tag(y.label, y.src)}</td>`).join("")}</tr></tbody></table></div>`) +
      sec(6, `<p>${T.esc(d.market.context)} ${tag(d.market.contextLabel)}</p>
        <div class="tablebox"><table class="peer"><thead><tr><th>Company</th><th>Model</th><th>Notes</th><th>Label</th></tr></thead><tbody>${d.market.peers.map(p => `<tr class="${p.name === d.name ? "self" : ""}"><td><b>${T.esc(p.name)}</b></td><td>${T.esc(p.type)}</td><td>${T.esc(p.notes)}</td><td>${tag(p.label, p.src)}</td></tr>`).join("")}</tbody></table></div>
        <h3 class="h3">Key risks ${tag("analysis")}</h3><ul>${d.market.risks.map(r => `<li>${T.esc(r)}</li>`).join("")}</ul>`) +
      sec(7, `<div class="view"><div class="ed-cols"><div><h4>Strengths</h4><ul>${d.view.strengths.map(s => `<li>${T.esc(s)}</li>`).join("")}</ul></div>
        <div><h4>Risks</h4><ul>${d.view.risks.map(s => `<li>${T.esc(s)}</li>`).join("")}</ul></div>
        <div><h4>Unanswered questions</h4><ul>${d.view.questions.map(s => `<li>${T.esc(s)}</li>`).join("")}</ul></div></div>
        <p class="ed-verdict">${T.esc(d.view.verdict)}</p><p class="small muted">${tag("analysis")} Our interpretation of public evidence. It does not describe any investor's actual reasoning.</p>
        ${(() => { const k = (T.caseList || []).find(x => x.dossier === c.id); return k ? `<p><a class="btn btn-ink" href="#/investigate/${k.slug}">Play ${T.esc(k.caseNo)}: ${T.esc(k.title)} →</a></p>` : ""; })()}</div>`) +
      sec(8, `<p class="small">Financial years run April to March. Figures in ₹ crore. Primary sources are the company's own filings; secondary sources are press reports and are labelled as reported. Wikipedia was used only to locate original reporting.</p>
        <ol class="srcs">${Object.entries(d.sources).map(([k, s]) => T.srcItem({ title: s.title, url: s.url, publisher: s.publisher, date: s.date, kind: s.kind, key: k })).join("")}</ol>`) +
      sec(9, related(c));
    shell(main, c, d.name, d.tagline, d.accent, body);
    const panel = main.querySelector("#s5 .fin");
    const draw = () => {
      panel.querySelector(".fin-chart").innerHTML = T.finChart(F.years, sel);
      panel.querySelectorAll(".fin-tab").forEach(b => b.classList.toggle("on", b.dataset.fy === sel));
      const y = F.years.find(x => x.fy === sel);
      panel.querySelector(".fin-side").innerHTML = `<p class="fin-year mono">${y.fy} ${tag(y.label, y.src)}</p>
        <div class="fin-row"><span class="fin-k">Revenue</span><span class="fin-v mono">${T.fmtCr(y.revenue)}</span></div>
        <div class="fin-row"><span class="fin-k">${y.profit != null && y.loss == null ? "Profit" : "Loss"}</span><span class="fin-v mono">${y.loss != null ? "−" + T.fmtCr(y.loss) : y.profit != null ? "+" + T.fmtCr(y.profit) : "n/d"}</span></div>
        ${y.lossNote ? `<p class="small muted">${T.esc(y.lossNote)}</p>` : ""}
        <div class="fin-row"><span class="fin-k">${y.profit != null && y.loss == null ? "Profit margin" : "Loss as % of revenue"}</span><span class="fin-v mono">${y.loss != null ? Math.round(y.loss / y.revenue * 100) + "%" : y.profit != null ? (y.profit / y.revenue * 100).toFixed(1) + "%" : "n/d"}</span></div>
        ${y.units ? `<div class="fin-row"><span class="fin-k">Vehicles sold</span><span class="fin-v mono">${y.units.toLocaleString("en-IN")}</span></div>` : ""}`;
      panel.querySelectorAll(".bar-g").forEach(g => g.addEventListener("click", () => { sel = g.dataset.fy; draw(); }));
    };
    panel.querySelectorAll(".fin-tab").forEach(b => b.addEventListener("click", () => { sel = b.dataset.fy; draw(); }));
    draw();
  }

  /* ---------- Research brief for companies not yet researched ---------- */
  function brief(main, c) {
    const prompts = PROMPTS[c.sector] || PROMPTS["Software & services"];
    const how = "Private Indian companies file annual accounts with the Ministry of Corporate Affairs. These can be read through MCA filings or databases that reproduce them. Not yet added to this dossier.";
    const ev = [];
    if (c.latest) ev.push({ date: c.latest.date, title: c.latest.label, label: c.funds.includes("NKSquared") && !c.cohort ? "reported" : "verified" });
    const body =
      sec(1, `<p class="dz-lede">${T.esc(c.desc)}.</p>
        <dl class="facts"><div><dt>Sector</dt><dd>${T.esc(c.sector)} <span class="ev ev-analysis" title="Our classification">Analysis</span></dd></div>
        <div><dt>Fund category</dt><dd>${Object.entries(c.categories).map(([f, cat]) => `${T.esc(cat)} <span class="muted small">(${f})</span>`).join(", ")}</dd></div>
        ${c.cohort ? `<div><dt>WTFund cohort</dt><dd>${T.esc(c.cohort)} <span class="ev ev-verified">Verified</span></dd></div>` : ""}
        ${c.acquired ? `<div><dt>Status</dt><dd>Marked as acquired by the fund <span class="ev ev-verified">Verified</span></dd></div>` : ""}</dl>
        <p class="small muted">Description summarised from the fund's portfolio page.</p>`) +
      sec(2, nd("Founding team not yet researched.", "Start with the company's own website, its LinkedIn page and the director list in its MCA company master data.")) +
      sec(3, ev.length ? T.timelineHTML({ sources: {} }, ev.map(e => Object.assign({ round: e.title }, e))) + nd("Other milestones not yet researched.") : nd("No milestones researched yet.", "Founding date, launches and expansions will appear here once sourced.")) +
      sec(4, `<h3 class="h3">Backed by</h3><ul class="memb">${membership(c)}</ul>
        ${c.latest ? `<p>Latest known event: <b>${T.esc(c.latest.label)}</b>, ${T.fmtDate(c.latest.date)}.</p>` : ""}
        <aside class="rnote"><p class="rnote-h mono">Research note</p><dl>
          <dt>What we know</dt><dd>${T.esc(c.name)} appears in the portfolio of ${c.funds.join(" and ")}.</dd>
          <dt>What remains unclear</dt><dd>The size, date and terms of each investment, and the company's other backers.</dd>
          <dt>The research question</dt><dd>Is this a lead position or a small participation in a larger round?</dd></dl></aside>`) +
      sec(5, nd("No financial statements added yet.", how)) +
      sec(6, `<p>Other companies in this dataset working in ${T.esc(c.sector.toLowerCase())}:</p>
        <ul class="peers-inline">${T.companies.filter(x => x.sector === c.sector && x.id !== c.id).slice(0, 12).map(x => `<li><a href="#/company/${x.id}">${T.esc(x.name)}</a></li>`).join("")}</ul>
        ${nd("Market sizing and competitor analysis not yet researched.")}`) +
      sec(7, `<div class="view"><p><span class="ev ev-analysis">Analysis</span> No view yet. These are the questions a first pass would try to answer:</p>
        <ol class="prompts">${prompts.map(p => `<li>${T.esc(p)}</li>`).join("")}</ol></div>`) +
      sec(8, `<ol class="srcs">${c.funds.map(f => { const S = T.config.fundSources[f]; return T.srcItem({ title: S.label, url: S.url, publisher: f + " portfolio", date: S.checked, prefix: "Checked ", kind: f === "NKSquared" ? "secondary" : "primary" }); }).join("")}</ol>
        <p class="small">Membership is verified against each fund's own portfolio page. NKSquared publishes no portfolio, so its holdings are reported from deal databases and press coverage. Sector assignment is our own classification.</p>`) +
      sec(9, related(c));
    shell(main, c, c.name, c.desc, T.sectorColors[c.sector] || "var(--gold)", body);
  }


  /* ---------- Research file: sourced brief from data/briefs.js ---------- */
  function researched(main, c) {
    const b = c.brief, D = { sources: b.sources || {} };
    const lab = x => x && x.label ? x.label : "reported";
    const tag = (x) => T.tag(lab(x), x && x.src, D);
    const kam = typeof b.kamath === "string" ? { text: b.kamath } : b.kamath;
    const ms = (b.milestones || []).map(m => ({ date: m.date, title: m.text, label: lab(m), src: m.src }));
    const rounds = (b.funding || []).map(r => ({ date: r.date, round: r.round, amount: r.amount, investors: r.lead ? [].concat(r.lead) : null, label: lab(r), src: r.src }));
    const F = b.financials;
    const srcList = Object.entries(D.sources);
    const body =
      sec(1, `<p class="dz-lede">${T.esc(b.summary || c.desc)}</p>
        <dl class="facts">
          ${b.founded ? `<div><dt>Founded</dt><dd>${T.esc(String(b.founded))}</dd></div>` : ""}
          ${b.hq ? `<div><dt>Headquarters</dt><dd>${T.esc(b.hq)}</dd></div>` : ""}
          <div><dt>Sector</dt><dd>${T.esc(c.sector)} <span class="ev ev-analysis">Analysis</span></dd></div>
          <div><dt>Fund category</dt><dd>${Object.entries(c.categories).map(([f, cat]) => `${T.esc(cat)} <span class="muted small">(${f})</span>`).join(", ")}</dd></div></dl>`) +
      sec(2, b.founders && b.founders.length ? `<ul class="founders-list">${b.founders.map(f => `<li><b>${T.esc(f.name)}</b>${f.role ? ` <span class="muted">${T.esc(f.role)}</span>` : ""}</li>`).join("")}</ul>` : nd("Founding team not yet sourced.")) +
      sec(3, ms.length ? T.timelineHTML(D, ms) : nd("No milestones sourced yet.")) +
      sec(4, `<h3 class="h3">Backed by</h3><ul class="memb">${membership(c)}</ul>
        ${kam && kam.text ? `<p>${T.esc(kam.text)} ${tag(kam)}</p>` : ""}
        ${rounds.length ? `<h3 class="h3">Funding rounds</h3>${T.timelineHTML(D, rounds)}` : nd("Funding rounds not yet sourced.")}`) +
      sec(5, F && (F.revenue || F.profit) ? `<dl class="facts">
          ${F.revenue ? `<div><dt>Revenue ${T.esc(F.fy || "")}</dt><dd>${T.esc(F.revenue)} ${tag(F)}</dd></div>` : ""}
          ${F.profit ? `<div><dt>Profit or loss ${T.esc(F.fy || "")}</dt><dd>${T.esc(F.profit)} ${tag(F)}</dd></div>` : ""}</dl>`
        : nd("No financial statements added yet.", "Private Indian companies file annual accounts with the Ministry of Corporate Affairs.")) +
      sec(6, `<p>Other companies in this dataset working in ${T.esc(c.sector.toLowerCase())}:</p>
        <ul class="peers-inline">${T.companies.filter(x => x.sector === c.sector && x.id !== c.id).slice(0, 12).map(x => `<li><a href="#/company/${x.id}">${T.esc(x.name)}</a></li>`).join("")}</ul>`) +
      sec(7, `<div class="view"><p><span class="ev ev-analysis">Analysis</span> ${T.esc(b.view || "No view yet.")}</p></div>`) +
      sec(8, `<ol class="srcs">${srcList.map(([k, S]) => T.srcItem({ title: S.title, url: S.url, publisher: S.publisher, date: S.date, key: k })).join("")}</ol>
        <p class="small">Facts are labelled by evidence. Funding amounts are as reported at the time and may not match later filings.</p>`) +
      sec(9, related(c));
    shell(main, c, c.name, b.summary ? c.desc : c.desc, T.sectorColors[c.sector] || "var(--gold)", body);
  }

  T.views.dossier = function (main, id) {
    const c = T.company(id);
    if (!c) return T.views.notFound(main);
    const go = () => (c.dossier ? full : c.brief ? researched : brief)(main, c);
    const kase = !c.dossier && c.status === "researched" && (T.caseList || []).find(x => x.dossier === c.id);
    if (kase && kase.stub) return T.whenLoaded(main, T.loadCase(kase), c.name, go);
    if (c.bi && !c.brief) return T.whenLoaded(main, T.loadBrief(c.id), c.name, go);
    go();
  };
})();
