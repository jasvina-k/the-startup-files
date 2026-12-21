/* Reusable presentation components: charts, timeline, network canvas, fund marks, badges. */
(function () {
  const T = window.TSF;

  T.fundMark = (fund, small) => `<span class="fmark ${small ? "fmark-sm" : ""}" style="--c:${T.funds[fund].color}" title="${fund}">${T.funds[fund].code}</span>`;
  T.fundMarks = funds => funds.map(f => T.fundMark(f, true)).join("");

  T.badgeHTML = (b, on) => `<div class="badge ${on ? "on" : ""}" title="${T.esc(b.desc)}">
      <span class="badge-glyph">${b.glyph}</span>
      <span class="badge-name">${T.esc(b.name)}</span>
      <span class="badge-desc">${on ? T.esc(b.desc) : "Locked"}</span></div>`;

  /* ---------- Financial bar chart: revenue above the axis, loss below ---------- */
  T.finChart = function (years, selected) {
    /* Revenue above the axis; loss below it; a profit year gets a green bar beside revenue. Scales adapt to the company's size. */
    const W = 640, H = 320, padL = 64, padR = 16, top = 22, bottom = 40;
    const nice = v => { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))), f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };
    const maxR = Math.max(1, ...years.map(y => Math.max(y.revenue || 0, y.profit || 0)));
    const maxL = Math.max(0, ...years.map(y => y.loss || 0));
    const stepR = nice(maxR / 4), scaleMax = Math.ceil(maxR / stepR) * stepR;
    const stepL = maxL ? nice(Math.max(maxL, scaleMax * 0.2) / 2) : stepR, lossMax = maxL ? Math.ceil(Math.max(maxL, scaleMax * 0.2) / stepL) * stepL : scaleMax * 0.12;
    const plotH = H - top - bottom, zeroY = top + plotH * (scaleMax / (scaleMax + lossMax));
    const y = v => zeroY - (v / scaleMax) * (zeroY - top), yl = v => zeroY + (v / lossMax) * (H - bottom - zeroY);
    const fmt = v => Math.round(v).toLocaleString("en-IN");
    const band = (W - padL - padR) / years.length, bw = Math.min(48, band * 0.38), anyProfit = years.some(d => d.profit != null);
    let g = "";
    for (let v = 0; v <= scaleMax + 1e-9; v += stepR) g += `<line x1="${padL}" x2="${W - padR}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${padL - 8}" y="${y(v) + 4}" class="axis" text-anchor="end">${fmt(v)}</text>`;
    if (maxL) for (let v = stepL; v <= lossMax + 1e-9; v += stepL) g += `<line x1="${padL}" x2="${W - padR}" y1="${yl(v)}" y2="${yl(v)}" class="grid"/><text x="${padL - 8}" y="${yl(v) + 4}" class="axis" text-anchor="end">−${fmt(v)}</text>`;
    years.forEach((d, i) => {
      const cx = padL + band * i + band / 2, on = d.fy === selected, rx = anyProfit ? cx - bw / 2 - 4 : cx - bw / 2;
      const res = d.loss != null ? `loss ${T.fmtCr(d.loss)}` : d.profit != null ? `profit ${T.fmtCr(d.profit)}` : "result not disclosed";
      g += `<g class="bar-g ${on ? "on" : ""}" data-fy="${d.fy}" tabindex="0" role="button" aria-label="${d.fy}: revenue ${T.fmtCr(d.revenue)}, ${res}">
        <rect x="${padL + band * i}" y="${top}" width="${band}" height="${H - top - bottom}" class="hit"/>
        <rect x="${rx}" y="${y(d.revenue)}" width="${bw}" height="${Math.max(1, zeroY - y(d.revenue))}" class="bar-rev"/>
        ${d.profit != null ? `<rect x="${rx + bw + 4}" y="${y(d.profit)}" width="${bw * 0.6}" height="${Math.max(1, zeroY - y(d.profit))}" class="bar-profit"/>` : ""}
        ${d.loss != null ? `<rect x="${rx}" y="${zeroY}" width="${bw}" height="${Math.max(1, yl(d.loss) - zeroY)}" class="bar-loss"/>` : d.profit == null ? `<text x="${cx}" y="${zeroY + 16}" class="axis" text-anchor="middle">n/d</text>` : ""}
        <text x="${rx + bw / 2}" y="${y(d.revenue) - 7}" class="val" text-anchor="middle">${fmt(d.revenue)}</text>
        <text x="${cx}" y="${H - 14}" class="xlab" text-anchor="middle">${d.fy}</text></g>`;
    });
    g += `<line x1="${padL}" x2="${W - padR}" y1="${zeroY}" y2="${zeroY}" class="zero"/>`;
    return `<svg class="finchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Revenue and profit or loss by financial year, rupees crore">${g}</svg>
      <div class="chart-key"><span class="k k-rev">Revenue from operations</span>${maxL ? '<span class="k k-loss">Loss for the year</span>' : ""}${anyProfit ? '<span class="k k-profit">Profit for the year</span>' : ""}<span class="mono small">₹ crore</span></div>`;
  };

  /* ---------- Horizontal stacked bars: sector mix per fund ---------- */
  T.stackChart = function (rows, sectors, colors) {
    return `<div class="stack">${rows.map(r => {
      const total = Object.values(r.counts).reduce((a, b) => a + b, 0);
      return `<div class="stack-row"><div class="stack-lab">${T.fundMark(r.fund, true)} <b>${r.fund}</b> <span class="mono small">${total}</span></div>
        <div class="stack-bar">${sectors.filter(s => r.counts[s]).map(s => `<span style="flex:${r.counts[s]};background:${colors[s]}" title="${s}: ${r.counts[s]}"><i style="color:${T.inkOn(colors[s])}">${r.counts[s] / total > 0.09 ? r.counts[s] : ""}</i></span>`).join("")}</div></div>`;
    }).join("")}</div>
    <div class="legend">${sectors.map(s => `<span><i style="background:${colors[s]}"></i>${s}</span>`).join("")}</div>`;
  };

  /* One row of a sources list: title and publisher on the left, date (and kind) on the right. */
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  T.srcDate = d => { const m = String(d || "").match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/); if (!m) return String(d || ""); return [m[3] ? +m[3] : "", m[2] ? MON[+m[2] - 1] : "", m[1]].filter(Boolean).join(" "); };
  T.srcItem = o => {
    let host = ""; try { host = new URL(o.url).hostname.replace(/^www\./, ""); } catch (e) {}
    const sub = [o.publisher, host && (!o.publisher || !o.publisher.toLowerCase().includes(host.split(".")[0])) ? host : ""].filter(Boolean).join(" · ");
    return `<li><div class="src-main"><a class="src-title" href="${T.esc(o.url)}" target="_blank" rel="noopener"${o.key ? ` data-src="${T.esc(o.key)}"` : ""}>${T.esc(o.title)}</a>${sub ? `<span class="src-pub">${T.esc(sub)}</span>` : ""}</div>
      <div class="src-meta">${o.kind ? `<span class="src-kind">${T.esc(o.kind)}</span>` : ""}${o.date ? `<span class="src-date">${T.esc(o.prefix || "")}${T.esc(T.srcDate(o.date))}</span>` : ""}</div></li>`;
  };

  /* Readable label colour on a filled segment: dark ink on light fills, white on dark ones. */
  T.inkOn = hex => { const n = parseInt(String(hex).replace("#", ""), 16); if (isNaN(n)) return "#FFFFFF"; const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); const L = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; const dark = (L + 0.05) / (0.0075 + 0.05), white = 1.05 / (L + 0.05); return dark >= white ? "#0D1722" : "#FFFFFF"; };
  /* Newsletter sign-up. On the hosted site it posts to Netlify Forms; elsewhere it links to the live site. */
  T.newsletterHTML = (id, compact) => T.pathMode ? `<form class="nl ${compact ? "nl-compact" : ""}" data-nl novalidate>
      <div class="nl-txt"><p class="nl-h">Get the next report by email</p><p class="nl-d">One number worth understanding, the funding rounds we tracked and one company explained. Every figure is sourced, and you can unsubscribe at any time.</p>${(T.issueIndex || []).some(x => x.status === "published") ? `<p class="nl-d"><a href="#/newsletter">Read past issues →</a></p>` : ""}</div>
      <div class="nl-row"><label class="nl-lab" for="${id}">Email address</label>
        <input id="${id}" name="email" type="email" autocomplete="email" required placeholder="you@example.com">
        <input name="bot-field" tabindex="-1" autocomplete="off" aria-hidden="true" class="nl-hp">
        <button type="submit" class="btn btn-ink">Subscribe</button></div>
      <p class="nl-msg" role="status" aria-live="polite"></p></form>`
    : `<div class="nl ${compact ? "nl-compact" : ""}"><div class="nl-txt"><p class="nl-h">Get the next report by email</p><p class="nl-d">Sign up on the live site, <a href="https://startupfiles.in/" target="_blank" rel="noopener">startupfiles.in</a>.</p></div></div>`;
  T.bindNewsletter = root => root.querySelectorAll("form[data-nl]").forEach(f => {
    if (f.dataset.bound) return; f.dataset.bound = "1";
    f.addEventListener("submit", async e => {
      e.preventDefault();
      const inp = f.querySelector('input[type="email"]'), msg = f.querySelector(".nl-msg"), btn = f.querySelector("button");
      const email = inp.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = "Enter a full email address, like name@example.com."; msg.className = "nl-msg err"; inp.focus(); return; }
      btn.disabled = true; btn.textContent = "Subscribing…"; msg.textContent = ""; msg.className = "nl-msg";
      try {
        const hp = f.querySelector(".nl-hp").value;
        /* 1. Beehiiv, through our Netlify function. 2. If that is not set up yet, keep the email in Netlify Forms. */
        let via = "form";
        const a = await fetch("/.netlify/functions/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, hp, page: location.pathname }) }).catch(() => null);
        if (a && a.ok) via = "beehiiv";
        else if (a && a.status === 400) { msg.textContent = "That email address doesn't look right. Check it and try again."; msg.className = "nl-msg err"; btn.disabled = false; btn.textContent = "Subscribe"; inp.focus(); return; }
        else {
          const body = new URLSearchParams({ "form-name": "newsletter", email, "bot-field": hp, page: location.pathname });
          const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
          if (!r.ok) throw new Error(r.status);
        }
        f.querySelector(".nl-row").hidden = true; msg.className = "nl-msg ok";
        msg.textContent = via === "beehiiv" ? "You're subscribed. A welcome email is on its way to " + email + "." : "You're subscribed. The next report will reach " + email + ".";
      } catch (err) { msg.textContent = "That didn't go through. Check your connection and try again."; msg.className = "nl-msg err"; btn.disabled = false; btn.textContent = "Subscribe"; }
    });
  });

  T.sectorColors = {
    "Climate": "#2FA37F", "Fintech": "#2563A6", "Health & wellness": "#E07A5F", "Consumer": "#D9A13B",
    "AI & deep tech": "#7C6FD6", "Software & services": "#8193A6", "Media": "#3BA9C9", "Mobility": "#69B7E8",
    "Education": "#A58BD0", "Real estate": "#B98B6E"
  };

  /* ---------- Funding timeline ---------- */
  T.timelineHTML = function (dossier, events) {
    return `<ol class="tl">${events.map((e, i) => `
      <li class="tl-item" data-reveal style="--i:${i}">
        <button class="tl-head" aria-expanded="false" type="button">
          <span class="tl-date mono">${T.fmtDate(e.date)}</span>
          <span class="tl-dot"></span>
          <span class="tl-title">${T.esc(e.round || e.title)}${e.amount ? ` <span class="tl-amt mono">${T.esc(e.amount)}</span>` : e.round ? ` <span class="tl-amt mono muted">Amount not disclosed</span>` : ""}</span>
        </button>
        <div class="tl-body">
          ${e.investors ? `<p><span class="mono small muted">INVESTORS</span> ${e.investors.map(T.esc).join(", ")}</p>` : ""}
          ${e.detail ? `<p>${T.esc(e.detail)}</p>` : ""}
          ${e.note ? `<p class="small muted">${T.esc(e.note)}</p>` : ""}
          <p>${T.tag(e.label, e.src, dossier)}</p>
        </div>
      </li>`).join("")}</ol>`;
  };
  T.bindTimeline = function (root) {
    root.querySelectorAll(".tl-head").forEach(b => b.addEventListener("click", () => {
      const li = b.parentElement, open = li.classList.toggle("open");
      b.setAttribute("aria-expanded", open);
    }));
  };

  /* ---------- Opening network canvas ---------- */
  T.network = function (canvas) {
    const ctx = canvas.getContext("2d");
    const labels = [
      ["COMPANY", "#f6f0e1"], ["FOUNDER", "#e0b65a"], ["SEED", "#e0b65a"], ["SERIES B", "#e0b65a"], ["INVESTOR", "#7f9bff"],
      ["SECTOR", "#e8785c"], ["FY26", "#f6f0e1"], ["IPO", "#e0b65a"], ["GRANT", "#d68fb8"], ["CLIMATE", "#7fd1a8"],
      ["FINTECH", "#7f9bff"], ["REVENUE", "#f6f0e1"], ["SOURCE", "#d68fb8"], ["RISK", "#e8785c"], ["NKSQUARED", "#e0b65a"],
      ["RAINMATTER", "#7f9bff"], ["GRUHAS", "#e8785c"], ["WTFUND", "#d68fb8"]
    ];
    let W, H, nodes, raf, dpr = Math.min(2, window.devicePixelRatio || 1);
    function size() {
      const r = canvas.getBoundingClientRect(); W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = W < 600 ? 11 : labels.length;
      nodes = labels.slice(0, n).map((l, i) => ({
        x: W * (0.08 + 0.84 * ((i * 0.618) % 1)), y: H * (0.12 + 0.76 * ((i * 0.381 + 0.17) % 1)),
        vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18, label: l[0], color: l[1], r: i === 0 ? 5 : 3
      }));
    }
    function frame(t) {
      ctx.clearRect(0, 0, W, H);
      const link = Math.min(260, W * 0.28);
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < link) { ctx.strokeStyle = `rgba(246,240,225,${0.16 * (1 - d / link)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      ctx.font = "500 10px 'IBM Plex Mono', monospace";
      for (const n of nodes) {
        ctx.fillStyle = n.color; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.283); ctx.fill();
        ctx.globalAlpha = 0.75; ctx.fillText(n.label, n.x + 8, n.y + 3); ctx.globalAlpha = 1;
        if (raf !== null) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < 20 || n.x > W - 90) n.vx *= -1;
          if (n.y < 20 || n.y > H - 20) n.vy *= -1;
        }
      }
      const pulse = (Math.sin((t || 0) / 900) + 1) / 2, c = nodes[0];
      ctx.strokeStyle = `rgba(224,182,90,${0.35 + 0.4 * pulse})`; ctx.beginPath(); ctx.arc(c.x, c.y, 10 + 6 * pulse, 0, 6.283); ctx.stroke();
      if (raf !== null) raf = requestAnimationFrame(frame);
    }
    size();
    if (T.reduced()) { raf = null; frame(0); } else { raf = requestAnimationFrame(frame); }
    const onR = () => { size(); if (raf === null) frame(0); };
    window.addEventListener("resize", onR);
    return () => { if (raf) cancelAnimationFrame(raf); raf = null; window.removeEventListener("resize", onR); };
  };
})();
