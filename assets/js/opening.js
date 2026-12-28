/* The opening screen: a chart from each Python project, the counters and the strip of latest results. */
(function () {
  "use strict";
  const C = window.Charts, root = document.querySelector("[data-opening]"), src = document.getElementById("opening-data");
  if (!C || !root || !src) return;
  const D = JSON.parse(src.textContent), host = root.querySelector("[data-opening-plot]"), copy = root.querySelector("[data-opening-copy]"), box = root.querySelector(".container");
  const tabs = Array.from(root.querySelectorAll("[data-tab]")), says = Array.from(root.querySelectorAll("[data-say]")), live = root.querySelector("[data-opening-live]"), page = document.documentElement;
  const { el, F, X, lin, path, endLabels, showTip, hideTip, still } = C;
  let now = 0, size = "", manual = false;

  /* Where the words are, and the room left for a chart. On a wide screen the chart sits behind or beside the words, on a narrow one under them. */
  function room(W, H) {
    const h0 = host.getBoundingClientRect(), b = box.getBoundingClientRect(), c = Array.from(copy.children, (e) => e.getBoundingClientRect()), over = c[c.length - 1].bottom > h0.top + 40;
    const cl = b.left - h0.left, cr = b.right - h0.left, textEnd = Math.max(...c.map((e) => e.right)) - h0.left + 40, textFoot = c[c.length - 1].bottom - h0.top + 14;
    const words = Array.from(copy.querySelectorAll("h1, p, a, .counters div"), (e) => { const r = e.getBoundingClientRect(); return [r.left - h0.left - 12, r.right - h0.left + 12, r.top - h0.top - 10, r.bottom - h0.top + 7]; });
    return { W, H, cl, cr, over, textEnd, textFoot, words, small: W < 600 };
  }

  /* ---------- the kinds of chart. Each draws itself and says how to read it: n points, find() one near the pointer, show() one ---------- */
  const KIND = {};

  KIND.lines = function (svg, d, g) {
    const { H, cl, cr, over, textEnd, textFoot, words } = g, f = F[d.f], n = d.x.length, sole = (g.small || (over && g.W < 1180)) && d.series.length === 1;   /* one line in a narrow space goes without its name */
    const lab = Math.max(...d.series.map((q) => Math.max(sole ? 0 : C.width(q[0], 13), C.width(f(q[1][n - 1]), 15, 700)))) + 18, side = Math.max(...d.ticks.map((t) => C.width(F[d.tf](t), 13))) + 10;
    const x1 = cr - lab, y0 = H - 34, top = over ? H * 0.09 : 18, y = lin(d.lo, d.hi, y0, top);
    const place = (from) => (d.xf === "yr" ? ((s) => (i) => s(d.x[i]))(lin(d.x[0], d.x[n - 1], from, x1)) : lin(0, n - 1, from, x1));
    let x0 = over ? 0 : cl + side, xi = place(x0);                    /* full width if the lines clear the words, else beside them */
    const bleed = over && d.series.every((q) => q[1].every((v, i) => { const px = xi(i), py = y(v); return !words.some((r) => px > r[0] && px < r[1] && py > r[2] && py < r[3]); }));
    if (over && !bleed) { x0 = textEnd + side; xi = place(x0); }
    d.ticks.forEach((t) => {
      const yy = y(t), from = !bleed ? x0 : yy > textFoot ? cl : textEnd;
      el("line", { class: d.zero && t === 0 ? "grid zero" : "grid", x1: from, x2: x1, y1: yy, y2: yy }, svg); const word = F[d.tf](t), tw = C.width(word, 13);
      if (!bleed) return el("text", { class: "cat", x: x0 - 8, y: yy + 4, "text-anchor": "end" }, svg, word);
      const clear = (lx, ly) => !d.series.some((q) => q[1].some((v, i) => { const px = xi(i), py = y(v); return px > lx - 8 && px < lx + tw + 8 && py > ly - 15 && py < ly + 6; }));
      const spot = [0, 0.12, 0.3, 0.5, 0.7, 0.9].flatMap((k) => [[from + (x1 - from) * k, yy - 6], [from + (x1 - from) * k, yy + 17]]).find((q) => clear(q[0], q[1]));
      if (spot) el("text", { class: "cat", x: spot[0], y: spot[1] }, svg, word);
    });
    let last = -1e9;
    d.x.forEach((v, i) => {
      const t = d.xf === "my" ? (v.slice(5) === "01" ? v.slice(0, 4) : "") : d.xf === "dmy" ? (i && v.slice(5, 7) !== d.x[i - 1].slice(5, 7) ? X.my(v).slice(0, 3) : "") : "", px = xi(i);
      const edge = !bleed && px <= x0 + 14;                         /* a label at the very start hangs to the right */
      if (t && (edge || px > Math.max(cl, x0) + 14) && px - last > 58 && px < x1 - 12) { el("text", { class: "cat", x: edge ? x0 : px, y: H - 10, "text-anchor": edge ? "start" : "middle" }, svg, t); last = px; }
    });
    if (d.xf === "yr") { const s = lin(d.x[0], d.x[n - 1], x0, x1); const used = [];
      [30, 1, 10, 20, 5, 15, 25].forEach((v) => { const word = v + (v === 1 ? " year" : " years"), tw = C.width(word, 13), a = Math.max(Math.max(cl, x0) - 6, s(v) - (v === 30 ? tw : tw / 2)); if (s(v) <= Math.max(cl, x0) || used.some((u) => u[0] < a + tw + 14 && u[1] > a - 14)) return; used.push([a, a + tw]); el("text", { class: "cat", x: a, y: H - 10 }, svg, word); }); }
    const hair = el("line", { class: "hair", y1: top - 6, y2: y0 }, svg), ends = [], dots = [];
    d.series.slice().reverse().forEach((q, r) => {
      const pts = q[1].map((v, i) => [xi(i), y(v)]);
      if (d.series.length === 1) el("path", { class: "area " + q[2], d: path(pts) + `L${xi(n - 1)},${y0}L${xi(0)},${y0}Z` }, svg);
      el("path", { class: "line " + q[2], d: path(pts), pathLength: 1, style: `--i:${d.series.length - 1 - r}` }, svg);
      el("circle", { class: "dot end " + q[2], cx: xi(n - 1), cy: y(q[1][n - 1]), r: q[2] === "hi" ? 6 : 4.5 }, svg);
      ends.push({ name: sole ? "" : q[0], v: q[1][n - 1], x: xi(n - 1), y: y(q[1][n - 1]), ly: y(q[1][n - 1]) });
    });
    d.series.forEach((q) => dots.push(el("circle", { class: "dot probe " + q[2], r: 5 }, svg)));
    endLabels(svg, ends, x1 + 14, f, true);
    const nearest = (px) => { let k = 0, m = 1e9; for (let i = 0; i < n; i++) { const q = Math.abs(xi(i) - px); if (q < m) { m = q; k = i; } } return k; }, high = (i) => Math.min(...d.series.map((q) => y(q[1][i])));
    return {
      n, start: n - 1, step: n > 150 ? 3 : 1, page: 12, marks: [hair].concat(dots),
      find: (px, py) => { const i = nearest(px); return over && py < high(i) - 130 ? -1 : i; },
      show(i) {
        const px = xi(i); hair.setAttribute("x1", px); hair.setAttribute("x2", px);
        d.series.forEach((q, j) => { dots[j].setAttribute("cx", px); dots[j].setAttribute("cy", y(q[1][i])); });
        return { head: X[d.xf](d.x[i]), rows: d.series.map((q) => [q[0], f(q[1][i]), q[2]]), x: px, y: high(i) };
      },
    };
  };

  KIND.dots = function (svg, d, g) {                                  /* one dot for each company, with the line where both numbers are the same */
    const { H, cl, cr, over, small } = g, f = F[d.f], side = Math.max(...d.ticks.map((t) => C.width(F[d.tf](t), 13))) + 10;
    const x0 = (over ? g.textEnd : cl) + side, x1 = cr - 10, y0 = H - (small ? 46 : 52), top = over ? H * 0.12 : 34, x = lin(d.xlo, d.xhi, x0, x1), y = lin(d.lo, d.hi, y0, top);
    const lo = Math.max(d.lo, d.xlo), hi = Math.min(d.hi, d.xhi), at = d.pts.map((p) => [x(Math.max(d.xlo, Math.min(d.xhi, p[1]))), y(Math.max(d.lo, Math.min(d.hi, p[2])))]);
    d.ticks.forEach((t) => { el("line", { class: t === 0 ? "grid zero" : "grid", x1: x0, x2: x1, y1: y(t), y2: y(t) }, svg); el("text", { class: "cat", x: x0 - 8, y: y(t) + 4, "text-anchor": "end" }, svg, F[d.tf](t)); });
    d.xticks.forEach((t) => { el("line", { class: t === 0 ? "grid zero" : "grid", x1: x(t), x2: x(t), y1: top, y2: y0 }, svg); el("text", { class: "cat", x: x(t), y: y0 + 18, "text-anchor": "middle" }, svg, F.pct0(t)); });
    el("text", { class: "cat", x: x1, y: y0 + (small ? 36 : 40), "text-anchor": "end" }, svg, d.xn);
    el("text", { class: "cat", x: x0, y: top - 14 }, svg, d.yn);
    const ref = el("g", { class: "ref" }, svg); el("line", { x1: x(lo), y1: y(lo), x2: x(hi), y2: y(hi) }, ref);
    const taken = at.map((q) => [q[0] - 9, q[0] + 9, q[1] - 9, q[1] + 9]), hits = (r) => taken.some((q) => r[0] < q[1] && r[1] > q[0] && r[2] < q[3] && r[3] > q[2]);
    const write = (word, cls, spots, bold) => {                       /* the first place with nothing under it, or nowhere */
      const w = C.width(word, 13, bold ? 700 : 400), slope = (px) => y(lo) + ((px - x(lo)) * (y(hi) - y(lo))) / (x(hi) - x(lo));
      const spot = spots(w).find((q) => { const r = [q[0] - 4, q[0] + w + 4, q[1] - 13, q[1] + 5], a = slope(r[0]), b = slope(r[1]); return r[0] >= x0 && r[1] <= x1 + 10 && r[2] >= top - 4 && r[3] <= y0 && !hits(r) && (cls === "cat" || Math.max(a, b) < r[2] || Math.min(a, b) > r[3]); });
      if (spot) { taken.push([spot[0] - 4, spot[0] + w + 4, spot[1] - 13, spot[1] + 5]); el("text", { class: cls, x: spot[0], y: spot[1] }, svg, word); }
    };
    const nodes = []; [0, 1].forEach((k) => d.pts.forEach((p, i) => { if (p[3] === k) nodes[i] = el("circle", { class: "dot " + (k ? "hi" : "g2"), cx: at[i][0], cy: at[i][1], r: k ? 6 : 5, style: `--i:${Math.round((i / d.pts.length) * 18)}` }, svg); }));
    d.pts.map((p, i) => [p[1] - p[2], i]).filter((q) => d.pts[q[1]][3]).sort((a, b) => b[0] - a[0]).slice(0, small ? 2 : 4).forEach(([, i]) => write(d.pts[i][0], "cat named", (w) => [[at[i][0] - w - 12, at[i][1] + 4], [at[i][0] + 12, at[i][1] + 4], [at[i][0] - w / 2, at[i][1] + 24], [at[i][0] - w / 2, at[i][1] - 13]], true));
    write("Same growth", "cat", (w) => [0.94, 0.86, 0.78, 0.2, 0.1].flatMap((k) => { const px = x(lo) + (x(hi) - x(lo)) * k, py = y(lo) + (y(hi) - y(lo)) * k; return [[px - w - 14, py - 2], [px + 14, py + 10]]; }));
    return {
      n: d.pts.length, start: d.pts.length - 1, step: 1, page: 8, marks: [],
      find: (px, py) => { let k = -1, m = 34 * 34; at.forEach((q, i) => { const s = (q[0] - px) ** 2 + (q[1] - py) ** 2; if (s < m) { m = s; k = i; } }); return k; },
      show(i) { nodes.forEach((e, j) => e.classList.toggle("hot", j === i)); const p = d.pts[i], look = p[3] ? "hi" : "g2"; return { head: p[0], rows: [["the price asks for", f(p[2]), look], ["delivered", f(p[1])]], x: at[i][0], y: at[i][1] - 6 }; },
      off() { nodes.forEach((e) => e.classList.remove("hot")); },
    };
  };

  KIND.bars = function (svg, d, g) {                                  /* each value against its limit; the name and the number sit above the bar */
    const { H, cl, cr, over } = g, f = F[d.f], lf = F[d.lf], n = d.rows.length, x0 = over ? g.textEnd + 10 : cl, foot = H - 20, top = over ? H * 0.11 : 6, step = Math.min(over ? 98 : 60, (foot - top) / n), first = top + (foot - top - step * n) / 2;
    const thick = over ? 16 : 11, x = lin(d.lo, Math.max(...d.rows.flatMap((r) => [r[1], r[3] || 0])), x0, cr - 2), base = d.rows.map((_, i) => first + step * i + step * 0.72), nodes = [];
    d.rows.forEach((r, i) => {
      const s = el("g", { class: "slot", style: `--i:${i}` }, svg), yy = base[i], end = x(r[1]), limit = x(r[3]), gap = C.width(r[0], 15) + 10;
      el("rect", { class: "track", x: x0, y: yy - thick / 2, width: Math.max(0, limit - x0), height: thick, rx: 4 }, s);
      const rr = Math.min(4, (end - x0) / 2), a = yy - thick / 2, b = yy + thick / 2;
      nodes.push(el("path", { class: "col side " + r[2], d: `M${x0},${a}H${end - rr}Q${end},${a} ${end},${a + rr}V${b - rr}Q${end},${b} ${end - rr},${b}H${x0}Z` }, s));
      el("line", { class: "limit", x1: limit, x2: limit, y1: a - 5, y2: b + 5 }, s);
      el("text", { class: "name", x: x0, y: a - 10 }, s, r[0]); el("text", { class: "val", x: x0 + gap, y: a - 10 }, s, f(r[1]));
      const word = lf(r[3]) + " " + d.limit, w = C.width(word, 13), used = x0 + gap + C.width(f(r[1]), 15, 700) + 16, right = limit + w / 2 <= cr;
      const spot = [right ? limit - w / 2 : cr - w, limit + 9, used].find((q) => q >= used && q + w <= cr + 1);
      if (spot !== undefined) el("text", { class: "cat", x: spot, y: a - 10 }, s, word);
    });
    return {
      n, start: 0, step: 1, page: n, marks: [], down: true,
      find: (px, py) => { if (px < x0 - 20) return -1; let k = 0; base.forEach((q, i) => { if (Math.abs(q - 8 - py) < Math.abs(base[k] - 8 - py)) k = i; }); return Math.abs(base[k] - 8 - py) > step ? -1 : k; },
      show(i) { nodes.forEach((e, j) => e.classList.toggle("hot", j === i)); const r = d.rows[i]; return { head: r[0], rows: [[d.word, f(r[1]), r[2] || "cx"], [d.limit, lf(r[3])]], x: (x0 + x(r[1])) / 2, y: base[i] - thick - 14 }; },
      off() { nodes.forEach((e) => e.classList.remove("hot")); },
    };
  };

  /* ---------- drawing one of them, with the pointer and the arrow keys ---------- */
  function draw(k, fresh) {
    const d = D[k], W = host.clientWidth, H = host.clientHeight; if (!W || !H) return;
    const svg = el("svg", { class: "plot opening" + (fresh && !still.matches ? "" : " run flat"), width: W, height: H, role: "img", tabindex: 0, "aria-label": `${d.tab}. ${d.say} Use the arrow keys to read the values.` });
    const chart = KIND[d.kind || "lines"](svg, d, room(W, H)); let at = chart.start;
    const probe = (i, quiet) => {
      at = Math.max(0, Math.min(chart.n - 1, i)); const q = chart.show(at), r = svg.getBoundingClientRect();
      svg.classList.add("hovering"); chart.marks.forEach((e) => e.classList.add("hot")); showTip(q.rows, q.head, r.left + q.x, r.top + q.y);
      if (!quiet) live.textContent = q.head + ": " + q.rows.map((x) => x[0] + " " + x[1]).join(", ");
    };
    const out = () => { svg.classList.remove("hovering"); if (chart.off) chart.off(); hideTip(); };
    const point = (e) => { const r = svg.getBoundingClientRect(), i = chart.find(e.clientX - r.left, e.clientY - r.top); if (i < 0) out(); else probe(i, true); };
    svg.addEventListener("pointermove", point); svg.addEventListener("pointerdown", point); svg.addEventListener("pointerleave", out); svg.addEventListener("blur", out);
    svg.addEventListener("keydown", (e) => {
      const s = { ArrowLeft: -chart.step, ArrowRight: chart.step, PageDown: -chart.page, PageUp: chart.page }[e.key] || (chart.down && { ArrowUp: -1, ArrowDown: 1 }[e.key]);
      if (!s) return; e.preventDefault(); stop(); probe(svg.classList.contains("hovering") || !chart.down ? at + s : at);
    });
    const old = host.firstElementChild; host.appendChild(svg);
    if (old) { if (fresh && !still.matches) { old.classList.add("gone"); setTimeout(() => old.remove(), 260); } else old.remove(); }
    if (fresh) requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.add("run")));
  }

  function pick(k, fresh) {
    now = k; tabs.forEach((t, i) => { t.setAttribute("aria-selected", String(i === k)); t.tabIndex = i === k ? 0 : -1; }); says.forEach((s, i) => s.classList.toggle("on", i === k));
    host.setAttribute("aria-labelledby", tabs[k].id); draw(k, fresh);
  }
  const stop = () => { manual = true; root.classList.add("manual"); };   /* the visitor has taken over: no more turning by itself */
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => { stop(); if (i !== now) pick(i, true); });
    t.addEventListener("keydown", (e) => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!s) return; e.preventDefault(); stop(); const k = (now + s + tabs.length) % tabs.length; pick(k, true); tabs[k].focus(); });
    t.querySelector(".tab-time").addEventListener("animationend", () => { if (!manual) pick((now + 1) % tabs.length, true); });
  });
  new ResizeObserver(() => { const s = host.clientWidth + "x" + host.clientHeight; if (s !== size) { const first = !size; size = s; draw(now, first); } }).observe(host);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => size && draw(now, false));
  if ("IntersectionObserver" in window) new IntersectionObserver((l) => root.classList.toggle("away", !l[0].isIntersecting), { threshold: 0.3 }).observe(root);

  /* counters: the page already holds the final figures */
  const tests = Array.from(document.querySelectorAll(".code-card .project-context")).reduce((s, p) => s + (+(/(\d+) tests/.exec(p.textContent) || [0, 0])[1]), 0);
  root.querySelectorAll("[data-count]").forEach((n) => {
    const to = n.dataset.count === "tests" && tests ? tests : +n.textContent.replace(/,/g, ""), t0 = performance.now(), run = (t) => { const p = Math.min(1, (t - t0) / 1300), q = 1 - Math.pow(1 - p, 4); n.textContent = Math.round(to * q).toLocaleString("en-US"); if (p < 1) requestAnimationFrame(run); };
    if (still.matches) n.textContent = to.toLocaleString("en-US"); else requestAnimationFrame(run);
  });

  /* the strip runs round once per 75 seconds or so and stops for a pointer, the keyboard or the button */
  const strip = document.querySelector("[data-strip]"), pause = document.querySelector("[data-pause]");
  if (strip) {
    const list = strip.querySelector("ul"), twin = list.cloneNode(true); twin.setAttribute("aria-hidden", "true"); twin.querySelectorAll("a").forEach((a) => { a.tabIndex = -1; }); list.after(twin);
    strip.style.setProperty("--run", Math.round(list.scrollWidth / 42) + "s"); strip.classList.add("rolling");
  }
  const calm = (on) => { page.classList.toggle("calm", on); if (pause) { pause.setAttribute("aria-pressed", String(on)); pause.querySelector("span").textContent = on ? "Play" : "Pause"; } };
  try { if (localStorage.getItem("calm") === "1") calm(true); } catch (e) { /* no storage: start moving */ }
  if (pause) pause.addEventListener("click", () => { const on = !page.classList.contains("calm"); calm(on); try { localStorage.setItem("calm", on ? "1" : "0"); } catch (e) { /* fine */ } });
})();
