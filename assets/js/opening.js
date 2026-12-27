/* The opening screen: charts that draw themselves, counters and the strip of latest results. */
(function () {
  "use strict";
  const C = window.Charts, root = document.querySelector("[data-opening]"), src = document.getElementById("opening-data");
  if (!C || !root || !src) return;
  const D = JSON.parse(src.textContent), host = root.querySelector("[data-opening-plot]"), copy = root.querySelector("[data-opening-copy]"), box = root.querySelector(".container");
  const tabs = Array.from(root.querySelectorAll("[data-tab]")), note = root.querySelector("[data-opening-note]"), live = root.querySelector("[data-opening-live]"), html = document.documentElement;
  const { el, F, X, lin, path, endLabels, showTip, hideTip, still } = C;
  let now = 0, size = "", probe = null;

  function draw(k, fresh) {
    const d = D[k], W = host.clientWidth, H = host.clientHeight; if (!W || !H) return;
    const h0 = host.getBoundingClientRect(), b = box.getBoundingClientRect(), c = Array.from(copy.children, (e) => e.getBoundingClientRect()), over = c[c.length - 1].bottom > h0.top + 40;
    const cl = b.left - h0.left, cr = b.right - h0.left, f = F[d.f], n = d.x.length, small = W < 600, sole = small && d.series.length === 1;
    const lab = Math.max(...d.series.map((q) => Math.max(sole ? 0 : C.width(q[0], 13), C.width(f(q[1][n - 1]), 15, 700)))) + 18, side = Math.max(...d.ticks.map((t) => C.width(F[d.tf](t), 13))) + 10;
    const x1 = cr - lab, y0 = H - 34, top = over ? H * 0.09 : 18, textEnd = Math.max(...c.map((e) => e.right)) - h0.left + 40, textFoot = c[c.length - 1].bottom - h0.top + 14, y = lin(d.lo, d.hi, y0, top);
    const place = (from) => (d.xf === "yr" ? ((s) => (i) => s(d.x[i]))(lin(d.x[0], d.x[n - 1], from, x1)) : lin(0, n - 1, from, x1));
    let x0 = over ? 0 : cl + side, xi = place(x0);                    /* full width if the lines clear the words, else beside them */
    const words = Array.from(copy.querySelectorAll("h1, p, a, .counters div"), (e) => { const r = e.getBoundingClientRect(); return [r.left - h0.left - 12, r.right - h0.left + 12, r.top - h0.top - 10, r.bottom - h0.top + 7]; });
    const bleed = over && d.series.every((q) => q[1].every((v, i) => { const px = xi(i), py = y(v); return !words.some((r) => px > r[0] && px < r[1] && py > r[2] && py < r[3]); }));
    if (over && !bleed) { x0 = textEnd + side; xi = place(x0); }
    const svg = el("svg", { class: "plot opening" + (fresh && !still.matches ? "" : " run flat"), width: W, height: H, role: "img", tabindex: 0, "aria-label": `${d.tab}. ${d.say} Use the left and right arrow keys to read the values.` });
    d.ticks.forEach((t) => {
      const yy = y(t), from = !bleed ? x0 : yy > textFoot ? cl : textEnd;
      el("line", { class: "grid", x1: from, x2: x1, y1: yy, y2: yy }, svg); const word = F[d.tf](t), tw = C.width(word, 13);
      if (!bleed) return el("text", { class: "cat", x: x0 - 8, y: yy + 4, "text-anchor": "end" }, svg, word);
      const clear = (lx, ly) => !d.series.some((q) => q[1].some((v, i) => { const px = xi(i), py = y(v); return px > lx - 8 && px < lx + tw + 8 && py > ly - 15 && py < ly + 6; }));
      const spot = [0, 0.12, 0.3, 0.5, 0.7, 0.9].flatMap((k) => [[from + (x1 - from) * k, yy - 6], [from + (x1 - from) * k, yy + 17]]).find((q) => clear(q[0], q[1]));
      if (spot) el("text", { class: "cat", x: spot[0], y: spot[1] }, svg, word);
    });
    let last = -1e9;
    d.x.forEach((v, i) => {
      const t = d.xf === "my" ? (v.slice(5) === "01" ? v.slice(0, 4) : "") : d.xf === "dmy" ? (i && v.slice(5, 7) !== d.x[i - 1].slice(5, 7) ? X.my(v).slice(0, 3) : "") : "", px = xi(i);
      if (t && px > Math.max(cl, x0) + 14 && px - last > 58 && px < x1 - 12) { el("text", { class: "cat", x: px, y: H - 10, "text-anchor": "middle" }, svg, t); last = px; }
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
    let at = n - 1;
    probe = (i, quiet) => {
      at = Math.max(0, Math.min(n - 1, i)); const px = xi(at), r = svg.getBoundingClientRect(); hair.setAttribute("x1", px); hair.setAttribute("x2", px);
      d.series.forEach((q, j) => { dots[j].setAttribute("cx", px); dots[j].setAttribute("cy", y(q[1][at])); }); svg.classList.add("hovering");
      [hair].concat(dots).forEach((e) => e.classList.add("hot"));
      const rows = d.series.map((q) => [q[0], f(q[1][at]), q[2]]), head = X[d.xf](d.x[at]); showTip(rows, head, r.left + px, r.top + Math.min(...d.series.map((q) => y(q[1][at]))));
      if (!quiet) live.textContent = head + ": " + rows.map((q) => q[0] + " " + q[1]).join(", ");
    };
    const out = () => { svg.classList.remove("hovering"); hideTip(); };
    const find = (e) => { const px = e.clientX - svg.getBoundingClientRect().left; let k2 = 0, m = 1e9; for (let i = 0; i < n; i++) { const q = Math.abs(xi(i) - px); if (q < m) { m = q; k2 = i; } } return k2; };
    svg.addEventListener("pointermove", (e) => { const yy = e.clientY - svg.getBoundingClientRect().top; if (over && yy < Math.min(...d.series.map((q) => y(q[1][find(e)]))) - 130) return out(); probe(find(e), true); });
    svg.addEventListener("pointerdown", (e) => probe(find(e), true)); svg.addEventListener("pointerleave", out); svg.addEventListener("blur", out);
    svg.addEventListener("keydown", (e) => { const s = { ArrowLeft: -1, ArrowRight: 1, PageDown: -12, PageUp: 12 }[e.key]; if (!s) return; e.preventDefault(); stop(); probe(at + s * (n > 150 ? 3 : 1)); });
    const old = host.firstElementChild; host.appendChild(svg);
    if (old) { if (fresh && !still.matches) { old.classList.add("gone"); setTimeout(() => old.remove(), 260); } else old.remove(); }
    if (fresh) requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.add("run")));
    note.textContent = ""; note.append(d.note + ". "); const a = document.createElement("a"); a.href = d.href; a.textContent = d.project; note.append(a);
  }

  function pick(k, fresh) {
    now = k; tabs.forEach((t, i) => { t.setAttribute("aria-selected", String(i === k)); t.tabIndex = i === k ? 0 : -1; });
    host.setAttribute("aria-labelledby", tabs[k].id); draw(k, fresh);
  }
  const stop = () => root.classList.add("manual");                  /* the visitor has taken over: no more turning by itself */
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => { stop(); if (i !== now) pick(i, true); });
    t.addEventListener("keydown", (e) => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!s) return; e.preventDefault(); stop(); const k = (now + s + tabs.length) % tabs.length; pick(k, true); tabs[k].focus(); });
    t.querySelector(".tab-time").addEventListener("animationend", () => { if (!root.classList.contains("manual")) pick((now + 1) % tabs.length, true); });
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
  const calm = (on) => { html.classList.toggle("calm", on); if (pause) { pause.setAttribute("aria-pressed", String(on)); pause.querySelector("span").textContent = on ? "Play" : "Pause"; } };
  try { if (localStorage.getItem("calm") === "1") calm(true); } catch (e) { /* no storage: start moving */ }
  if (pause) pause.addEventListener("click", () => { const on = !html.classList.contains("calm"); calm(on); try { localStorage.setItem("calm", on ? "1" : "0"); } catch (e) { /* fine */ } });
})();
