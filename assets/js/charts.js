/* Charts for the home page and the case pages. Plain SVG, no library. */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ---------- numbers and words ---------- */
  const num = (v, d) => Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const sign = (v, d) => (Number(num(v, d).replace(/,/g, "")) === 0 ? "" : v < 0 ? "\u2212" : "");
  const make = (pre, d, post) => (v) => sign(v, d) + pre + num(v, d) + post;
  const F = {
    int: make("", 0, ""), dec1: make("", 1, ""), dec2: make("", 2, ""), pct0: make("", 0, "%"), pct1: make("", 1, "%"), pct2: make("", 2, "%"), x0: make("", 0, "x"), x1: make("", 1, "x"), x2: make("", 2, "x"),
    usd0: make("$", 0, ""), usd2: make("$", 2, ""), usd0bn: make("$", 0, "bn"), usd1bn: make("$", 1, "bn"), usd2bn: make("$", 2, "bn"), eur0bn: make("€", 0, "bn"), eur1bn: make("€", 1, "bn"), gbp1bn: make("£", 1, "bn"), gbp0bn: make("£", 0, "bn"),
    usda: (v) => (v >= 10 ? F.usd0(v) : F.usd2(v)),
    pct0s: (v) => (v > 0 ? "+" : "") + F.pct0(v), pct1s: (v) => (v > 0 ? "+" : "") + F.pct1(v), pct2s: (v) => (v > 0 ? "+" : "") + F.pct2(v), dec1s: (v) => (v > 0 && num(v, 1) !== "0.0" ? "+" : "") + F.dec1(v), dec2s: (v) => (v > 0 && num(v, 2) !== "0.00" ? "+" : "") + make("", 2, "")(v),
  };
  function tickF(name, list) {                        /* the fewest decimals that show every gridline's value exactly */
    const m = /^([a-z]+)\d(bn)?$/.exec(name);
    if (m) for (let d = 0; d < 3; d++) { const g = F[m[1] + d + (m[2] || "")]; if (g && list.every((t) => Math.abs(t * 10 ** d - Math.round(t * 10 ** d)) < 1e-6)) return g; }
    return F[name];
  }
  const X = {
    my: (s) => MONTHS[+s.slice(5, 7) - 1] + " " + s.slice(0, 4),
    dmy: (s) => MONTHS[+s.slice(5, 7) - 1] + " " + +s.slice(8) + ", " + s.slice(0, 4),
    yr: (v) => (v < 1 ? Math.round(v * 12) + " months" : +v.toFixed(1) + (v === 1 ? " year" : " years")),
  };

  /* ---------- drawing helpers ---------- */
  function el(name, attrs, parent, text) {
    const node = document.createElementNS(NS, name);
    for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) node.setAttribute(k, attrs[k]);
    if (text !== undefined) node.textContent = text;
    if (parent) parent.appendChild(node);
    return node;
  }
  const pen = document.createElement("canvas").getContext("2d");
  function width(text, size, weight) {
    pen.font = `${weight || 400} ${size}px ${getComputedStyle(document.body).fontFamily}`;
    return pen.measureText(text).width;
  }
  const lin = (a, b, c, d) => (v) => c + ((v - a) / (b - a)) * (d - c);
  function ticks(lo, hi, n) {                         /* round steps; at least two of them */
    const raw = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(raw))), step = [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw), out = [];
    for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-6; v += step) out.push(+v.toFixed(10));
    return out.length < 2 && n < 8 ? ticks(lo, hi, n + 1) : out;
  }
  const path = (pts) => pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join("");
  function column(x, y0, y1, w) {                     /* rounded at the data end, square at the baseline */
    const h = Math.abs(y1 - y0), r = Math.min(4, h, w / 2), up = y1 <= y0, s = up ? -1 : 1;
    return `M${x},${y0}V${y1 - s * r}Q${x},${y1} ${x + r},${y1}H${x + w - r}Q${x + w},${y1} ${x + w},${y1 - s * r}V${y0}Z`;
  }
  function bar(x0, x1, y, h) {
    const r = Math.min(4, Math.max(0, x1 - x0), h / 2);
    return `M${x0},${y}H${x1 - r}Q${x1},${y} ${x1},${y + r}V${y + h - r}Q${x1},${y + h} ${x1 - r},${y + h}H${x0}Z`;
  }
  function wrap(text, size, max) {                    /* as few lines as fit, three at most */
    const w = text.split(" "), wide = (rows) => Math.max(...rows.map((r) => width(r, size))); let best = [text];
    const cut = (...at) => at.concat(w.length).map((e, k) => w.slice(k ? at[k - 1] : 0, e).join(" ")), better = (rows, by) => { if (wide(rows) < wide(best) - by) best = rows; };
    if (wide(best) > max) for (let a = 1; a < w.length; a++) better(cut(a), 0);
    if (wide(best) > max) for (let a = 1; a < w.length; a++) for (let b = a + 1; b < w.length; b++) better(cut(a, b), 1);
    return best;
  }
  function lines(parent, rows, x, y, attrs) {
    const t = el("text", Object.assign({ x, y }, attrs), parent);
    rows.forEach((r, i) => el("tspan", { x, dy: i ? 13 : 0 }, t, r));
    return t;
  }

  function rowLabel(svg, text, x, y, max) {
    const rows = wrap(text, 12, max);
    if (rows.length === 1) el("text", { class: "row", x, y: y + 4, "text-anchor": "end" }, svg, text);
    else { const t = el("text", { class: "row", "text-anchor": "end" }, svg); rows.forEach((r, i) => el("tspan", { x, y: y + 4 - (rows.length - 1) * 6.5 + i * 13 }, t, r)); }
  }
  const labelRoom = (names, w) => Math.min(Math.max(...names.map((n) => width(n, 12))) + 10, Math.max(w * 0.38, 96));
  function yTicks(svg, y, list, f, left, right) {      /* gridlines with their values on the left */
    list.forEach((t) => { el("line", { class: "grid", x1: left, x2: right, y1: y(t), y2: y(t) }, svg); el("text", { class: "cat", x: left - 6, y: y(t) + 4, "text-anchor": "end" }, svg, f(t)); });
  }

  /* ---------- one tooltip for the page ---------- */
  let tip;
  function showTip(rows, head, cx, cy) {
    if (!tip) { tip = document.createElement("div"); tip.className = "chart-tip"; tip.setAttribute("aria-hidden", "true"); document.body.appendChild(tip); }
    tip.textContent = "";
    if (head) { const h = document.createElement("span"); h.className = "tip-head"; h.textContent = head; tip.appendChild(h); }
    rows.forEach((r) => {
      const d = document.createElement("div"); if (r[2]) { const k = document.createElement("i"); k.className = "key " + r[2]; d.appendChild(k); }
      const b = document.createElement("b"); b.textContent = r[1]; d.appendChild(b);
      if (r[0]) { const s = document.createElement("span"); s.textContent = r[0]; d.appendChild(s); }
      tip.appendChild(d);
    });
    tip.classList.add("on");
    const w = tip.offsetWidth, h = tip.offsetHeight, vw = document.documentElement.clientWidth;
    tip.style.left = Math.max(8, Math.min(vw - w - 8, cx - w / 2)) + "px";
    tip.style.top = (cy - h - 14 < 8 ? cy + 18 : cy - h - 14) + "px";
  }
  const hideTip = () => tip && tip.classList.remove("on");
  window.addEventListener("scroll", hideTip, { passive: true });

  /* pointer handling: find(x, y) gives {rows, head, x, y, on} in drawing units, or nothing */
  function hover(svg, find) {
    let hot = null;
    const off = () => { if (hot) hot.forEach((n) => n.classList.remove("hot")); hot = null; svg.classList.remove("hovering"); hideTip(); };
    svg.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const b = svg.getBoundingClientRect(), hit = find(e.clientX - b.left, e.clientY - b.top);
      if (!hit) return off();
      if (hot) hot.forEach((n) => n.classList.remove("hot"));
      hot = hit.on || []; hot.forEach((n) => n.classList.add("hot")); svg.classList.add("hovering");
      showTip(hit.rows, hit.head, b.left + hit.x, b.top + hit.y);
    });
    svg.addEventListener("pointerleave", off);
  }

  /* ---------- chart types ---------- */
  const T = {};
  const nearest = (list, v) => { let k = 0; list.forEach((c, i) => { if (Math.abs(c - v) < Math.abs(list[k] - v)) k = i; }); return k; };

  function refLine(svg, y, x0, x1, text, below, pts) {   /* the label goes where no data line passes */
    const g = el("g", { class: "ref" }, svg), tw = width(text, 11, 700) + 4; let at = [x1 - tw, below ? 14 : -6];
    el("line", { x1: x0, x2: x1, y1: y, y2: y }, g);
    if (pts) {
      const free = (q) => !pts.some((l) => l.some((p, i) => { const n = l[i + 1] || p; for (let k = 0; k <= 4; k++) { const px = p[0] + ((n[0] - p[0]) * k) / 4, py = p[1] + ((n[1] - p[1]) * k) / 4; if (px > q[0] - 6 && px < q[0] + tw + 4 && py > y + q[1] - 13 && py < y + q[1] + 6) return true; } return false; }));
      at = [1, 0, 0.5, 0.75, 0.25].flatMap((k) => [[x0 + (x1 - x0 - tw) * k, -6], [x0 + (x1 - x0 - tw) * k, 14]]).find(free) || at;
    }
    el("text", { x: at[0], y: y + at[1] }, g, text);
    return g;
  }

  T.columns = function (svg, s, w, h) {
    const f = F[s.f], n = s.items.length, size = 11, v = s.items.map((i) => i[1]), slot = (w - 8) / n;
    const names = s.items.map((i, k) => wrap(slot < 48 && s.short ? s.short[k] : i[0], size, slot - 6)), deep = Math.max(...names.map((r) => r.length));
    const bottom = h - 8 - deep * 13, top = 26;
    const all = s.ref ? v.concat(s.ref[0]) : v.slice();
    let lo = s.log ? Math.min(...all) : Math.min(0, ...all), hi = Math.max(...all);
    const neg = lo < (s.log ? 1 : 0);
    const y = s.log ? lin(Math.log(lo), Math.log(hi), bottom - 18, top) : lin(lo, hi, bottom - (neg ? 18 : 0), top);
    const at = (q) => y(s.log ? Math.log(q) : q), base = at(s.log ? 1 : 0), cw = Math.min(26, slot * 0.6);
    const mid = v.map((_, i) => 4 + slot * (i + 0.5)), nodes = [];
    el("line", { class: "axis", x1: 4, x2: w - 4, y1: base, y2: base }, svg);
    const fits = Math.max(...v.map((q) => width(f(q), 12, 700))) < slot + 2, rank = (i) => (s.items[i][2] === "on" ? 0 : i === 0 || i === n - 1 ? 1 : 2), shown = [];
    const high = (i) => (v[i] >= (s.log ? 1 : 0) ? at(v[i]) - 7 : at(v[i]) + 15), wideAt = (i) => width(f(v[i]), 12, 700) / 2 + 2;
    v.map((_, i) => i).sort((a, b) => rank(a) - rank(b) || a - b).forEach((i) => { if ((fits || s.log || rank(i) < 2) && !shown.some((k) => Math.abs(mid[k] - mid[i]) < wideAt(k) + wideAt(i) && Math.abs(high(k) - high(i)) < 13)) shown.push(i); });
    s.items.forEach((it, i) => {
      const up = it[1] >= (s.log ? 1 : 0), g = el("g", { class: "slot", style: `--i:${i}` }, svg);
      nodes.push(el("path", { class: "col " + (it[2] || "") + (up ? "" : " down"), d: column(mid[i] - cw / 2, base, at(it[1]), cw) }, g));
      if (shown.includes(i)) el("text", { class: "val", x: mid[i], y: high(i), "text-anchor": "middle" }, g, f(it[1]));
      lines(svg, names[i], mid[i], bottom + 15, { class: "cat", "text-anchor": "middle" });
    });
    if (s.ref) refLine(svg, at(s.ref[0]), 4, w - 4, s.ref[1], s.ref[0] === hi && !s.log && at(s.ref[0]) < 16);
    hover(svg, (px) => { const i = nearest(mid, px); return { rows: [[s.items[i][0], f(v[i])]], x: mid[i], y: Math.min(at(v[i]), base), on: [nodes[i]] }; });
  };

  T.pairs = function (svg, s, w, h) {
    const f = F[s.f], n = s.cats.length, v = s.series.map((q) => q[1]), all = v.flat(), lo = Math.min(0, ...all), hi = Math.max(0, ...all), neg = lo < 0, named = (w - 8) / n > 110;
    const tk = named ? [] : ticks(lo, hi, 3), tf = tickF(s.f, tk), left = named ? 4 : Math.max(...tk.map((t) => width(tf(t), 11))) + (s.label === 0 ? 20 : 10), slot = (w - 4 - left) / n, names = s.cats.map((c) => wrap(c, 11, slot - 6)), deep = Math.max(...names.map((r) => r.length));
    const bottom = h - 8 - deep * 13, y = lin(lo, hi, bottom - (neg ? 16 : 0), 22), base = y(0), cw = Math.min(18, slot * 0.3), mid = s.cats.map((_, i) => left + slot * (i + 0.5)), nodes = [];
    yTicks(svg, y, tk.filter((t) => t !== 0), tf, left, w - 4);
    el("line", { class: "axis", x1: left, x2: w - 4, y1: base, y2: base }, svg);
    s.cats.forEach((c, i) => {
      const g = el("g", { class: "slot", style: `--i:${i}` }, svg); nodes.push([]);
      s.series.forEach((q, k) => {
        const val = q[1][i], up = val >= 0, x = mid[i] + (k ? 1 : -1 - cw);
        nodes[i].push(el("path", { class: "col " + q[2] + (up ? "" : " down"), d: column(x, base, y(val), cw) }, g));
        if (named || (i === s.label && slot > 50)) el("text", { class: "val small", x: k ? x + 2 : x + cw - 2, y: up ? y(val) - 6 : y(val) + 13, "text-anchor": k ? "start" : "end" }, g, f(val));
      });
      lines(svg, names[i], mid[i], bottom + 15, { class: "cat", "text-anchor": "middle" });
    });
    hover(svg, (px) => { const i = nearest(mid, px); return { head: s.cats[i], rows: s.series.map((q) => [q[0], f(q[1][i]), q[2]]), x: mid[i], y: Math.min(...s.series.map((q) => y(q[1][i])), base), on: nodes[i] }; });
  };

  T.stack = function (svg, s, w, h) {                 /* parts of a whole at each step */
    const f = F[s.f], n = s.cats.length, left = 40, slot = (w - 4 - left) / n, names = (slot < 56 && s.short ? s.short : s.cats).map((c) => wrap(c, 11, slot - 4)), deep = Math.max(...names.map((r) => r.length)), bottom = h - 8 - deep * 13;
    const y = lin(0, 100, bottom, 8), cw = Math.min(40, slot * 0.62), mid = s.cats.map((_, i) => left + slot * (i + 0.5)), nodes = s.cats.map(() => []);
    yTicks(svg, y, [50, 100], f, left, w - 4); el("line", { class: "axis", x1: left, x2: w - 4, y1: bottom, y2: bottom }, svg);
    s.cats.forEach((c, i) => {
      let run = 0; const g = el("g", { class: "slot", style: `--i:${i}` }, svg);
      s.series.forEach((q) => { const v = q[1][i]; if (!v) return; const a = y(run), b = y(run + v); run += v; nodes[i].push(el("rect", { class: "col " + q[2], x: mid[i] - cw / 2, y: b, width: cw, height: Math.max(1, a - b - 2), rx: 2 }, g)); });
      lines(svg, names[i], mid[i], bottom + 15, { class: "cat", "text-anchor": "middle" });
    });
    hover(svg, (px) => { const i = nearest(mid, px); return { head: s.cats[i], rows: s.series.filter((q) => q[1][i]).map((q) => [q[0], f(q[1][i]), q[2]]).reverse(), x: mid[i], y: 30, on: nodes[i] }; });
  };

  T.bars = function (svg, s, w, h) {
    const f = F[s.f], n = s.rows.length, head = s.ref ? 18 : 0, row = (h - 6 - head) / n, bh = Math.min(12, row * 0.62), lab = labelRoom(s.rows.map((r) => r[0]), w);
    const right = Math.max(...s.rows.map((r) => width(f(r[1]), 12, 700))) + 12, lo = s.lo || 0, hi = Math.max(...s.rows.map((r) => Math.max(r[1], r[3] || 0)));
    const x = lin(lo, hi, lab, w - right), nodes = [], cy = s.rows.map((_, i) => head + 3 + row * (i + 0.5));
    s.rows.forEach((r, i) => {
      const g = el("g", { class: "slot", style: `--i:${i}` }, svg);
      rowLabel(svg, r[0], lab - 8, cy[i], lab - 8);
      nodes.push(el("path", { class: "col side " + (r[2] || ""), d: bar(lab, Math.max(lab + 2, x(r[1])), cy[i] - bh / 2, bh) }, g));
      const past = r[3] && r[3] > r[1] && x(r[3]) - x(r[1]) < width(f(r[1]), 12, 700) + 12;
      el("text", { class: "val", x: (past ? x(r[3]) : Math.max(lab + 2, x(r[1]))) + 6, y: cy[i] + 4 }, g, f(r[1]));
      if (r[3]) el("line", { class: "limit", x1: x(r[3]), x2: x(r[3]), y1: cy[i] - bh / 2 - 3, y2: cy[i] + bh / 2 + 3 }, svg);
    });
    el("line", { class: "axis", x1: lab, x2: lab, y1: head, y2: h }, svg);
    if (s.ref) { const g = el("g", { class: "ref up" }, svg); el("line", { x1: x(s.ref[0]), x2: x(s.ref[0]), y1: head - 3, y2: h }, g); el("text", { x: x(s.ref[0]), y: 11, "text-anchor": "middle" }, g, s.ref[1]); }
    hover(svg, (px, py) => { const i = nearest(cy, py), r = s.rows[i]; return { head: r[0], rows: [[r[3] ? "now" : "", f(r[1])]].concat(r[3] ? [[s.limit.toLowerCase(), f(r[3])]] : []), x: x(r[1]), y: cy[i], on: [nodes[i]] }; });
  };

  T.ranges = function (svg, s, w, h) {
    const f = F[s.f], n = s.rows.length, top = 20, foot = 18, row = (h - top - foot) / n, bh = Math.min(10, row * 0.6), lab = labelRoom(s.rows.map((r) => r[0]), w);
    const tk = ticks(s.lo, s.hi, 4), tf = tickF(s.f, tk), x = lin(s.lo, s.hi, lab, w - Math.max(14, width(tf(tk[tk.length - 1]), 11) / 2 + 2)), cy = s.rows.map((_, i) => top + row * (i + 0.5)), nodes = [];
    tk.forEach((t) => { el("line", { class: "grid", x1: x(t), x2: x(t), y1: top, y2: h - foot }, svg); el("text", { class: "cat", x: x(t), y: h - 4, "text-anchor": "middle" }, svg, tf(t)); });
    s.rows.forEach((r, i) => {
      const g = el("g", { class: "slot", style: `--i:${i}` }, svg);
      rowLabel(svg, r[0], lab - 8, cy[i], lab - 8);
      nodes.push(el("rect", { class: "col side", x: x(r[1]), y: cy[i] - bh / 2, width: x(r[2]) - x(r[1]), height: bh, rx: 4 }, g));
    });
    const g = el("g", { class: "ref up" }, svg); el("line", { x1: x(s.ref[0]), x2: x(s.ref[0]), y1: top - 4, y2: h - foot }, g); el("text", { x: x(s.ref[0]), y: 11, "text-anchor": "middle" }, g, s.ref[1]);
    hover(svg, (px, py) => { const i = nearest(cy, py), r = s.rows[i]; return { rows: [[r[0], f(r[1]) + " to " + f(r[2])]], x: (x(r[1]) + x(r[2])) / 2, y: cy[i], on: [nodes[i]] }; });
  };

  function endLabels(svg, list, x, f, big) {          /* name and value at the end of each line, never touching */
    const need = big ? 38 : 28; list.sort((a, b) => a.y - b.y);
    for (let k = 0; k < 20; k++) for (let i = 1; i < list.length; i++) { const gap = need - (list[i].ly - list[i - 1].ly); if (gap > 0) { list[i].ly += gap / 2; list[i - 1].ly -= gap / 2; } }
    list.forEach((q) => {
      const g = el("g", { class: "endlab" }, svg);
      if (Math.abs(q.ly - q.y) > 9) el("path", { class: "lead", d: `M${q.x + 6},${q.y}L${x - 3},${q.ly}` }, g);
      el("text", { class: "val", x, y: q.ly - (q.name ? 1 : -4) }, g, f(q.v));
      if (q.name) el("text", { class: "cat left", x, y: q.ly + (big ? 15 : 12) }, g, q.name);
    });
  }

  T.lines = function (svg, s, w, h) {
    const f = F[s.f], X0 = s.x, n = X0.length, all = s.series.flatMap((q) => q[1]).concat(s.ref ? [s.ref[0]] : []);
    const span = Math.max(...all) - Math.min(...all), lo = s.lo !== undefined ? s.lo : Math.min(...all) - span * 0.08, hi = s.hi !== undefined ? s.hi : Math.max(...all) + span * 0.06;
    const tk = ticks(lo, hi, 3), short = tickF(s.f, tk);
    const left = Math.max(...tk.map((t) => width(short(t), 11))) + 10, right = Math.max(...s.series.map((q) => Math.max(width(q[0], 11), width(f(q[1][n - 1]), 12, 700)))) + 14;
    const x = lin(0, n - 1, left + 4, w - right - 4), y = lin(lo, hi, h - 22, 12);
    tk.forEach((t) => { el("line", { class: "grid", x1: left, x2: w - right, y1: y(t), y2: y(t) }, svg); el("text", { class: "cat", x: left - 6, y: y(t) + 4, "text-anchor": "end" }, svg, short(t)); });
    let marks = X0.map((_, i) => i);
    if (s.xf === "my") { const yrs = {}; X0.forEach((d, i) => { if (!(d.slice(0, 4) in yrs) && (d.slice(5) === "01" || d.slice(5) === "03")) yrs[d.slice(0, 4)] = i; }); marks = Object.values(yrs); }
    const wide = Math.max(...marks.map((i) => width(s.xf === "my" ? "2026" : X0[i], 11))) + 12, room = Math.max(1, Math.ceil((marks.length * wide) / (w - left - right + wide * 0.6)));
    marks.filter((_, k) => (marks.length - 1 - k) % room === 0).forEach((i) => el("text", { class: "cat", x: x(i), y: h - 5, "text-anchor": "middle" }, svg, s.xf === "my" ? X0[i].slice(0, 4) : X0[i]));
    if (s.zero) el("line", { class: "axis", x1: left, x2: w - right, y1: y(0), y2: y(0) }, svg);
    if (s.ref) refLine(svg, y(s.ref[0]), left, w - right, s.ref[1], false, s.series.map((q) => q[1].map((v, i) => [x(i), y(v)])));
    const hair = el("line", { class: "hair", y1: 8, y2: h - 22 }, svg), ends = [], dots = [];
    s.series.forEach((q, k) => {
      const pts = q[1].map((v, i) => [x(i), y(v)]);
      if (s.area) el("path", { class: "area " + q[2], d: path(pts) + `L${x(n - 1)},${y(s.ref ? s.ref[0] : lo)}L${x(0)},${y(s.ref ? s.ref[0] : lo)}Z` }, svg);
      el("path", { class: "line " + q[2], d: path(pts), pathLength: 1, style: `--i:${k}` }, svg);
      if (s.dots) pts.forEach((p) => el("circle", { class: "dot " + q[2], cx: p[0], cy: p[1], r: 3.5 }, svg));
      el("circle", { class: "dot end " + q[2], cx: x(n - 1), cy: y(q[1][n - 1]), r: 4.5 }, svg);
      dots.push(el("circle", { class: "dot probe " + q[2], r: 4.5 }, svg));
      ends.push({ name: q[0] === "Fund" ? "" : q[0], v: q[1][n - 1], x: x(n - 1), y: y(q[1][n - 1]), ly: y(q[1][n - 1]) });
    });
    endLabels(svg, ends, w - right + 6, f);
    const lab = s.xf ? X[s.xf] : (t) => t;
    hover(svg, (px) => {
      const i = Math.max(0, Math.min(n - 1, Math.round(((px - x(0)) / (x(n - 1) - x(0))) * (n - 1))));
      hair.setAttribute("x1", x(i)); hair.setAttribute("x2", x(i)); s.series.forEach((q, k) => { dots[k].setAttribute("cx", x(i)); dots[k].setAttribute("cy", y(q[1][i])); });
      return { head: lab(X0[i]), rows: s.series.map((q) => [q[0], f(q[1][i]), q[2]]).sort((a, b) => 0), x: x(i), y: Math.min(...s.series.map((q) => y(q[1][i]))), on: [hair].concat(dots) };
    });
  };

  T.xy = function (svg, s, w, h) {                    /* lines on a numeric axis */
    const f = F[s.f], P = s.series.flatMap((q) => q[1]), xs = P.map((p) => p[0]), vs = P.map((p) => p[1]), pad = (Math.max(...vs) - Math.min(...vs)) * 0.08;
    const lo = s.lo !== undefined ? s.lo : Math.min(...vs) - pad, hi = s.hi !== undefined ? s.hi : Math.max(...vs) + pad, tk = ticks(lo, hi, 3), tf = tickF(s.f, tk), left = Math.max(...tk.map((t) => width(tf(t), 11))) + 10;
    const many = s.series.length > 1, right = 14, x = lin(Math.min(...xs), Math.max(...xs), left + 6, w - right - 4), y = lin(lo, hi, h - 22, 12);
    tk.forEach((t) => { el("line", { class: "grid", x1: left, x2: w - right, y1: y(t), y2: y(t) }, svg); el("text", { class: "cat", x: left - 6, y: y(t) + 4, "text-anchor": "end" }, svg, tf(t)); });
    if (s.xt) {
      const m = s.xt.length - 1, used = [], box = (i) => { const tw = width(s.xt[i][1], 11), a = x(s.xt[i][0]) - (i === m ? tw : i ? tw / 2 : 0); return [a - 5, a + tw + 5]; };
      [0, m].concat(s.xt.map((_, i) => i).slice(1, m)).forEach((i) => { const b = box(i); if (used.some((u) => u[0] < b[1] && u[1] > b[0])) return; used.push(b); el("text", { class: "cat", x: b[0] + 5, y: h - 5 }, svg, s.xt[i][1]); });
    }
    if (s.xl) { el("text", { class: "cat", x: left + 4, y: h - 5 }, svg, "← " + s.xl[0]); el("text", { class: "cat", x: w - right, y: h - 5, "text-anchor": "end" }, svg, s.xl[1] + " →"); }
    if (s.ref) refLine(svg, y(s.ref[0]), left, w - right, s.ref[1], false, s.series.map((q) => q[1].map((p) => [x(p[0]), y(p[1])])).concat(s.mark ? [[[x(s.mark[0]) + 8, y(s.mark[1]) + 13], [x(s.mark[0]) + 12 + width(s.mark[2], 12, 700), y(s.mark[1]) + 13]]] : []));
    const dots = [];
    s.series.forEach((q, k) => {
      const pts = q[1].map((p) => [x(p[0]), y(p[1])]); el("path", { class: "line " + q[2], d: path(pts), pathLength: 1, style: `--i:${k}` }, svg);
      dots.push(el("circle", { class: "dot probe " + q[2], r: 4.5 }, svg));
      if (many) { const g = el("g", { class: "endlab" }, svg), tw = Math.max(...s.series.map((z) => width(z[0], 12))); el("path", { class: "swatch " + q[2], d: `M${w - right - tw - 24},${20 + k * 18}h16` }, g); el("text", { x: w - right - tw, y: 24 + k * 18 }, g, q[0]); }
    });
    if (s.mark) { const g = el("g", { class: "callout" }, svg); el("circle", { class: "dot end c1", cx: x(s.mark[0]), cy: y(s.mark[1]), r: 5 }, g); el("text", { class: "val", x: x(s.mark[0]) + 10, y: y(s.mark[1]) + 18 }, g, s.mark[2]); }
    if (s.dots) s.series.forEach((q) => q[1].forEach((p) => el("circle", { class: "dot " + q[2], cx: x(p[0]), cy: y(p[1]), r: 3.5 }, svg)));
    hover(svg, (px, py) => {
      let b = null; s.series.forEach((q, k) => q[1].forEach((p) => { const d = Math.hypot(x(p[0]) - px, (y(p[1]) - py) * 1.2); if (!b || d < b.d) b = { d, k, p }; }));
      const q = s.series[b.k]; dots[b.k].setAttribute("cx", x(b.p[0])); dots[b.k].setAttribute("cy", y(b.p[1]));
      return { rows: [[q[0] || s.unit || "", f(b.p[1]), q[0] ? q[2] : ""]], head: s.xh ? s.xh.replace("{x}", b.p[0]) : b.p[0] < -0.01 ? "Below the forward price" : b.p[0] > 0.01 ? "Above the forward price" : "At the forward price", x: x(b.p[0]), y: y(b.p[1]), on: [dots[b.k]] };
    });
  };

  T.bridge = function (svg, s, w, h) {
    const f = F[s.f], it = s.steps.map((q) => [q[0], q[1], q[2]]).concat([[s.total[0], s.total[1], 1]]), n = it.length, slot = (w - 8) / n, names = it.map((q) => wrap(q[0], 11, slot - 4)), deep = Math.max(...names.map((r) => r.length));
    const bottom = h - 8 - deep * 13, plus = (q) => (q[1] > 0 && !q[2] && !/s$/.test(s.f) ? "+" : "") + f(q[1]); let run = 0; const from = [], to = [];
    it.forEach((q) => { from.push(q[2] ? 0 : run); run = q[2] ? q[1] : run + q[1]; to.push(run); });
    const lo = Math.min(0, ...from, ...to), hi = Math.max(0, ...from, ...to), low = it.some((q, i) => (q[1] < 0 ? to[i] : from[i]) <= lo + (hi - lo) * 0.02 && q[1] < 0), y = lin(lo, hi, bottom - (lo < 0 || low ? 18 : 0), 20), cw = Math.min(34, slot * 0.55), mid = it.map((_, i) => 4 + slot * (i + 0.5)), nodes = [];
    el("line", { class: "axis", x1: 4, x2: w - 4, y1: y(0), y2: y(0) }, svg);
    it.forEach((q, i) => {
      const a = y(from[i]), b = y(to[i]), up = q[1] >= 0, g = el("g", { class: "slot", style: `--i:${i * 2}` }, svg), t = Math.min(a, b), hh = Math.max(2, Math.abs(a - b)), good = s.flip ? !up : up;
      nodes.push(el("rect", { class: "col " + (q[2] ? "sum" : good ? "on" : "neg") + (up ? "" : " down"), x: mid[i] - cw / 2, y: t, width: cw, height: hh, rx: 3 }, g));
      el("text", { class: "val", x: mid[i], y: up ? t - 6 : t + hh + 14, "text-anchor": "middle" }, g, plus(q));
      if (i < n - 1) el("line", { class: "join", x1: mid[i] + cw / 2, x2: mid[i + 1] - cw / 2, y1: b, y2: b }, svg);
      lines(svg, names[i], mid[i], bottom + 15, { class: "cat", "text-anchor": "middle" });
    });
    hover(svg, (px) => { const i = nearest(mid, px); return { rows: [[it[i][0], plus(it[i])]], x: mid[i], y: Math.min(y(from[i]), y(to[i])), on: [nodes[i]] }; });
  };

  T.dots = function (svg, s, w, h) {                  /* pts: name, across, up, label, color; one more point to compare with */
    const f = F[s.f], fx = F[s.fx], pts = s.pts.concat(s.bench ? [[s.bench[0], s.bench[1], s.bench[2], s.bench[0], "bench"]] : []), xs = pts.map((p) => p[1]), ys = pts.map((p) => p[2]), px0 = (Math.max(...xs) - Math.min(...xs)) * 0.05, py0 = (Math.max(...ys) - Math.min(...ys)) * 0.08;
    const lo = Math.min(...ys) - py0, hi = Math.max(...ys) + py0, tk = ticks(Math.max(0, lo), hi, 3), tf = tickF(s.f, tk), left = Math.max(...tk.map((t) => width(tf(t), 11))) + 10, x = lin(Math.min(...xs) - px0, Math.max(...xs) + px0, left, w - 10), y = lin(lo, hi, h - 38, 12);
    yTicks(svg, y, tk, tf, left, w - 8);
    const across = ticks(Math.min(...xs) - px0, Math.max(...xs) + px0, w < 430 ? 3 : 5), xf = tickF(s.fx, across);
    across.forEach((t) => el("text", { class: "cat", x: x(t), y: h - 21, "text-anchor": "middle" }, svg, xf(t)));
    el("text", { class: "cat name", x: (left + w) / 2, y: h - 4, "text-anchor": "middle" }, svg, s.xn);
    if (s.ref) { const g = el("g", { class: "ref" }, svg); el("line", { x1: x(s.ref[2]), x2: w - 8, y1: y(s.ref[0]), y2: y(s.ref[0]) }, g); }   /* named in the caption */
    const nodes = pts.map((p, i) => el("circle", { class: "dot " + (p[4] || (p[3] ? "c1" : "cx")), cx: x(p[1]), cy: y(p[2]), r: p[3] ? 6 : 4.5, style: `--i:${(i * 14) / pts.length}` }, svg));
    const put = []; pts.forEach((p) => {
      if (!p[3]) return; const tw = width(p[3], 11, 700), cx = x(p[1]), cy = y(p[2]), box = (q) => (q[2] === "end" ? [q[0] - tw, q[0]] : q[2] === "middle" ? [q[0] - tw / 2, q[0] + tw / 2] : [q[0], q[0] + tw]);
      const free = (q) => { const b = box(q); return b[0] > left && b[1] < w - 4 && q[1] > 10 && q[1] < h - 42 && !(s.ref && b[1] > x(s.ref[2]) && y(s.ref[0]) > q[1] - 13 && y(s.ref[0]) < q[1] + 5) && !pts.some((o) => o !== p && x(o[1]) > b[0] - 6 && x(o[1]) < b[1] + 6 && y(o[2]) > q[1] - 15 && y(o[2]) < q[1] + 6) && !put.some((o) => o[0] < b[1] && o[1] > b[0] && Math.abs(o[2] - q[1]) < 13); };
      const at = [[cx + 10, cy + 4, "start"], [cx - 10, cy + 4, "end"], [cx, cy - 11, "middle"], [cx, cy + 19, "middle"], [cx + 8, cy - 9, "start"], [cx - 8, cy - 9, "end"], [cx + 8, cy + 16, "start"], [cx - 8, cy + 16, "end"]], far = [30, 40, 50, 60, 70].flatMap((d) => [d, -d]).flatMap((d) => [0, 24, -24, 40, -40].map((e) => [cx + e, cy + d + 4, "middle"]));
      const q = at.find(free) || far.find(free) || at[2], b = box(q); put.push([b[0], b[1], q[1]]);
      if (Math.abs(q[1] - cy) > 20) el("path", { class: "lead", d: `M${cx},${cy + (q[1] > cy ? 8 : -8)}L${Math.max(b[0] + 6, Math.min(b[1] - 6, cx))},${q[1] > cy ? q[1] - 11 : q[1] + 4}` }, svg);
      el("text", { class: "val small", x: q[0], y: q[1], "text-anchor": q[2] }, svg, p[3]);
    });
    hover(svg, (px, py) => { let k = 0, d = 1e9; pts.forEach((p, i) => { const q = Math.hypot(x(p[1]) - px, y(p[2]) - py); if (q < d) { d = q; k = i; } }); const p = pts[k]; return { head: p[0], rows: [[s.yn, f(p[2])], [s.xn.toLowerCase(), fx(p[1])]], x: x(p[1]), y: y(p[2]), on: [nodes[k]] }; });
  };

  /* ---------- the words a screen reader gets ---------- */
  function say(s) {
    const f = F[s.f], c = s.cap.replace(/[.;]$/, "");
    if (s.type === "columns") return `${c}: ` + s.items.map((i) => `${i[0]} ${f(i[1])}`).join(", ") + (s.ref ? `. ${s.ref[1]}.` : ".");
    if (s.type === "bars") return `${c}: ` + s.rows.map((r) => `${r[0]} ${f(r[1])}` + (r[3] ? ` (${s.limit.toLowerCase()} ${f(r[3])})` : "")).join(", ") + ".";
    if (s.type === "ranges") return `${c}: ` + s.rows.map((r) => `${r[0]} ${f(r[1])} to ${f(r[2])}`).join(", ") + `. ${s.ref[1]}.`;
    if (s.type === "pairs" || s.type === "stack") return `${c}: ` + s.cats.map((k, i) => `${k} ` + s.series.map((q) => `${q[0].toLowerCase()} ${f(q[1][i] || 0)}`).join(", ")).join("; ") + ".";
    if (s.type === "bridge") return `${c}: ` + s.steps.concat([s.total]).map((q) => `${q[0]} ${f(q[1])}`).join(", ") + ".";
    if (s.type === "lines") return `${c}: ` + s.series.map((q) => `${q[0]} from ${f(q[1][0])} to ${f(q[1][q[1].length - 1])}`).join("; ") + (s.ref ? `. ${s.ref[1]}.` : ".");
    if (s.type === "xy") return `${c}: ` + s.series.map((q) => `${q[0]} from ${f(q[1][0][1])} to ${f(q[1][q[1].length - 1][1])}`.trim()).join("; ") + ".";
    return `${c}: ${s.pts.length} points; ` + s.pts.filter((p) => p[3]).concat(s.bench ? [[s.bench[0], s.bench[1], s.bench[2], s.bench[0]]] : []).map((p) => `${p[3]} ${f(p[2])} ${s.yn}, ${s.xn.toLowerCase()} ${F[s.fx](p[1])}`).join("; ") + (s.ref ? `. ${s.ref[1]}.` : ".");
  }

  /* ---------- putting a chart on the page ---------- */
  const seen = "IntersectionObserver" in window && !still.matches ? new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("run"); seen.unobserve(e.target); } }), { threshold: 0.35 }) : null;
  function plot(host, spec) {
    let last = 0;
    const draw = () => {
      const w = Math.round(host.clientWidth), h = Math.round(host.clientHeight); if (!w || !h || w === last) return;
      const again = last > 0; last = w; host.textContent = "";
      const svg = el("svg", { class: "plot" + (again ? " run flat" : ""), width: w, height: h, role: "img", "aria-label": say(spec) }, host);
      T[spec.type](svg, spec, w, h);
      if (!again) { if (seen) seen.observe(svg); else svg.classList.add("run", "flat"); }
    };
    draw(); new ResizeObserver(draw).observe(host);
  }
  window.addEventListener("beforeprint", () => document.querySelectorAll(".plot").forEach((p) => p.classList.add("run", "flat")));

  window.Charts = { plot, el, F, X, lin, ticks, path, width, showTip, hideTip, endLabels, still, say };

  document.querySelectorAll("[data-chart-key]").forEach((fig) => {
    const src = document.getElementById(fig.dataset.chartFrom); if (!src) return;
    const spec = JSON.parse(src.textContent)[fig.dataset.chartKey], host = fig.querySelector(".plot-host"); if (!spec || !host) return;
    plot(host, spec);
    const card = fig.closest(".project-card, .code-card"), link = card && card.querySelector("h3 a, h4 a");
    if (link) host.addEventListener("click", () => link.click());
  });
})();
