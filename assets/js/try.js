/* "Try the model" on a case page: move an input, watch the answer and its curve move. */
(function () {
  "use strict";
  const C = window.Charts, box = document.querySelector("[data-try]"), src = document.getElementById("try-data"); if (!C || !box || !src) return;
  const kind = box.dataset.try, P = JSON.parse(src.textContent), run = window.Models[kind], { el, F, lin, path, still } = C, $ = (id) => document.getElementById(id);
  const usd = F.usd0, bn = (v) => F.usd1bn(v / 1000);
  const S = {
    ea: {
      start: { case: "base", price: 210, multiple: 17 }, across: "multiple", f: F.pct1, axis: (v) => v + "x", y: [-0.12, 0.34], yt: [-0.1, 0, 0.1, 0.2, 0.3], yf: (v) => F.pct0(v * 100), show: (v) => F.pct1(v * 100), ref: [0.2, "20% target"], xt: [12, 14, 16, 18, 20, 22], xn: "Multiple of EBITDA at the sale",
      own: (q) => P.cases[q.case].multiple, key: "multiple", text: { price: usd, multiple: (v) => v.toFixed(1) + "x" },
      tell: (r) => [`${F.x2(r.times)} the money: ${bn(r.paid)} in, ${bn(r.out)} out in March 2031.`, r.most > 0 ? `For 20% a year, the most to pay is ${usd(r.most)} a share.` : "Nothing left for the owners."],
    },
    apple: {
      start: { case: "base", wacc: 0.098, growth: 0.035 }, across: "wacc", y: [80, 420], yt: [100, 200, 300, 400], yf: usd, show: F.usd2, ref: [P.price, "Share price " + F.usd2(P.price || 0)], xt: [0.07, 0.08, 0.09, 0.1, 0.11, 0.12], axis: (v) => F.pct0(v * 100), xn: "Discount rate (WACC)",
      own: (q) => P.cases[q.case].g, key: "growth", text: { wacc: (v) => F.pct1(v * 100), growth: (v) => F.pct1(v * 100) },
      tell: (r) => { const g = r.value / P.price - 1; return [`${F.pct0(Math.abs(g) * 100)} ${g < 0 ? "below" : "above"} the share price of ${F.usd2(P.price)}.`, `Cash flows after fiscal 2036 are ${F.pct0(r.after * 100)} of the value.`]; },
    },
    verizon: {
      start: { fall: 0, extra: 0 }, across: "fall", y: [2.5, 4.2], yt: [2.5, 3, 3.5, 4], yf: F.x1, show: F.x2, ref: [3, "Downgrade above 3.0x"], xt: [0, 0.05, 0.1, 0.15, 0.2], axis: (v) => F.pct0(v * 100), xn: "Fall in EBITDA", text: { fall: (v) => F.pct1(v * 100), extra: (v) => (v ? bn(v) : "$0") },
      tell: (r, q) => [r.value > 3 ? `${F.x2(r.value - 3)} over Moody's limit of 3.0x.` : `${F.x2(3 - r.value)} under Moody's limit of 3.0x.`, r.room > 0 ? `${q.extra ? "With these buybacks, " : ""}EBITDA can fall ${F.pct1(r.room * 100)} before the limit, counting the cash lost on the way.` : "These buybacks alone reach the limit."],
    },
  }[kind];
  const names = Object.keys(S.start), out = box.querySelector("[data-try-value]"), told = Array.from(box.querySelectorAll("[data-try-line]")), host = box.querySelector("[data-try-plot]"), radios = Array.from(box.querySelectorAll("input[type=radio]")), sl = {};
  names.forEach((n) => { const i = $("try-" + n); if (i) sl[n] = i; });
  const read = () => { const q = {}; names.forEach((n) => { q[n] = sl[n] ? +sl[n].value : radios.find((r) => r.checked).value; }); return q; };
  const X0 = +sl[S.across].min, X1 = +sl[S.across].max, N = 56, grid = Array.from({ length: N + 1 }, (_, i) => X0 + ((X1 - X0) * i) / N);
  const curve = (q) => grid.map((v) => run(P, Object.assign({}, q, { [S.across]: v })).value);
  let geo = null, shown = null, want = null, raf = 0;

  function frame() {
    const w = Math.round(host.clientWidth), h = Math.round(host.clientHeight); if (!w || !h) return;
    host.textContent = ""; const svg = el("svg", { class: "plot try run flat", width: w, height: h, "aria-hidden": "true" }, host), left = 44, x = lin(X0, X1, left + 4, w - 18), y = lin(S.y[0], S.y[1], h - 42, 14);
    el("clipPath", { id: "try-clip" }, svg).appendChild(el("rect", { x: left, y: 4, width: w - left - 6, height: h - 44 }));
    S.yt.forEach((t) => { el("line", { class: "grid", x1: left, x2: w - 14, y1: y(t), y2: y(t) }, svg); el("text", { class: "cat", x: left - 8, y: y(t) + 4, "text-anchor": "end" }, svg, S.yf(t)); });
    S.xt.forEach((t) => el("text", { class: "cat", x: x(t), y: h - 24, "text-anchor": "middle" }, svg, S.axis(t))); el("text", { class: "cat name", x: (left + w) / 2, y: h - 5, "text-anchor": "middle" }, svg, S.xn);
    const r = el("g", { class: "ref" }, svg); el("line", { x1: left, x2: w - 14, y1: y(S.ref[0]), y2: y(S.ref[0]) }, r); el("text", { x: kind === "verizon" ? w - 16 : left + 6, y: y(S.ref[0]) - 7, "text-anchor": kind === "verizon" ? "end" : "start" }, r, S.ref[1]);
    const body = el("g", { "clip-path": "url(#try-clip)" }, svg); el("path", { class: "line ghost", d: path(curve(S.start).map((v, i) => [x(grid[i]), y(v)])) }, body);
    geo = { svg, x, y, w, line: el("path", { class: "line c1" }, body), drop: el("line", { class: "drop", y2: h - 42 }, svg), dot: el("circle", { class: "dot end c1 grab", r: 9 }, svg), lab: el("text", { class: "val big", "text-anchor": "middle" }, svg) };
    const drag = (e) => { const b = svg.getBoundingClientRect(), i = sl[S.across], st = +i.step, v = X0 + ((e.clientX - b.left - (left + 4)) / (w - 18 - left - 4)) * (X1 - X0); i.value = Math.round(v / st) * st; i.dispatchEvent(new Event("input", { bubbles: true })); };
    svg.addEventListener("pointerdown", (e) => { svg.setPointerCapture(e.pointerId); svg.classList.add("dragging"); drag(e); }); svg.addEventListener("pointermove", (e) => { if (svg.classList.contains("dragging")) drag(e); });
    ["pointerup", "pointercancel"].forEach((n) => svg.addEventListener(n, () => svg.classList.remove("dragging")));
    if (shown) paint();
  }
  function paint() {
    const g = geo; if (!g) return; const cy = Math.max(g.y(S.y[1]), Math.min(g.y(S.y[0]), g.y(shown.v)));
    g.line.setAttribute("d", path(shown.c.map((v, i) => [g.x(grid[i]), g.y(v)])));
    g.dot.setAttribute("cx", g.x(shown.x)); g.dot.setAttribute("cy", cy); g.drop.setAttribute("x1", g.x(shown.x)); g.drop.setAttribute("x2", g.x(shown.x)); g.drop.setAttribute("y1", cy + 10);
    const half = 34; g.lab.setAttribute("x", Math.max(half + 44, Math.min(g.w - half - 8, g.x(shown.x)))); g.lab.setAttribute("y", cy < 46 ? cy + 32 : cy - 18); g.lab.textContent = S.show(shown.v); out.textContent = S.show(shown.v);
  }
  function step() {
    raf = 0; let far = 0; const k = still.matches ? 1 : 0.28, ease = (a, b, u) => { const d = b - a; far = Math.max(far, Math.abs(d) / u); return Math.abs(d) / u < 0.0015 ? b : a + d * k; }, uy = S.y[1] - S.y[0];
    shown = { v: ease(shown.v, want.v, uy), x: ease(shown.x, want.x, X1 - X0), c: shown.c.map((v, i) => ease(v, want.c[i], uy)) }; paint(); if (far >= 0.0015 && k < 1) raf = requestAnimationFrame(step);
  }
  function update() {
    const q = read(), r = run(P, q); want = { v: r.value, x: q[S.across], c: curve(q) }; if (!shown) { shown = want; paint(); } else if (!raf) raf = requestAnimationFrame(step);
    names.forEach((n) => { if (!sl[n]) return; const i = sl[n], t = S.text[n](q[n]); $("try-" + n + "-out").textContent = t; i.setAttribute("aria-valuetext", t); i.style.setProperty("--p", ((q[n] - i.min) / (i.max - i.min)) * 100 + "%"); });
    S.tell(r, q).forEach((t, i) => { told[i].textContent = t; });
    const same = names.every((n) => (typeof q[n] === "number" ? Math.abs(q[n] - S.start[n]) < 1e-9 : q[n] === S.start[n])); reset.hidden = same; box.classList.toggle("moved", !same);
  }
  const reset = box.querySelector("[data-try-reset]"), set = (q) => { names.forEach((n) => { if (sl[n]) sl[n].value = q[n]; else radios.forEach((r) => { r.checked = r.value === q[n]; }); }); update(); };
  Object.values(sl).forEach((i) => i.addEventListener("input", update)); radios.forEach((r) => r.addEventListener("change", () => { sl[S.key].value = S.own(read()); update(); })); reset.addEventListener("click", () => { set(S.start); (sl[S.across]).focus(); });
  new ResizeObserver(frame).observe(host); set(S.start);
})();
