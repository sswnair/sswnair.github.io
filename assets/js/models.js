/* The last steps of three Excel models, so a visitor can change an input. Tested against the workbooks' own tables. */
(function (root) {
  "use strict";
  const M = {
    /* Electronic Arts: debt and forecasts stay as in the model; the owners' cash covers any change in price */
    ea(p, q) {
      const c = p.cases[q.case], out = Math.max(0, c.ebitda * q.multiple - c.debt), paid = p.equity + (q.price - p.price) * p.shares, times = out / paid;
      return { paid, out, times, value: Math.pow(times, 1 / p.years) - 1, most: p.price + (out / Math.pow(1.2, p.years) - p.equity) / p.shares };
    },
    /* Apple: ten years of cash flow at mid-year, then growth paid for by reinvestment */
    apple(p, q) {
      const c = p.cases[q.case], w = 1 + q.wacc, g = q.growth, n = p.t.length - 1;
      let ten = 0; c.fcf.forEach((v, i) => { ten += (v * p.part[i]) / Math.pow(w, p.t[i]); });
      const after = (((c.op * (1 + g) * (1 - g / c.back)) / (q.wacc - g)) * Math.pow(w, 0.5)) / Math.pow(w, p.t[n] + 0.5);
      return { value: (ten + after + p.net) / p.shares, after: after / (ten + after) };
    },
    /* Verizon: Moody's leverage in 2028; cash lost with the earnings counts as debt for two years, after tax */
    verizon(p, q) {
      const cash = 2 * p.ebitda * (1 - p.tax), value = (p.debt + q.extra + q.fall * cash) / (p.ebitda * (1 - q.fall) + p.add);
      return { value, room: (p.limit * (p.ebitda + p.add) - p.debt - q.extra) / (p.ebitda * p.limit + cash) };
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = M; else root.Models = M;
})(this);
