/* The Research Desk: report index and individual reports with live datasets. */
(function () {
  const T = window.TSF;
  T.views = T.views || {};

  const datasets = {
    briefsFounded() {
      const L = T.companies.filter(c => c.bi && c.bi.founded).map(c => ({ c, y: +String(c.bi.founded).slice(0, 4) })).sort((a, b) => a.y - b.y || a.c.name.localeCompare(b.c.name));
      const by = {}; L.forEach(x => (by[x.y] = by[x.y] || []).push(x.c));
      return `<ol class="dtl">${Object.entries(by).map(([y, cs]) => `<li style="--c:var(--gold)"><span class="mono small">${y}</span>${cs.map(c => `<a href="#/company/${c.id}"><b>${T.esc(c.name)}</b></a>`).join("")}<span class="small">${cs.map(c => T.esc(c.bi.hq || "")).filter(Boolean).join(", ")}</span></li>`).join("")}</ol>`;
    },
    coinvestors() {
      const tally = {};
      T.companies.filter(c => c.bi).forEach(c => (c.bi.leads || []).forEach(lead => [].concat(lead).join(",").split(/,| and /).map(x => x.trim()).filter(x => x && x.length < 40).forEach(n => { (tally[n] = tally[n] || new Set()).add(c.name); })));
      const rows = Object.entries(tally).filter(([n]) => !/kamath|rainmatter|gruhas|nksquared|wtfund|zerodha|others?$|existing|not stated|undisclosed/i.test(n)).map(([n, s]) => [n, [...s]]).filter(r => r[1].length > 1).sort((a, b) => b[1].length - a[1].length).slice(0, 15);
      return `<div class="tablebox"><table class="idx"><thead><tr><th>Co-investor</th><th>Companies in this set</th><th>Count</th></tr></thead><tbody>${rows.map(([n, cs]) => `<tr><td><b>${T.esc(n)}</b></td><td class="small">${cs.map(T.esc).join(", ")}</td><td class="mono">${cs.length}</td></tr>`).join("")}</tbody></table></div>`;
    },
    briefsFinancials() {
      const L = T.companies.filter(c => c.bi && c.bi.fin && c.bi.fin.revenue);
      return `<div class="tablebox"><table class="idx"><thead><tr><th>Company</th><th>Year</th><th>Revenue</th><th>Profit or loss</th><th>Vehicle</th></tr></thead><tbody>${L.map(c => { const F = c.bi.fin; return `<tr><td><a href="#/company/${c.id}"><b>${T.esc(c.name)}</b></a></td><td class="mono small">${T.esc(F.fy || "")}</td><td>${T.esc(F.revenue)}</td><td>${T.esc(F.profit && F.profit !== "null" ? F.profit : "Not disclosed")}</td><td>${T.fundMarks(c.funds)}</td></tr>`; }).join("")}</tbody></table></div>`;
    },
    sectorByFund() {
      const rows = Object.keys(T.funds).map(f => {
        const counts = {}; T.companies.filter(c => c.funds.includes(f)).forEach(c => counts[c.sector] = (counts[c.sector] || 0) + 1);
        return { fund: f, counts };
      });
      const order = Object.keys(T.sectorColors);
      const tableRows = order.map(s => `<tr><td>${s}</td>${rows.map(r => `<td class="mono">${r.counts[s] || "·"}</td>`).join("")}</tr>`).join("");
      return T.stackChart(rows, order, T.sectorColors) +
        `<details class="data-table"><summary class="mono small">Show the data table</summary><div class="tablebox"><table class="idx"><thead><tr><th>Sector</th>${rows.map(r => `<th>${r.fund}</th>`).join("")}</tr></thead><tbody>${tableRows}</tbody></table></div></details>`;
    },
    overlap() {
      const multi = T.companies.filter(c => c.multi), funds = Object.keys(T.funds);
      const W = 720, H = 300, fx = i => 90 + i * ((W - 180) / (funds.length - 1)), cx = i => 50 + i * ((W - 100) / (multi.length - 1));
      let s = "";
      multi.forEach((c, i) => c.funds.forEach(f => { s += `<path d="M${fx(funds.indexOf(f))},62 C${fx(funds.indexOf(f))},150 ${cx(i)},150 ${cx(i)},228" class="ov-line" style="stroke:${T.funds[f].color}"/>`; }));
      funds.forEach((f, i) => { s += `<g><circle cx="${fx(i)}" cy="46" r="16" style="fill:${T.funds[f].color}"/><text x="${fx(i)}" y="50" class="ov-code" text-anchor="middle">${T.funds[f].code}</text><text x="${fx(i)}" y="18" class="ov-fund" text-anchor="middle">${f}</text></g>`; });
      multi.forEach((c, i) => { s += `<a href="#/company/${c.id}"><circle cx="${cx(i)}" cy="236" r="7" class="ov-node"/><text x="${cx(i)}" y="262" class="ov-co" text-anchor="end" transform="rotate(-28 ${cx(i)} 262)">${T.esc(c.name.replace(/ \(.*\)/, ""))}</text></a>`; });
      return `<div class="tablebox"><svg class="overlap" viewBox="0 0 ${W} ${H + 40}" role="img" aria-label="Network of eight companies backed by two vehicles">${s}</svg></div>
        <ul class="ov-list">${multi.map(c => `<li><a href="#/company/${c.id}"><b>${T.esc(c.name)}</b></a> ${T.fundMarks(c.funds)} <span class="small muted">${T.esc(c.sector)}</span></li>`).join("")}</ul>`;
    },
    cohorts() {
      const order = ["C1/24", "C2/24", "C1/25"];
      return `<div class="cohorts">${order.map(k => {
        const L = T.companies.filter(c => c.cohort === k);
        return `<div class="cohort"><p class="mono small">COHORT ${k} · ${L.length} GRANTS</p><ul>${L.map(c => `<li style="--s:${T.sectorColors[c.sector]}"><a href="#/company/${c.id}"><b>${T.esc(c.name)}</b></a><span class="small">${T.esc(c.desc)}</span><span class="mono tiny">${T.esc(c.sector)}</span></li>`).join("")}</ul></div>`;
      }).join("")}</div>`;
    },
    structures() {
      return `<div class="tablebox"><table class="idx"><thead><tr><th>Vehicle</th><th>Structure</th><th>Cheque</th><th>Equity</th><th>Stage</th><th>Involvement</th><th>Label</th></tr></thead><tbody>
        ${T.structures.map(s => `<tr><td>${T.fundMark(s.fund, true)} <b>${s.fund}</b></td><td>${T.esc(s.form)}</td><td class="mono small">${T.esc(s.cheque)}</td><td>${T.esc(s.equity)}</td><td>${T.esc(s.stage)}</td><td>${T.esc(s.control)}</td><td><span class="ev ev-${s.label}">${T.labels[s.label].text}</span></td></tr>`).join("")}</tbody></table></div>`;
    }
  };

  T.views.research = function (main) {
    const pubs = T.config.publications || [];
    main.innerHTML = `<section class="dir-head band-forest"><div class="wrap">
      <p class="eyebrow mono">Reports · ${T.research.length} studies</p><h1>Reports</h1>
      <p class="lede">Analysis across the whole portfolio. Each report asks one question, shows the data, and keeps findings separate from interpretation.</p></div></section>
      <section class="band band-ivory"><div class="wrap">
        <ol class="report-list">${T.research.map((r, i) => `<li data-reveal style="--c:${r.accent}"><a href="#/research/${r.id}">
          <span class="rl-no mono">${r.no}</span><span class="rl-kind mono small">${T.esc(r.kind)}</span>
          <span class="rl-title">${T.esc(r.title)}</span><span class="rl-q">${T.esc(r.question)}</span><span class="rl-go">Read →</span></a></li>`).join("")}</ol>
      </div></section>
      ${pubs.length ? `<section class="band band-ivory"><div class="wrap"><div class="sec-head"><span class="mono sec-no">Elsewhere</span><h2>Published writing</h2></div>
        <ul class="pubs">${pubs.map(p => `<li><a href="${T.esc(p.url)}" target="_blank" rel="noopener"><span class="mono small">${T.esc(p.platform)} · ${T.fmtDate(p.date)}</span><b>${T.esc(p.title)}</b></a></li>`).join("")}</ul></div></section>` : ""}`;
    T.reveal(main);
  };

  T.views.report = function (main, id) {
    if (id === "ather-numbers") return T.go("/company/ather-energy"); /* retired report: its figures live on the company page */
    const r = T.research.find(x => x.id === id);
    if (!r) return T.views.notFound(main);
    const i = T.research.indexOf(r), next = T.research[(i + 1) % T.research.length];
    main.innerHTML = `<article class="report" style="--acc:${r.accent}">
      <header class="dz-head band-forest"><div class="wrap">
        <p class="eyebrow mono"><a href="#/research">Reports</a> / ${r.no} · ${T.esc(r.kind)}</p>
        <h1>${T.esc(r.title)}</h1><p class="dz-dek">${T.esc(r.summary)}</p></div></header>
      <div class="wrap rp">
        <section class="rp-q" data-reveal><p class="mono small">THE RESEARCH QUESTION</p><p class="rp-question">${T.esc(r.question)}</p></section>
        <section data-reveal><h2 class="rp-h"><span class="mono">A</span>The dataset</h2><div class="rp-data">${datasets[r.dataset]()}</div></section>
        <section data-reveal><h2 class="rp-h"><span class="mono">B</span>Findings</h2><ol class="findings">${r.findings.map(f => `<li><span class="ev ev-${f.label}">${T.labels[f.label].text}</span><p>${T.esc(f.text)}</p></li>`).join("")}</ol></section>
        <div class="rp-cols">
          <section data-reveal><h2 class="rp-h"><span class="mono">C</span>Methodology</h2><p>${T.esc(r.method)}</p></section>
          <section data-reveal><h2 class="rp-h"><span class="mono">D</span>Limitations</h2><p>${T.esc(r.limits)}</p></section>
        </div>
        <section class="rp-view" data-reveal><h2 class="rp-h"><span class="mono">E</span>The researcher's interpretation <span class="ev ev-analysis">Analysis</span></h2><p class="ed-verdict">${T.esc(r.view)}</p>
          ${r.link ? `<p><a class="btn btn-ink" href="${r.link.href}">${T.esc(r.link.text)} →</a></p>` : ""}</section>
        <section data-reveal><h2 class="rp-h"><span class="mono">F</span>Sources</h2><ol class="srcs">${r.sources.map(([t, u]) => T.srcItem({ title: t, url: u })).join("")}</ol></section>
        <a class="next-report" href="#/research/${next.id}"><span class="mono small">Next report · ${next.no}</span><b>${T.esc(next.title)} →</b></a>
      </div></article>`;
    T.reveal(main);
  };
})();
