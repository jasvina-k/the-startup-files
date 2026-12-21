/* Experience B: the filterable company directory. */
(function () {
  const T = window.TSF;
  T.views = T.views || {};

  const ALL = () => T.companies;
  const state = { q: "", funds: new Set(), sector: "", sub: "", stage: "", founded: "", latest: "", fin: "", status: "", sort: "depth", view: "cards" };
  try { const v = localStorage.getItem("tsf.dirview"); if (v) state.view = v; } catch (e) {}

  const stageOf = c => c.stage || "Not disclosed";
  const latestBucket = c => !c.latest || !c.latest.date ? "Not disclosed" : c.latest.date.slice(0, 4);

  function filtered() {
    const q = state.q.trim().toLowerCase();
    let L = ALL().filter(c =>
      (!state.funds.size || c.funds.some(f => state.funds.has(f))) &&
      (!state.sector || c.sector === state.sector) &&
      (!state.sub || Object.values(c.categories).includes(state.sub)) &&
      (!state.stage || stageOf(c) === state.stage) &&
      (!state.founded || (state.founded === "known" ? c.founded : !c.founded)) &&
      (!state.latest || latestBucket(c) === state.latest) &&
      (!state.fin || (state.fin === "yes" ? c.hasFinancials : !c.hasFinancials)) &&
      (!state.status || c.status === state.status || (state.status === "multi" && c.multi)) &&
      (!q || (c.name + " " + c.desc + " " + c.sector + " " + Object.values(c.categories).join(" ")).toLowerCase().includes(q)));
    const by = {
      name: (a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }),
      sector: (a, b) => a.sector.localeCompare(b.sector) || a.name.localeCompare(b.name),
      fund: (a, b) => a.funds[0].localeCompare(b.funds[0]) || a.name.localeCompare(b.name),
      latest: (a, b) => ((b.latest && b.latest.date) || "").localeCompare((a.latest && a.latest.date) || "") || a.name.localeCompare(b.name),
      depth: (a, b) => rankStatus(a) - rankStatus(b) || a.name.localeCompare(b.name)
    };
    return L.sort(by[state.sort]);
  }
  const rankStatus = c => ({ researched: 0, briefed: 0.5 }[c.status] ?? (c.multi ? 1 : c.status === "reported" ? 2 : 3));

  const opts = (vals, cur, all) => `<option value="">${all}</option>` + vals.map(v => `<option value="${T.esc(v)}" ${v === cur ? "selected" : ""}>${T.esc(v)}</option>`).join("");

  function card(c, i) {
    const n = String(ALL().indexOf(c) + 1).padStart(3, "0");
    if (c.status === "researched" && c.dossier) {
      const F = c.dossier.financials.years, y = F[F.length - 1];
      return `<a class="ccard ccard-feature" href="#/company/${c.id}" style="--i:${i}">
        <span class="cc-file mono">FILE ${n} · RESEARCHED DOSSIER</span>
        <span class="cc-name">${T.esc(c.name)}</span><span class="cc-desc">${T.esc(c.dossier.tagline)}</span>
        <span class="cc-stats"><span><b class="mono">${T.fmtCr(y.revenue)}</b><i>${y.fy} revenue</i></span><span><b class="mono">${c.founded}</b><i>Founded</i></span><span><b class="mono">${T.esc(c.stage)}</b><i>Stage</i></span></span>
        <span class="cc-foot">${T.fundMarks(c.funds)}<span class="mono small">${T.esc(c.sector)}</span><span class="cc-go">Open dossier →</span></span></a>`;
    }
    return `<a class="ccard ${c.multi ? "ccard-multi" : ""} sec-${T.slug(c.sector)}" href="#/company/${c.id}" style="--i:${i};--s:${T.sectorColors[c.sector]}">
      <span class="cc-file mono">No. ${n}${c.multi ? " · SHARED BET" : ""}${c.acquired ? " · ACQUIRED" : ""}</span>
      <span class="cc-name">${T.esc(c.name)}</span><span class="cc-desc">${T.esc(c.desc)}</span>
      <span class="cc-meta mono small">${T.esc(c.sector)}${c.latest ? ` · ${T.esc(c.latest.label)}` : ""}</span>
      <span class="cc-foot">${T.fundMarks(c.funds)}${c.status === "listed" ? "" : `<span class="cc-status st-${c.status}">${T.statusText[c.status]}</span>`}</span></a>`;
  }

  function row(c) {
    return `<tr><td><a href="#/company/${c.id}"><b>${T.esc(c.name)}</b></a>${c.acquired ? ' <span class="ev ev-nd">Acquired</span>' : ""}</td>
      <td>${T.fundMarks(c.funds)}</td><td>${T.esc(c.sector)}</td><td class="muted">${T.esc(Object.values(c.categories)[0])}</td>
      <td>${T.esc(stageOf(c))}</td><td class="mono">${c.founded || "n/d"}</td><td class="mono small">${c.latest ? T.fmtDate(c.latest.date) : "n/d"}</td>
      <td>${c.hasFinancials ? "Yes" : "No"}</td><td class="small">${T.statusText[c.status]}</td></tr>`;
  }

  T.views.directory = function (main, query) {
    if (query && query.fund && T.funds[query.fund]) { state.funds = new Set([query.fund]); }
    const C = ALL();
    const stages = [...new Set(C.map(stageOf))].sort();
    const years = [...new Set(C.map(latestBucket))].sort().reverse();

    main.innerHTML = `<section class="dir-head band-forest"><div class="wrap">
      <p class="eyebrow mono">Companies · ${C.length} startups</p>
      <h1>Companies</h1>
      <p class="lede">Every startup backed by the funds we track. Search, filter, and open any company for its research file.</p>
      <div class="fund-chips">${Object.keys(T.funds).map(f => `<button type="button" class="fchip" data-f="${f}" aria-pressed="false" style="--c:${T.funds[f].color}">${T.fundMark(f, true)} ${f} <span class="mono">${C.filter(c => c.funds.includes(f)).length}</span></button>`).join("")}</div>
    </div></section>
    <div class="filters" id="filters"><div class="wrap filters-in">
      <input type="search" id="f-q" placeholder="Search companies, sectors, descriptions" aria-label="Search companies" value="${T.esc(state.q)}">
      <select id="f-sector" aria-label="Sector"></select>
      <select id="f-sub" aria-label="Subsector (fund category)"></select>
      <select id="f-stage" aria-label="Funding stage">${opts(stages, state.stage, "Any stage")}</select>
      <select id="f-latest" aria-label="Latest disclosed funding">${opts(years, state.latest, "Latest funding: any")}</select>
      <select id="f-founded" aria-label="Founding year"><option value="">Founded: any</option><option value="known">Founding year known</option><option value="unknown">Founding year not yet researched</option></select>
      <select id="f-fin" aria-label="Financial data"><option value="">Financials: any</option><option value="yes">Financials available</option><option value="no">No financials yet</option></select>
      <select id="f-status" aria-label="Research status"><option value="">Status: any</option><option value="researched">Researched dossier</option><option value="briefed">Research file</option><option value="listed">Membership verified</option><option value="reported">Membership reported</option><option value="multi">Shared bet (2 vehicles)</option></select>
      <select id="f-sort" aria-label="Sort by"><option value="depth">Sort: research depth</option><option value="name">Sort: A to Z</option><option value="sector">Sort: sector</option><option value="fund">Sort: vehicle</option><option value="latest">Sort: latest funding</option></select>
      <div class="filters-end"><span class="count mono" id="f-count"></span>
        <div class="viewtog" role="group" aria-label="Layout"><button type="button" data-v="cards">Cards</button><button type="button" data-v="index">Index</button></div>
        <button type="button" class="btn btn-ghost btn-sm" id="f-clear">Clear filters</button></div>
    </div></div>
    <section class="band band-ivory dir-body"><div class="wrap"><div id="dir-out"></div>
      <div class="empty" id="dir-empty" hidden><p class="empty-t">No company matches all of those filters.</p><p>Clear a filter to widen the search.</p><button type="button" class="btn btn-ink" id="f-clear2">Clear all filters</button></div>
    </div></section>`;

    const $ = s => main.querySelector(s);
    const subs = () => [...new Set(ALL().filter(c => !state.sector || c.sector === state.sector).flatMap(c => Object.values(c.categories)))].sort();
    const fillSelects = () => {
      $("#f-sector").innerHTML = opts(T.sectors, state.sector, "All sectors");
      if (state.sub && !subs().includes(state.sub)) state.sub = "";
      $("#f-sub").innerHTML = opts(subs(), state.sub, "All fund categories");
      $("#f-founded").value = state.founded; $("#f-fin").value = state.fin; $("#f-status").value = state.status; $("#f-sort").value = state.sort;
      $("#f-stage").value = state.stage; $("#f-latest").value = state.latest;
    };

    const render = () => {
      const L = filtered();
      $("#f-count").textContent = `${L.length} of ${C.length}`;
      main.querySelectorAll(".fchip").forEach(b => { const on = state.funds.has(b.dataset.f); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      main.querySelectorAll(".viewtog button").forEach(b => b.classList.toggle("on", b.dataset.v === state.view));
      $("#dir-empty").hidden = L.length > 0;
      if (!L.length) { $("#dir-out").innerHTML = ""; return; }
      if (state.view === "index") {
        $("#dir-out").innerHTML = `<div class="tablebox"><table class="idx"><thead><tr><th>Company</th><th>Vehicle</th><th>Sector</th><th>Fund category</th><th>Stage</th><th>Founded</th><th>Latest funding</th><th>Financials</th><th>Status</th></tr></thead><tbody>${L.map(row).join("")}</tbody></table></div>`;
      } else {
        $("#dir-out").innerHTML = `<div class="cards">${L.map(card).join("")}</div>`;
      }
    };

    fillSelects(); render();
    $("#f-q").addEventListener("input", e => { state.q = e.target.value; render(); });
    $("#f-sector").addEventListener("change", e => { state.sector = e.target.value; fillSelects(); render(); });
    $("#f-sub").addEventListener("change", e => { state.sub = e.target.value; render(); });
    [["#f-stage", "stage"], ["#f-latest", "latest"], ["#f-founded", "founded"], ["#f-fin", "fin"], ["#f-status", "status"], ["#f-sort", "sort"]]
      .forEach(([s, k]) => $(s).addEventListener("change", e => { state[k] = e.target.value; render(); }));
    main.querySelectorAll(".fchip").forEach(b => b.addEventListener("click", () => { const f = b.dataset.f; state.funds.has(f) ? state.funds.delete(f) : state.funds.add(f); render(); }));
    main.querySelectorAll(".viewtog button").forEach(b => b.addEventListener("click", () => { state.view = b.dataset.v; try { localStorage.setItem("tsf.dirview", state.view); } catch (e) {} render(); }));
    const clear = () => { Object.assign(state, { q: "", funds: new Set(), sector: "", sub: "", stage: "", founded: "", latest: "", fin: "", status: "", sort: "depth" }); $("#f-q").value = ""; fillSelects(); render(); };
    $("#f-clear").addEventListener("click", clear); $("#f-clear2").addEventListener("click", clear);
  };
})();
