"""Put the latest runs of the code projects on the site.

The workflow in .github/workflows/live.yml runs the projects every weekday
and then this script:

    python live/refresh.py OUTDIR

OUTDIR holds one folder per project with that run's outputs. For each
project whose outputs are complete, the script copies the report and the
figures into the site, keeps the run's summary in code/live/, and rewrites
the parts of the pages marked

    <!-- live:NAME -->...<!-- /live:NAME -->

Then it fills the home page's opening charts, the strip of latest results
and the small charts on the project cards from those summaries.

A project whose outputs are missing or don't look right is left as it was,
so the site keeps showing its last good run. code/live/status.json keeps
the day each project last reached the site, and

    python live/refresh.py --check [NAME=OUTCOME ...]

says how each project stands, with the workflow's step outcomes if given,
and exits with code 1 when one has gone more than three weekdays without an
update. A source that is down for a day or two doesn't fail the job.
"""

from __future__ import annotations

import csv
import datetime as dt
import html
import json
import math
import os
import pathlib
import re
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
STATUS = ROOT / "code" / "live" / "status.json"
STALE_WEEKDAYS = 3
WORDS = ("none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine")


# ---------------------------------------------------------------------------
# Formatting
# ---------------------------------------------------------------------------


def day(iso: str) -> str:
    """'2026-12-03' is 'December 3, 2026'."""
    d = dt.date.fromisoformat(iso[:10])
    return f"{d:%B} {d.day}, {d.year}"


def esc(text) -> str:
    return html.escape(str(text), quote=True)


def minus(text: str) -> str:
    return text.replace("-", "−")


def words(n: int) -> str:
    return WORDS[n] if 0 <= n < len(WORDS) else str(n)


def eur_m(value: float) -> str:
    return f"€{abs(value) / 1e6:,.2f}m"


def pct(value: float, digits: int = 2) -> str:
    return f"{value * 100:.{digits}f}%"


def bp(value: float) -> str:
    return minus(f"{value:+.1f}bp")


def issuer(name: str) -> str:
    """Issuer keys are upper case. Show them the way people write them."""
    special = {"NVIDIA": "NVIDIA", "AMAZON COM INC": "Amazon", "ALPHABET INC": "Alphabet", "META PLATFORMS": "Meta Platforms"}
    if name in special:
        return special[name]
    parts = [w if len(w) <= 3 and w not in {"INC", "CORP"} else w.capitalize() for w in name.split()]
    return " ".join(p for p in parts if p not in {"INC", "CORP", "CORPORATION", "PLC", "LTD"}).strip() or name


# ---------------------------------------------------------------------------
# Page blocks
# ---------------------------------------------------------------------------


def replace_block(page: str, name: str, content: str) -> str:
    """Swap what sits between <!-- live:name --> and <!-- /live:name -->."""
    pattern = re.compile(rf"(<!-- live:{re.escape(name)} -->)(.*?)(<!-- /live:{re.escape(name)} -->)", re.S)
    if len(pattern.findall(page)) != 1:
        raise ValueError(f"the page needs exactly one live:{name} block")
    return pattern.sub(lambda m: m.group(1) + content + m.group(3), page)


def metric(value: str, label: str, note: str) -> str:
    return (
        '\n    <div class="case-metric">\n'
        f"      <strong>{esc(value)}</strong>\n      <span>{esc(label)}</span>\n      <em>{esc(note)}</em>\n"
        "    </div>\n"
    )


def card_metric(value: str, label: str) -> str:
    return f'<div class="card-metric"><strong>{esc(value)}</strong><span>{esc(label)}</span></div>'


def gallery_button(n: int, src: str, alt: str) -> str:
    return (
        f'\n    <button class="gallery-button" type="button" data-lightbox-src="{src}" data-lightbox-alt="{esc(alt)}">\n'
        f'      <img src="{src}" alt="{esc(alt)}" loading="lazy">\n'
        f"      <span>{n:02d} &nbsp; {esc(alt)}. View full size</span>\n"
        "    </button>\n"
    )


# ---------------------------------------------------------------------------
# Euro curve and rate risk
# ---------------------------------------------------------------------------


def euro_curve(out: pathlib.Path) -> dict[str, dict[str, str]]:
    """The blocks for the euro curve page and its card, and the files to copy."""
    s = json.loads((out / "summary.json").read_text())
    m = s["market"]
    if not s["bonds"] or not m:
        raise ValueError("the run has no priced bonds")
    reports = sorted(out.glob("rate_risk_*.html"))
    figures = {name: out / "figures" / f"{name}.svg" for name in ("spreads", "curve", "shocks")}
    missing = [str(p) for p in (*figures.values(),) if not p.exists()]
    if len(reports) != 1 or missing:
        raise ValueError(f"the run is missing its report or figures: {missing or 'report'}")

    n, held, valued = s["bonds"], s["holdings_date"], s["valuation_date"]
    version = held.replace("-", "")
    scenarios = {x["name"]: x for x in s["scenarios"]}
    up, down, worst = scenarios["parallel up"], scenarios["parallel down"], scenarios[s["worst"]]
    size = s["shock_sizes_bp"]["parallel"]
    lo, hi = m["spread_min_bp"], m["spread_max_bp"]
    widest = max(abs(lo), abs(hi))
    checks = {c["name"]: c for c in s["checks"]}
    gap = m["curve_market_value"] - m["quoted_market_value"]
    worst_label = f"Rates up {size:g}bp" if s["worst"] == "parallel up" else worst["label"]

    metrics = (
        metric(eur_m(s["market_value"]), "Market value", f"{n} German government bonds")
        + "\n"
        + metric(f"€{s['dv01']:,.0f}", "DV01", "Per basis point")
        + "\n"
        + metric(minus(f"{lo:.1f}") + " to " + minus(f"{hi:+.1f}") + "bp", "Spread to the curve", f"Every bond, {day(held)}")
        + "\n"
        + metric(f"({abs(worst['pnl_pct']) * 100:.1f}%)", worst_label, "Worst of the six shocks")
        + "  "
    )

    label = f"The curve prices all {n} bonds within {math.ceil(widest)}bp" if widest <= 10 else f"Spreads to the curve reach {widest:.0f}bp"
    curve_day = "the same day" if valued == held else f"{day(valued)}, the latest it had published"
    p1 = (
        f"The fund's holdings for {day(held)}, as iShares published them: {n} German government bonds, "
        f"{eur_m(s['nominal'])} nominal, worth {eur_m(s['market_value'])}. Priced off the ECB's AAA curve for {curve_day}, "
        f"the bonds come to €{abs(gap):,.0f} {'less' if gap < 0 else 'more'} than at the fund's own prices. "
        f"Bond by bond, the spreads to the curve run from {bp(lo)} to {bp(hi)}."
    )
    pairs, richer = m["twin_pairs"], m["twins_green_richer"]
    if pairs:
        if richer == 0:
            p1 += f" In none of the {words(pairs)} green twin pairs does the green bond trade richer than its conventional twin."
        elif richer == pairs:
            p1 += f" In all {words(pairs)} green twin pairs, the green bond trades richer than its conventional twin."
        else:
            p1 += f" In {words(richer)} of the {words(pairs)} green twin pairs, the green bond trades richer than its conventional twin."
    accrued_ok = checks.get("Accrued interest matches the holdings file", {}).get("status") == "ok"
    duration_ok = checks.get("Durations match the holdings file", {}).get("status") == "ok"
    long_first = m["long_first_coupons"]
    if accrued_ok:
        p2 = f"The accrued interest inside iShares' market values matches the model to within {m['accrued_gap_max']:.3f} per 100 on every bond"
        p2 += f", including {long_first} new issues with a long first coupon still to come," if long_first else ","
    else:
        p2 = f"The accrued interest inside iShares' market values is up to {m['accrued_gap_max']:.3f} per 100 from the model's,"
    if duration_ok:
        p2 += f" and the fund's published durations match to {m['duration_gap_mean']:.3f} years on average."
    else:
        p2 += f" and the fund's published durations are {m['duration_gap_mean']:.3f} years from the model's on average."
    p2 += (
        f" With the spreads held fixed, a {size:g}bp rise in rates costs {eur_m(up['pnl'])}, "
        f"{abs(up['pnl_pct']) * 100:.1f}% of the fund, while the same fall gains {eur_m(down['pnl'])}."
    )
    verdict = (
        f'\n            <span class="verdict-label caution">{esc(label)}</span>\n'
        "            <h2>What the latest data shows</h2>\n"
        f"            <p>{esc(p1)}</p><p>{esc(p2)}</p>\n          "
    )

    src = {name: f"../assets/code/euro-curve-risk-{name}.svg?v={version}" for name in figures}
    gallery = (
        gallery_button(1, src["spreads"], "Spread of each bond to the ECB’s AAA curve, by years to maturity".replace("’", "'"))
        + gallery_button(2, src["curve"], f"The AAA zero curve on {day(valued)} and a year earlier")
        + gallery_button(3, src["shocks"], "The six rate shocks, full revaluation against the key-rate estimate")
        + "  "
    )
    pill = f'<span class="verdict-pill caution">A {size:g}bp rise costs the fund {abs(up["pnl_pct"]) * 100:.1f}%</span>'
    card = (
        "\n              "
        + card_metric(f"€{s['dv01'] / 1000:,.0f}k", "DV01 per basis point")
        + "\n              "
        + card_metric(f"{s['duration']:.2f}", "Duration, zero curve")
        + "\n              "
        + card_metric(f"(€{abs(up['pnl']) / 1e6:,.1f}m)", f"Rates up {size:g}bp")
        + "\n            "
    )
    return {
        "page": {
            "ecr-asof": f"<span>Holdings for {day(held)}</span>",
            "ecr-metrics": metrics,
            "ecr-verdict": verdict,
            "ecr-gallery": gallery,
            "ecr-lightbox": f'<img src="{src["spreads"]}" alt="" data-lightbox-image>',
            "ecr-report": f'<li><a href="reports/euro-curve-risk.html" target="_blank" rel="noopener">Report for {day(held)}</a></li>',
        },
        "index": {"ecr-card-pill": pill, "ecr-card-metrics": card},
        "copy": {
            reports[0]: ROOT / "code" / "reports" / "euro-curve-risk.html",
            **{p: ROOT / "assets" / "code" / f"euro-curve-risk-{name}.svg" for name, p in figures.items()},
        },
        "summary": s,
    }


# ---------------------------------------------------------------------------
# UCITS limit monitor
# ---------------------------------------------------------------------------

UCITS_FUNDS = ("CNDX", "IUIT")
UCITS_SHORT = {"CNDX": "the NASDAQ 100 fund", "IUIT": "the technology fund"}


def ucits(out: pathlib.Path) -> dict[str, dict[str, str]]:
    """The blocks for the UCITS page and its card, and the files to copy."""
    runs = {}
    for ticker in UCITS_FUNDS:
        summaries = sorted(out.glob(f"{ticker}_*_summary.json"))
        reports = sorted(out.glob(f"{ticker}_*_report.html"))
        if not summaries or not reports:
            raise ValueError(f"no run for {ticker}")
        s = json.loads(summaries[-1].read_text())
        if "limits" not in s or "var" not in s:
            raise ValueError(f"the {ticker} run has no {'limits' if 'limits' not in s else 'VaR'} results")
        runs[ticker] = (s, reports[-1])
    figures = {
        "issuers": out / "figures" / "IUIT-issuers.svg",
        "backtest": out / "figures" / "CNDX-backtest.svg",
    }
    missing = [str(p) for p in figures.values() if not p.exists()]
    if missing:
        raise ValueError(f"missing figures: {', '.join(missing)}")

    c, i = runs["CNDX"][0], runs["IUIT"][0]
    held = c["limits"]["as_of"]
    navs = c["var"]["as_of"]
    version = max(held, navs).replace("-", "")
    c_top, i_top = c["limits"]["top_issuers"][0], i["limits"]["top_issuers"][0]
    cv, iv = c["var"], i["var"]

    def limit_note(top: dict, limits: dict) -> str:
        if limits["exceptional_limit"] and top["limit"] == limits["exceptional_limit"]:
            return f"{issuer(top['issuer'])}, allowed up to {top['limit'] * 100:g}%"
        return f"{issuer(top['issuer'])}, limit {top['limit'] * 100:g}%"

    metrics = (
        metric(pct(c_top["weight"]), "Largest issuer, CNDX", limit_note(c_top, c["limits"]))
        + "\n"
        + metric(pct(i_top["weight"]), "Largest issuer, IUIT", limit_note(i_top, i["limits"]))
        + "\n"
        + metric(f"{cv['limit_value']:.2f}x", "Relative VaR, CNDX", "Limit 2.00x")
        + "\n"
        + metric(str(cv["exceptions"]), "VaR exceptions, CNDX", f"250 days, {cv['zone']} zone")
        + "  "
    )

    breaches = [(t, s) for t, s in (("CNDX", c), ("IUIT", i)) if s["limits"]["status"] == "breach"]
    if breaches:
        label = f"{breaches[0][0]} breaches a diversification limit"
        tone = "negative"
    elif any(s["var"]["notify"] for s in (c, i)):
        label = "Limits pass, but the VaR backtest needs reporting"
        tone = "caution"
    else:
        label = "Both funds pass every check"
        tone = "positive"

    p1 = f"On {day(held)}, the iShares NASDAQ 100 UCITS ETF "
    if c["limits"]["status"] == "ok":
        p1 += (
            f"passes every diversification limit. Its largest issuer is {issuer(c_top['issuer'])} at {pct(c_top['weight'])}, "
            f"against {c_top['limit'] * 100:g}% for an index tracker."
        )
    else:
        p1 += f"breaches {len([x for x in c['limits']['issues'] if x['status'] == 'breach'])} diversification limits."
    top3 = i["limits"]["top_issuers"][:3]
    listed = ", ".join(f"{pct(t['weight'])} in {issuer(t['issuer'])}" for t in top3[:-1]) + f" and {pct(top3[-1]['weight'])} in {issuer(top3[-1]['issuer'])}"
    p1 += f" The S&P 500 Information Technology fund holds {listed}."
    over_10 = sum(1 for t in i["limits"]["top_issuers"] if t["weight"] > 0.10)
    base = i["limits"]["single_issuer_limit"]
    if i_top["weight"] > base and i["limits"]["exceptional_limit"]:
        p1 += (
            f" {'All three are' if over_10 >= 3 else 'That is'} above the 10% a standard UCITS may hold in one issuer, and "
            f"{issuer(i_top['issuer'])} is above the {base * 100:g}% limit for index trackers too. The fund passes because its index "
            f"caps one company at {i['limits']['exceptional_limit'] * 100:g}%, which Article 53(2) allows."
        )
    elif i["limits"]["status"] == "ok":
        p1 += f" Each is within the {base * 100:g}% limit for index trackers."

    reported = [t for t, s in (("CNDX", c), ("IUIT", i)) if s["var"]["notify"]]
    ratio_c, ratio_i = f"{cv['limit_value']:.2f}x", f"{iv['limit_value']:.2f}x"
    ratios = f"so both funds come in at {ratio_c}" if ratio_c == ratio_i else f"so the funds come in at {ratio_c} and {ratio_i}"
    p2 = (
        "Global exposure uses the relative approach, against each fund's benchmark. A tracker's VaR is its index's VaR, "
        f"{ratios}, inside the 2x limit. In the backtest over the 250 days to {day(navs)}, the NAV fell "
        f"by more than that morning's one-day VaR on {cv['exceptions']} days for {UCITS_SHORT['CNDX']} and "
        f"{iv['exceptions']} for {UCITS_SHORT['IUIT']}, against about 2.5 expected."
    )
    if len(reported) == 2:
        p2 += " Above four, the results have to be reported and the model reviewed, for both funds."
    elif reported:
        p2 += f" Above four, the results have to be reported and the model reviewed, as they are for {UCITS_SHORT[reported[0]]}."
    verdict = (
        f'\n            <span class="verdict-label {tone}">{esc(label)}</span>\n'
        "            <h2>What the latest data shows</h2>\n"
        f"            <p>{esc(p1)}</p><p>{esc(p2)}</p>\n          "
    )

    src = {
        "issuers": f"../assets/code/ucits-limit-monitor-issuers.svg?v={version}",
        "backtest": f"../assets/code/ucits-limit-monitor-backtest.svg?v={version}",
    }
    gallery = (
        gallery_button(1, src["issuers"], f"The technology fund's largest issuers against its limits, {day(held)}")
        + gallery_button(2, src["backtest"], f"VaR backtest for the NASDAQ 100 fund, the 250 days to {day(navs)}")
        + "  "
    )
    pill_tone = "positive" if tone == "positive" else "caution"
    pill_text = f"{issuer(i_top['issuer'])} is {pct(i_top['weight'], 1)} of the technology fund"
    pill = f'<span class="verdict-pill {pill_tone}">{esc(pill_text)}</span>'
    card = (
        "\n              "
        + card_metric(pct(c_top["weight"]), f"Largest issuer, CNDX, limit {c_top['limit'] * 100:g}%")
        + "\n              "
        + card_metric(pct(i_top["weight"]), f"Largest issuer, IUIT, limit {i_top['limit'] * 100:g}%")
        + "\n              "
        + card_metric(str(cv["exceptions"]), "VaR exceptions in 250 days")
        + "\n            "
    )
    return {
        "page": {
            "ucits-asof": f"<span>Holdings and NAVs for {day(held)}</span>" if held == navs else f"<span>Holdings for {day(held)}, NAVs to {day(navs)}</span>",
            "ucits-metrics": metrics,
            "ucits-verdict": verdict,
            "ucits-gallery": gallery,
            "ucits-lightbox": f'<img src="{src["issuers"]}" alt="" data-lightbox-image>',
            "ucits-reports": (
                '<li><a href="reports/ucits-limit-monitor.html" target="_blank" rel="noopener">Report: NASDAQ 100 fund</a></li>\n'
                '    <li><a href="reports/ucits-limit-monitor-iuit.html" target="_blank" rel="noopener">Report: technology fund</a></li>'
            ),
        },
        "index": {"ucits-card-pill": pill, "ucits-card-metrics": card},
        "copy": {
            runs["CNDX"][1]: ROOT / "code" / "reports" / "ucits-limit-monitor.html",
            runs["IUIT"][1]: ROOT / "code" / "reports" / "ucits-limit-monitor-iuit.html",
            figures["issuers"]: ROOT / "assets" / "code" / "ucits-limit-monitor-issuers.svg",
            figures["backtest"]: ROOT / "assets" / "code" / "ucits-limit-monitor-backtest.svg",
        },
        "summary": {"CNDX": c, "IUIT": i},
    }


# ---------------------------------------------------------------------------
# Putting it together
# ---------------------------------------------------------------------------

# ---------------------------------------------------------------------------
# Private credit valuation
# ---------------------------------------------------------------------------


def usd_m(value: float) -> str:
    """-181251354.5 is '($181.3m)', 17384437.9 is '$17.4m'."""
    text = f"${abs(value) / 1e6:,.1f}m"
    return f"({text})" if value < 0 else text


def private_credit(out: pathlib.Path) -> dict[str, dict[str, str]]:
    """The blocks for the private credit page and its card, and the files to copy."""
    s = json.loads((out / "summary.json").read_text())
    if not s["loans"] or not s["quarters"]:
        raise ValueError("the run has no loans or no backtest")
    report = out / "report.html"
    figures = {name: out / "figures" / f"{name}.svg" for name in ("live", "quarters")}
    missing = [str(p) for p in (report, *figures.values()) if not p.exists()]
    if missing:
        raise ValueError(f"the run is missing {', '.join(missing)}")

    held, priced = s["schedule_date"], s["market_date"]
    version = priced.replace("-", "")
    n, quarters, beta = s["loans"], s["quarters"], s["beta"]
    change, share = s["change_usd"], s["change_per_share"]
    gap = s["market_price"] - s["reported_price"]
    side = "below" if gap < 0 else "above"

    metrics = (
        metric(f"{s['reported_price']:.2f}", "Reported mark", f"{n} loans, {day(held)}")
        + "\n"
        + metric(f"{s['market_price']:.2f}", "At public spreads", day(priced))
        + "\n"
        + metric(usd_m(change), "Against the reported marks", f"${abs(share):.2f} a BXSL share")
        + "\n"
        + metric(f"{beta:.0%}", "Spread moves in BXSL's marks", f"Fitted over {words(quarters)} quarters")
        + "  "
    )
    label = f"Public spreads put the loans {abs(gap):.2f} points {side} BXSL's marks"
    spread_move = "takes off" if s["spread_usd"] < 0 else "adds"
    carry_move = "adds" if s["carry_usd"] >= 0 else "takes off"
    p1 = (
        f"BXSL reported its {n} performing first lien loans at {s['reported_price']:.2f}% of par on {day(held)}. "
        f"Re-marked to {day(priced)}, with each discount margin moving one for one with the ICE BofA single-B spread, "
        f"they would be at {s['market_price']:.2f}: ${abs(change) / 1e6:,.1f}m {'less' if change < 0 else 'more'}, "
        f"or ${abs(share):.2f} a BXSL share. The spread move {spread_move} ${abs(s['spread_usd']) / 1e6:,.1f}m "
        f"and pull to par {carry_move} ${abs(s['carry_usd']) / 1e6:,.1f}m."
    )
    p2 = (
        f"BXSL's own marks have not moved that way. Over {words(quarters)} quarters they passed on {beta:.0%} "
        f"of the spread's moves: re-marking with the full move missed BXSL's next marks by {s['error_full']:.2f} "
        f"points a loan, while assuming no change missed by {s['error_flat']:.2f}. The median loan's mark did not "
        f"change in {words(s['median_unchanged'])} of the {words(quarters)} quarters, and loan-specific markdowns "
        f"came to ${abs(s['loan_specific_usd']) / 1e6:,.0f}m."
    )
    kind = "caution" if abs(gap) >= 1 else "neutral"
    verdict = (
        f'\n            <span class="verdict-label {kind}">{esc(label)}</span>\n'
        "            <h2>What the latest data shows</h2>\n"
        f"            <p>{esc(p1)}</p><p>{esc(p2)}</p>\n          "
    )
    src = {name: f"../assets/code/private-credit-valuation-{name}.svg?v={version}" for name in figures}
    gallery = (
        gallery_button(1, src["live"], f"BXSL's performing first lien loans since {day(held)}, at public spreads and as BXSL has marked")
        + gallery_button(2, src["quarters"], "Each quarter's change in BXSL's marks against the change at public spreads")
        + "  "
    )
    pill = f'<span class="verdict-pill {kind}">Public spreads put the loans ${abs(change) / 1e6:,.0f}m {side} BXSL&#x27;s marks</span>'
    card = (
        "\n              "
        + card_metric(f"{s['market_price']:.2f}", f"At public spreads, reported {s['reported_price']:.2f}")
        + "\n              "
        + card_metric(usd_m(change), "Against BXSL's marks")
        + "\n              "
        + card_metric(f"{beta:.0%}", "Spread moves in BXSL's marks")
        + "\n            "
    )
    return {
        "page": {
            "pcv-asof": f"<span>Loans as of {day(held)}, market to {day(priced)}</span>",
            "pcv-metrics": metrics,
            "pcv-verdict": verdict,
            "pcv-gallery": gallery,
            "pcv-lightbox": f'<img src="{src["live"]}" alt="" data-lightbox-image>',
            "pcv-report": f'<li><a href="reports/private-credit-valuation.html" target="_blank" rel="noopener">Report for {day(priced)}</a></li>',
        },
        "index": {"pcv-card-pill": pill, "pcv-card-metrics": card},
        "copy": {
            report: ROOT / "code" / "reports" / "private-credit-valuation.html",
            **{p: ROOT / "assets" / "code" / f"private-credit-valuation-{name}.svg" for name, p in figures.items()},
        },
        "summary": s,
    }


# ---------------------------------------------------------------------------
# Portfolio construction backtest
# ---------------------------------------------------------------------------

PBT_LABELS = {"equal_weight": "Equal weight", "min_variance": "Minimum variance", "max_sharpe": "Maximum Sharpe", "risk_parity": "Risk parity", "S&P 500": "S&P 500"}


def signed_pct(value: float) -> str:
    return minus(f"{value * 100:+.1f}%")


def month_year(iso: str) -> str:
    d = dt.date.fromisoformat(iso)
    return f"{d:%B %Y}"


def portfolio_backtest(out: pathlib.Path) -> dict[str, dict[str, str]]:
    """The blocks for the backtest page and its card, and the files to copy."""
    s = json.loads((out / "summary.json").read_text())
    lv = s.get("live")
    if not lv or not s["months"]:
        raise ValueError("the run has no live tracking")
    report = out / "report.html"
    figures = {name: out / "figures" / f"{name}.svg" for name in ("live", "growth", "hindsight")}
    missing = [str(p) for p in (report, *figures.values()) if not p.exists()]
    if missing:
        raise ValueError(f"the run is missing {', '.join(missing)}")

    summary, live_returns = s["summary"], lv["returns"]
    ew, ms, sp = summary["equal_weight"], summary["max_sharpe"], summary["S&P 500"]
    start, end = lv["start"], lv["end"]
    version = end.replace("-", "")
    first, last = month_year(s["first_month"]), month_year(s["last_month"])
    since = {PBT_LABELS[k]: v for k, v in live_returns.items()}
    leader = max((k for k in since if k != "S&P 500"), key=lambda k: since[k])

    metrics = (
        metric(signed_pct(since["Equal weight"]), "Equal weight, live", f"Since {day(start)}")
        + "\n"
        + metric(signed_pct(since["Maximum Sharpe"]), "Maximum Sharpe, live", f"To {day(end)}")
        + "\n"
        + metric(signed_pct(since["S&P 500"]), "S&P 500, live", "Total return, same days")
        + "\n"
        + metric(f"{ew['sharpe']:.2f}", "Sharpe, equal weight", f"Backtest to {last}, S&P 500 {sp['sharpe']:.2f}")
        + "  "
    )
    verdict_label = "Equal weight beat maximum Sharpe" if ew["cagr"] > ms["cagr"] else "Maximum Sharpe beat equal weight"
    p1 = (
        f"Over the {s['months']} months from {first} to {last}, out of sample and after costs, equal weight returned "
        f"{ew['cagr'] * 100:.1f}% a year with a Sharpe ratio of {ew['sharpe']:.2f}, against {sp['cagr'] * 100:.1f}% and "
        f"{sp['sharpe']:.2f} for the S&P 500. Maximum Sharpe, the only strategy that relies on forecasts of returns, returned "
        f"{ms['cagr'] * 100:.1f}% with a Sharpe ratio of {ms['sharpe']:.2f}. At each rebalance it expected a Sharpe ratio of {s['expected_sharpe']:.2f} "
        f"on average, and past returns ranked the next 12 months with a rank correlation of {s['rank_correlation']:.2f}."
    )
    order = sorted((k for k in since if k != "S&P 500"), key=lambda k: -since[k])
    listed = ", ".join(f"{k if k == order[0] else k[0].lower() + k[1:]} {signed_pct(since[k])}" for k in order)
    p2 = (
        f"Since the close on {day(start)} the four portfolios have kept running on new prices. To {day(end)}: {listed}, "
        f"against {signed_pct(since['S&P 500'])} for the S&P 500."
    )
    verdict = (
        f'\n            <span class="verdict-label caution">{esc(verdict_label)}</span>\n'
        "            <h2>What the latest data shows</h2>\n"
        f"            <p>{esc(p1)}</p><p>{esc(p2)}</p>\n          "
    )
    src = {name: f"../assets/code/portfolio-backtest-{name}.svg?v={version}" for name in figures}
    gallery = (
        gallery_button(1, src["live"], f"Return of the four portfolios and the S&P 500 since {day(start)}")
        + gallery_button(2, src["growth"], f"Growth of $1, {first} to {last}, after costs")
        + gallery_button(3, src["hindsight"], "Sharpe ratios out of sample against the same rules with hindsight")
        + "  "
    )
    pill = f'<span class="verdict-pill caution">{esc(verdict_label)}</span>'
    card = (
        "\n              "
        + card_metric(f"{ew['sharpe']:.2f}", "Sharpe, equal weight")
        + "\n              "
        + card_metric(f"{ms['sharpe']:.2f}", "Sharpe, maximum Sharpe")
        + "\n              "
        + card_metric(signed_pct(since[leader]), f"{leader} since {dt.date.fromisoformat(start):%B} {dt.date.fromisoformat(start).day}")
        + "\n            "
    )
    return {
        "page": {
            "pbt-asof": f"<span>Monthly from {first} to {last}, tracked daily since {day(start)}</span>",
            "pbt-metrics": metrics,
            "pbt-verdict": verdict,
            "pbt-gallery": gallery,
            "pbt-lightbox": f'<img src="{src["live"]}" alt="" data-lightbox-image>',
            "pbt-report": f'<li><a href="reports/portfolio-backtest.html" target="_blank" rel="noopener">Report to {day(end)}</a></li>',
        },
        "index": {"pbt-card-pill": pill, "pbt-card-metrics": card},
        "copy": {
            report: ROOT / "code" / "reports" / "portfolio-backtest.html",
            **{p: ROOT / "assets" / "code" / f"portfolio-backtest-{name}.svg" for name, p in figures.items()},
        },
        "summary": s,
    }


# ---------------------------------------------------------------------------
# Global value screener
# ---------------------------------------------------------------------------

GVS_FIGURES = ("growth_us", "growth_europe", "backtest", "quintiles")


def year_month(text: str) -> str:
    """'2015-01' is 'January 2015'."""
    return month_year(text[:7] + "-01")


def growth_words(g: float) -> str:
    """-0.049 is 'shrinking 4.9% a year', 0.031 is 'growing 3.1% a year'."""
    return f"shrinking {abs(g) * 100:.1f}% a year" if g < 0 else f"growing {g * 100:.1f}% a year"


def and_list(items: list[str]) -> str:
    """['A', 'B', 'C'] is 'A, B and C'."""
    return items[0] if len(items) == 1 else ", ".join(items[:-1]) + " and " + items[-1]


def scored_from(s: dict) -> str:
    """How many companies the value screener could score, and on whose figures."""
    others = s.get("from_yahoo", 0)
    if not others:
        return f"{s['scored']:,} from their filed accounts"
    return (f"{s['scored']:,}: {s['scored'] - others:,} from their filed accounts, and {others:,} in Europe from Yahoo Finance's "
            "figures, because their filings can't be used")


def value_screener(out: pathlib.Path) -> dict[str, dict[str, str]]:
    """The blocks for the value screener page and its card, and the files to copy."""
    s = json.loads((out / "summary.json").read_text())
    bt = s.get("backtest")
    if not s["scored"] or not bt or "regions" not in s:
        raise ValueError("the run has no scored companies or no backtest")
    report = out / "report.html"
    figures = {name: out / "figures" / f"{name}.svg" for name in GVS_FIGURES}
    missing = [str(p) for p in (report, *figures.values()) if not p.exists()]
    if missing:
        raise ValueError(f"the run is missing {', '.join(missing)}")

    us, eu = s["regions"]["US"], s["regions"]["Europe"]
    as_of = s["as_of"]
    version = as_of.replace("-", "")
    picks = us["picks"] + eu["picks"]
    first, last = year_month(bt["start"]), year_month(bt["end"])
    since = bt["start"][:4]
    p_ret, i_ret, s_ret = bt["picks_annual"] * 100, bt["index_annual"] * 100, bt["scored_annual"] * 100
    ahead = bt["picks_annual"] >= bt["index_annual"]
    g, delivered = us["median_implied_growth"], us["median_revenue_cagr"]
    ic, ic_t = minus(f"{bt['ic']:.3f}"), minus(f"{bt['ic_t']:.2f}")

    metrics = (
        metric(str(picks), "Picks today", f"{us['picks']} in the S&P 500, {eu['picks']} in Europe")
        + "\n"
        + metric(minus(f"{g * 100:.1f}%") if g is not None else "n/a", "Growth priced into US picks",
                 f"Median, against {delivered * 100:.1f}% delivered" if delivered is not None else "Median")
        + "\n"
        + metric(f"{s['scored']:,}", "Companies scored", f"Of {s['companies']:,} in the three indexes")
        + "\n"
        + metric(f"{p_ret:.1f}%", f"Picks, a year since {since}", f"Index fund {i_ret:.1f}%")
        + "  "
    )
    label = f"The picks {'beat' if ahead else 'trailed'} the index fund since {since}"
    p1 = (
        f"On {day(as_of)}, the screen read {s['companies']:,} companies from the three funds' holdings and could score "
        f"{scored_from(s)}. {us['picks']} US and {eu['picks']} European stocks pass every check: "
        "cheap against their sector peers, sound on the Piotroski, Beneish and accrual tests, and priced for less growth "
        "than they have delivered."
    )
    if g is not None and delivered is not None:
        p1 += (f" For the median US pick outside banks, the price implies free cash flow {growth_words(g)} for ten years, "
               f"against revenue growth of {delivered * 100:.1f}% a year over the last three.")
    us_gaps, eu_gaps = [x["name"] for x in us["largest_gaps"]], [x["name"] for x in eu["largest_gaps"]]
    if us_gaps and eu_gaps:
        p1 += f" The widest gaps between the two are at {and_list(us_gaps)} in the US, and {and_list(eu_gaps)} in Europe."
    p2 = (
        f"From {first} to {last}, stocks picked on each S&P 500 month end with only what was known at the time returned "
        f"{p_ret:.1f}% a year, against {i_ret:.1f}% for the index fund and {s_ret:.1f}% for the average scored company. "
        f"The value score's rank correlation with the next month's return averaged {ic} (t-stat {ic_t})"
    )
    if abs(bt["ic_t"]) < 2:
        p2 += ", so cheapness on its own did not predict returns over these years."
    else:
        p2 += f", so cheaper stocks did {'better' if bt['ic'] > 0 else 'worse'} the next month more often than chance would explain."
    tone = "positive" if ahead else "caution"
    verdict = (
        f'\n            <span class="verdict-label {tone}">{esc(label)}</span>\n'
        "            <h2>What the latest data shows</h2>\n"
        f"            <p>{esc(p1)}</p><p>{esc(p2)}</p>\n          "
    )

    src = {name: f"../assets/code/global-value-screener-{name}.svg?v={version}" for name in figures}
    gallery = (
        gallery_button(1, src["growth_us"], f"Cheap, sound S&P 500 stocks on {day(as_of)}: growth the price asks for against growth delivered")
        + gallery_button(2, src["growth_europe"], "The same for the FTSE 100 and STOXX Europe 600")
        + gallery_button(3, src["backtest"], f"Growth of $1, {first} to {last}: the picks, every scored company and the index fund")
        + gallery_button(4, src["quintiles"], f"Return a year by value score fifth, {first} to {last}")
        + "  "
    )
    pill = f'<span class="verdict-pill neutral">{picks} stocks pass every check</span>'
    card = (
        "\n              "
        + card_metric(str(picks), f"Picks on {dt.date.fromisoformat(as_of):%B} {dt.date.fromisoformat(as_of).day}")
        + "\n              "
        + card_metric(f"{s['scored']:,}", f"Companies scored, of {s['companies']:,}")
        + "\n              "
        + card_metric(f"{p_ret:.1f}%", f"Picks a year since {since}, index {i_ret:.1f}%")
        + "\n            "
    )
    return {
        "page": {
            "gvs-asof": f"<span>Prices of {day(as_of)}, tested from {first} to {last}</span>",
            "gvs-metrics": metrics,
            "gvs-verdict": verdict,
            "gvs-gallery": gallery,
            "gvs-lightbox": f'<img src="{src["growth_us"]}" alt="" data-lightbox-image>',
            "gvs-report": f'<li><a href="reports/global-value-screener.html" target="_blank" rel="noopener">Report for {day(as_of)}</a></li>',
        },
        "index": {"gvs-card-pill": pill, "gvs-card-metrics": card},
        "copy": {
            report: ROOT / "code" / "reports" / "global-value-screener.html",
            **{p: ROOT / "assets" / "code" / f"global-value-screener-{name}.svg" for name, p in figures.items()},
        },
        "summary": s,
    }


SMALL_FIGURES = {"US": "growth_small_us", "UK": "growth_small_uk", "Europe": "growth_small_europe"}
SMALL_INDEXES = {"US": "Russell 2000", "UK": "FTSE SmallCap", "Europe": "MSCI Europe Small Cap"}


def value_screener_small(out: pathlib.Path) -> dict[str, dict[str, str]]:
    """The small cap section of the value screener page, its line on the card, and the files to copy."""
    s = json.loads((out / "summary.json").read_text())
    if not s["scored"] or list(s["regions"]) != list(SMALL_INDEXES):
        raise ValueError("the run has no scored companies or isn't the small cap screen")
    report = out / "report.html"
    figures = {name: out / "figures" / f"{name}.svg" for name in SMALL_FIGURES.values()}
    missing = [str(p) for p in (report, *figures.values()) if not p.exists()]
    if missing:
        raise ValueError(f"the run is missing {', '.join(missing)}")

    as_of, regions, coverage = s["as_of"], s["regions"], s["coverage"]
    version = as_of.replace("-", "")
    picks = {region: r["picks"] for region, r in regions.items()}
    total, us = sum(picks.values()), regions["US"]
    g, delivered = us["median_implied_growth"], us["median_revenue_cagr"]
    metrics = (
        metric(f"{total:,}", "Small cap picks today", f"{picks['US']} US, {picks['UK']} UK, {picks['Europe']} European")
        + "\n"
        + metric(minus(f"{g * 100:.1f}%") if g is not None else "n/a", "Growth priced into US picks",
                 minus(f"Median, against {delivered * 100:.1f}% delivered") if delivered is not None else "Median")
        + "\n"
        + metric(f"{s['scored']:,}", "Companies scored", f"Of {s['companies']:,} in the three indexes")
        + "\n"
        + metric(pct(coverage["Russell 2000"]["weight_scored"], 1), "Of the Russell 2000 scored", "By index weight")
        + "  "
    )
    p1 = (
        f"On {day(as_of)}, the screen read {s['companies']:,} small companies and could score {scored_from(s)}. "
        + and_list([f"{picks[region]} {name}" for region, name in SMALL_INDEXES.items()]) + " stocks pass every check."
    )
    if g is not None and delivered is not None:
        sales = f"revenue growth of {delivered * 100:.1f}% a year" if delivered >= 0 else f"revenue falling {-delivered * 100:.1f}% a year"
        p1 += (f" For the median Russell 2000 pick outside financials, the price implies free cash flow {growth_words(g)} for ten years, "
               f"against {sales} over the last three.")
    gaps = [f"{and_list([x['name'] for x in r['largest_gaps']])} in the {SMALL_INDEXES[region]}" for region, r in regions.items() if r["largest_gaps"]]
    if gaps:
        p1 += " The widest gaps between the two are at " + ("; ".join(gaps[:-1]) + "; and " + gaps[-1] if len(gaps) > 1 else gaps[0]) + "."

    rows = (
        ("Companies", lambda r, c: f"{c['companies']:,}"),
        ("Scored", lambda r, c: f"{c['scored']:,}"),
        ("Index weight scored", lambda r, c: pct(c["weight_scored"], 1)),
        ("Cheap for the sector", lambda r, c: f"{r['cheap']:,}"),
        ("Sound accounts too", lambda r, c: f"{r['sound']:,}"),
        ("Pass every check", lambda r, c: f"{r['picks']:,}"),
    )
    table = (
        '\n              <table class="check-table">\n                <thead><tr><th scope="col">Index</th>'
        + "".join(f'<th scope="col">{esc(name)}</th>' for name in SMALL_INDEXES.values())
        + "</tr></thead>\n                <tbody>\n"
        + "".join(f'                  <tr><th scope="row">{esc(label)}</th>'
                  + "".join(f"<td>{esc(read(regions[region], coverage[name]))}</td>" for region, name in SMALL_INDEXES.items()) + "</tr>\n"
                  for label, read in rows)
        + "                </tbody>\n              </table>\n            "
    )
    src = {name: f"../assets/code/global-value-screener-{name}.svg?v={version}" for name in figures}
    drawn = [(region, name) for region, name in SMALL_FIGURES.items() if figures[name].stat().st_size > 0]
    gallery = "".join(
        gallery_button(n, src[name], f"Cheap, sound {SMALL_INDEXES[region]} stocks on {day(as_of)}: growth the price asks for against growth delivered")
        for n, (region, name) in enumerate(drawn, 1)
    ) + "  "
    return {
        "page": {
            "gvs-small-metrics": metrics,
            "gvs-small-text": f"<p>{esc(p1)}</p>",
            "gvs-small-table": table,
            "gvs-small-gallery": gallery,
            "gvs-small-report": f'<li><a href="reports/global-value-screener-small-caps.html" target="_blank" rel="noopener">Small cap report for {day(as_of)}</a></li>',
        },
        "index": {"gvs-small-card": f"<span>Small caps too: {total} of {s['scored']:,} pass</span>"},
        "copy": {
            report: ROOT / "code" / "reports" / "global-value-screener-small-caps.html",
            **{figures[name]: ROOT / "assets" / "code" / f"global-value-screener-{name}.svg" for _, name in drawn},
        },
        "summary": s,
    }


# ---------------------------------------------------------------------------
# Total portfolio performance and attribution
# ---------------------------------------------------------------------------

PP_FIGURES = ("estimate", "attribution", "private-equity")
PP_WORDS = {4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine", 10: "ten", 11: "eleven", 12: "twelve"}


def usd_bn(value: float, digits: int = 1) -> str:
    """194285377765.9 is '$194.3bn', or '$194.29bn' with digits=2."""
    return f"${value / 1e9:,.{digits}f}bn"


def month_day(iso: str) -> str:
    """'2026-12-21' is 'December 21'."""
    d = dt.date.fromisoformat(iso[:10])
    return f"{d:%B} {d.day}"


def performance(out: pathlib.Path) -> dict[str, dict[str, str]]:
    """The blocks for the performance page and its card, and the files to copy."""
    s = json.loads((out / "summary.json").read_text())
    est, r, pe, bt = s.get("estimate"), s["returns"], s["private_equity"], s["backtest"]
    if not est or r["fund"]["1y"] is None or not bt["quarters"]:
        raise ValueError("the run has no estimate, no returns or no test of the estimate")
    report = out / "report.html"
    figures = {name: out / "figures" / f"{name}.svg" for name in PP_FIGURES}
    missing = [str(p) for p in (report, *figures.values()) if not p.exists()]
    if missing:
        raise ValueError(f"the run is missing {', '.join(missing)}")

    as_of, when, base = s["as_of"], est["date"], est["base"]
    version = when.replace("-", "")
    change, by_class = est["change"], est["by_class"]
    fund1, pass1, fund10, pass10 = r["fund"]["1y"], r["passive"]["1y"], r["fund"]["10y"], r["passive"]["10y"]
    window = s["attribution"]["all"]
    n = window["quarters"]
    n_words = PP_WORDS.get(n, str(n))

    metrics = (
        metric(usd_bn(est["value"]), f"Estimate for {day(when)}", f"{signed_pct(change)} since the {month_day(base)} report")
        + "\n"
        + metric(pct(fund1, 1), "Fund, last year", f"Passive benchmark {pct(pass1, 1)}")
        + "\n"
        + metric(f"{pe['pme']:.2f}", "Private equity PME", f"Against the MSCI ACWI, {pe['pme_start'][:4]} to {pe['pme_end'][:4]}")
        + "\n"
        + metric(pct(pe["weight"], 1), "Private equity's share", f"Target {pct(pe['target'], 0)}, range {pct(pe['low'], 0)} to {pct(pe['high'], 0)}")
        + "  "
    )

    ahead1, ahead10 = fund1 > pass1, fund10 > pass10
    if ahead1 and ahead10:
        label, tone = "Ahead of its passive benchmark over one year and ten", "positive"
    elif ahead10:
        label, tone = "Behind its passive benchmark last year, ahead over ten years", "caution"
    elif ahead1:
        label, tone = "Ahead of its passive benchmark last year, behind over ten years", "caution"
    else:
        label, tone = "Behind its passive benchmark over one year and ten", "negative"

    equity, bonds = by_class.get("Public Equity"), by_class.get("Fixed Income")
    p1 = (
        f"WSIB last reported the Commingled Trust Fund at {usd_bn(est['base_value'])} for {day(base)}. Moving public equity, "
        f"fixed income and cash with index funds, and holding private markets at their last values, the estimate for "
        f"{day(when)} is {usd_bn(est['value'])}, {pct(abs(change), 1)} {'lower' if change < 0 else 'higher'}"
    )
    if equity is not None and bonds is not None:
        p1 += (f": the global equity fund {'fell' if equity < 0 else 'rose'} {pct(abs(equity), 1)} and the bond fund "
               f"{'lost' if bonds < 0 else 'gained'} {pct(abs(bonds), 1)}.")
    else:
        p1 += "."
    month = s.get("latest_month")
    if month and month["date"] > base:
        gap = month["reported"] / month["estimate"] - 1
        p1 += (f" WSIB's own total for {day(month['date'])} was {usd_bn(month['reported'])}, {pct(abs(gap), 2)} "
               f"{'above' if gap > 0 else 'below'} the estimate for that day.")
    quarters = PP_WORDS.get(bt["quarters"], str(bt["quarters"]))
    p1 += f" It is an estimate, not WSIB's figure. Made the same way for each of the last {quarters} quarters, from the report before it, it "
    if bt["max_error"] < 0:
        p1 += f"came in below the return WSIB then reported every time, by {abs(bt['mean_error']) * 100:.2f} points on average."
    elif bt["min_error"] > 0:
        p1 += f"came in above the return WSIB then reported every time, by {bt['mean_error'] * 100:.2f} points on average."
    else:
        p1 += f"missed the return WSIB then reported by {abs(bt['mean_error']) * 100:.2f} points on average."
    private, gap = bt["mean_private"], -bt["mean_error"]
    if gap and private * gap > 0 and abs(private - gap) <= 0.25 * abs(gap):
        p1 += (f" Almost all of that is the private markets it holds flat, whose part of the reported return "
               f"averaged {private * 100:.2f} points a quarter.")
    else:
        p1 += (f" The private markets it holds flat made up {minus(f'{private * 100:.2f}')} points of the reported "
               "return a quarter on average.")

    selection, pe_selection = window["selection"], s["private_equity_selection"]
    p2 = (
        f"In the year to {day(as_of)} the CTF returned {pct(fund1, 1)} against {pct(pass1, 1)} for its passive benchmark, "
        f"and over ten years {pct(fund10, 1)} a year against {pct(pass10, 1)}. Over the {n_words} quarters from "
        f"{day(window['start'])}, returns within the asset classes against their own benchmarks "
        f"{'cost' if selection < 0 else 'added'} {abs(selection) * 100:.1f} points"
    )
    if pe_selection is None:
        p2 += "."
    elif (pe_selection < 0) == (selection < 0):
        p2 += f", {abs(pe_selection) * 100:.1f} of them in private equity."
    else:
        p2 += f"; private equity's part was {minus(f'{pe_selection * 100:+.1f}')}."
    p2 += (
        f" From {day(pe['pme_start'])} to {day(pe['pme_end'])} the private equity program earned an IRR of {pct(pe['irr'], 1)}, "
        f"where the same cash flows in the MSCI ACWI would have earned {pct(pe['acwi_irr'], 1)}: a PME of {pe['pme']:.2f}. "
        f"Private equity is {pct(pe['weight'], 1)} of the fund, against a target of {pct(pe['target'], 0)}."
    )
    verdict = (
        f'\n            <span class="verdict-label {tone}">{esc(label)}</span>\n'
        "            <h2>What the latest data shows</h2>\n"
        f"            <p>{esc(p1)}</p><p>{esc(p2)}</p>\n          "
    )

    src = {name: f"../assets/code/portfolio-performance-{name}.svg?v={version}" for name in figures}
    gallery = (
        gallery_button(1, src["estimate"], f"The fund's estimated value each weekday since {day(base)}, with WSIB's month-end totals")
        + gallery_button(2, src["attribution"], f"The return against the passive benchmark by source, the last four and the {n_words} quarters to {day(as_of)}")
        + gallery_button(3, src["private-equity"], "Private equity's share of the fund against the policy target and range")
        + "  "
    )
    flags = s.get("flagged_months") or []
    if flags:
        months = [dt.date.fromisoformat(f["month"]).strftime("%B %Y") for f in flags]
        reasons = "; ".join(f["reason"] for f in flags)
        flag_items = esc(f"WSIB's monthly figures for {and_list(months)} do not hold together, so the checks "
                         f"leave {'it' if len(months) == 1 else 'them'} out: {reasons}.")
        flag_items = f"<li>{flag_items}</li>"
    else:
        flag_items = ""
    pill = f'<span class="verdict-pill neutral">Estimated {esc(signed_pct(change))} since {esc(month_day(base))}</span>'
    card = (
        "\n              "
        + card_metric(usd_bn(est["value"]), f"Estimate for {month_day(when)}")
        + "\n              "
        + card_metric(pct(fund1, 1), f"Last year, passive {pct(pass1, 1)}")
        + "\n              "
        + card_metric(f"{pe['pme']:.2f}", "Private equity PME")
        + "\n            "
    )
    return {
        "page": {
            "pp-asof": f"<span>Report for {day(as_of)}, estimate to {day(when)}</span>",
            "pp-metrics": metrics,
            "pp-verdict": verdict,
            "pp-gallery": gallery,
            "pp-lightbox": f'<img src="{src["estimate"]}" alt="" data-lightbox-image>',
            "pp-report": f'<li><a href="reports/portfolio-performance.html" target="_blank" rel="noopener">Review to {day(when)}</a></li>',
            "pp-flags": flag_items,
        },
        "index": {"pp-card-pill": pill, "pp-card-metrics": card},
        "copy": {
            report: ROOT / "code" / "reports" / "portfolio-performance.html",
            **{p: ROOT / "assets" / "code" / f"portfolio-performance-{name}.svg" for name, p in figures.items()},
        },
        "summary": s,
    }


# ---------------------------------------------------------------------------
# LP secondaries pricing
# ---------------------------------------------------------------------------

LPS_FIGURES = ("daily", "implied", "age_check", "backtest")


def half_year(period: str) -> str:
    """'H1 2026' is 'the first half of 2026', 'FY 2024' is '2024'."""
    kind, _, year = period.partition(" ")
    return {"H1": f"the first half of {year}", "H2": f"the second half of {year}", "FY": year}.get(kind, period)


def lp_secondaries(out: pathlib.Path) -> dict[str, dict[str, str]]:
    """The blocks for the LP secondaries page and its card, and the files to copy."""
    s = json.loads((out / "summary.json").read_text())
    rmse, flat = s.get("age_check_rmse"), s.get("age_check_rmse_constant_growth")
    if not s.get("funds") or s.get("value") is None or not s.get("irr") or not isinstance(rmse, dict) or not rmse \
            or not isinstance(flat, dict) or not flat:
        raise ValueError("the run has no valued funds or no check against prices by age")
    report = out / "report.html"
    figures = {name: out / "figures" / f"{name}.svg" for name in LPS_FIGURES}
    missing = [str(p) for p in (report, *figures.values()) if not p.exists()]
    if missing:
        raise ValueError(f"the run is missing {', '.join(missing)}")

    asof = s["data_as_of"]
    priced, reported = s["pricing_date"], s["reference_date"]
    version = priced.replace("-", "")
    value, nav, irr, growth, hold = s["value"], s["nav"], s["irr"], s["growth_levels"], s["hold_value"]
    assumed = pct(s["assumed_return"], 2)
    years = " and ".join(half_year(k) for k in rmse)
    gap = (hold["base"] - value) * nav

    metrics = (
        metric(pct(value, 1), "Value at secondary prices", f"{usd_bn(s['value_dollars'], 2)} on {day(priced)}")
        + "\n"
        + metric(pct(irr["base"], 1), "Buyer's IRR at that price", f"Long-run pace; {pct(irr['recent'], 1)} at the recent pace")
        + "\n"
        + metric(pct(hold["base"], 1), f"Worth to WSIB at {assumed}", "Its assumed return, long-run pace")
        + "\n"
        + metric(f"{min(rmse.values()) * 100:.1f} to {max(rmse.values()) * 100:.1f}", "Points off Jefferies' prices by age",
                 f"{years}; one growth rate: {min(flat.values()) * 100:.1f} to {max(flat.values()) * 100:.1f}")
        + "  "
    )
    label = f"The market prices WSIB's buyout funds at {pct(value, 1)} of NAV"
    p1 = (
        f"WSIB's report for {day(reported)} lists {s['funds']} buyout funds with at least $1m of NAV: "
        f"{usd_bn(nav, 2)} of NAV and {usd_bn(s['unfunded'], 2)} still to be called, from vintages {s['vintage_from']} to "
        f"{s['vintage_to']}. At Jefferies' buyout price for {half_year(s['market_period'])}, {s['market_price']:.0%} of NAV, "
        f"moved to {day(priced)} with the S&P 500 ({signed_pct(s['sp500_since_reference'])} since {month_day(reported)}), "
        f"they are worth {usd_bn(s['value_dollars'], 2)}, {pct(value, 1)} of their {month_day(reported)} NAV."
    )
    p2 = (
        f"A buyer paying that price earns an IRR of {pct(irr['base'], 1)} if NAV grows at the private equity program's "
        f"10-year return of {pct(growth['base'], 2)} a year, and {pct(irr['recent'], 1)} at the {pct(growth['recent'], 2)} a year "
        f"WSIB's buyout NAV has grown since 2023. Discounted at WSIB's {assumed} assumed return, the same cash flows are worth "
        f"{pct(hold['base'], 1)} of NAV at the long-run pace, {usd_bn(abs(gap), 2)} {'more' if gap >= 0 else 'less'} "
        f"than the market pays."
    )
    verdict = (
        f'\n            <span class="verdict-label neutral">{esc(label)}</span>\n'
        "            <h2>What the latest data shows</h2>\n"
        f"            <p>{esc(p1)}</p><p>{esc(p2)}</p>\n          "
    )
    src = {name: f"../assets/code/lp-secondaries-pricing-{name.replace('_', '-')}.svg?v={version}" for name in figures}
    gallery = (
        gallery_button(1, src["daily"], f"The funds' secondary market value each trading day since {day(reported)}")
        + gallery_button(2, src["implied"], "The buyer's IRR implied by market prices, and the 10-year Treasury")
        + gallery_button(3, src["age_check"], "Buyout prices by fund age, 2024: market and model")
        + gallery_button(4, src["backtest"], "WSIB's buyout funds at each market price, and the returns that followed")
        + "  "
    )
    pill = f'<span class="verdict-pill neutral">Priced at {esc(pct(value, 1))} of NAV</span>'
    card = (
        "\n              "
        + card_metric(usd_bn(s["value_dollars"], 2), f"Value on {month_day(priced)}")
        + "\n              "
        + card_metric(pct(irr["base"], 1), "Buyer's IRR at that price")
        + "\n              "
        + card_metric(pct(hold["base"], 1), f"Worth to WSIB at {assumed}")
        + "\n            "
    )
    return {
        "page": {
            "lps-asof": f"<span>WSIB's report for {day(reported)}, market to {day(asof['market_data'])}</span>",
            "lps-metrics": metrics,
            "lps-verdict": verdict,
            "lps-gallery": gallery,
            "lps-lightbox": f'<img src="{src["daily"]}" alt="" data-lightbox-image>',
            "lps-report": f'<li><a href="reports/lp-secondaries-pricing.html" target="_blank" rel="noopener">Report for {day(priced)}</a></li>',
        },
        "index": {"lps-card-pill": pill, "lps-card-metrics": card},
        "copy": {
            report: ROOT / "code" / "reports" / "lp-secondaries-pricing.html",
            **{p: ROOT / "assets" / "code" / f"lp-secondaries-pricing-{name.replace('_', '-')}.svg" for name, p in figures.items()},
        },
        "summary": s,
    }


AA_FIGURES = ("allocations", "weights", "growth", "frontier", "rebalancing")


def mix_words(weights: dict[str, float]) -> str:
    """'84% equities, 5% TIPS and 11% cash', leaving out zeros."""
    return and_list([f"{w * 100:.0f}% {c if c in ('TIPS', 'REITs') else c.lower()}" for c, w in weights.items() if round(w * 100) > 0])


def biggest_move(row: dict) -> tuple[float, str]:
    """How much of the portfolio an approach moved in the last month, and its
    largest change by asset class, as in '+62 points of equities'."""
    change = {c: row["weights"][c] - row["a_month_ago"][c] for c in row["weights"]}
    top = max(change, key=lambda c: abs(change[c]))
    return sum(abs(x) for x in change.values()) / 2, minus(f"{change[top] * 100:+.0f}") + f" points of {top if top in ('TIPS', 'REITs') else top.lower()}"


def asset_allocation(out: pathlib.Path) -> dict[str, dict[str, str]]:
    """The blocks for the asset allocation page and its card, and the files to copy."""
    s = json.loads((out / "summary.json").read_text())
    rows, best, policy, rules = s.get("approaches"), s.get("best"), s.get("benchmark"), s.get("rules")
    if not rows or not best or not rules or not policy or policy.get("annual_return") is None:
        raise ValueError("the run has no approaches, or no policy to compare them with")
    report = out / "report.html"
    figures = {name: out / "figures" / f"{name}.svg" for name in AA_FIGURES}
    missing = [str(p) for p in (report, *figures.values()) if not p.exists()]
    if missing:
        raise ValueError(f"the run is missing {', '.join(missing)}")

    priced, start = s["data_as_of"]["prices"], year_month(s["record"]["from"])
    version = priced.replace("-", "")
    top, calm, ratio, fall = (rows[best[k]] for k in ("return", "risk", "sharpe", "fall"))
    leader, held = rows["leader"], rows[s["leader_holds"]]
    ahead, tried = rules["ahead"], rules["tried"]

    metrics = (
        metric(pct(top["annual_return"], 1), "Highest return a year", f"{top['name']}, since {start}")
        + "\n"
        + metric(f"{ratio['sharpe']:.2f}", "Best Sharpe ratio", f"{ratio['name']}; the trust's policy {policy['sharpe']:.2f}")
        + "\n"
        + metric(pct(fall["max_drawdown"], 1), "Smallest worst fall", f"{fall['name']}; the policy {pct(policy['max_drawdown'], 1)}")
        + "\n"
        + metric(f"{ahead} of {tried}", "Active rules ahead of the policy", "After trading costs")
        + "  "
    )
    # The long-term mixes are built on today's assumptions, so say what their record is.
    today_only = ", and its record is that of today's mix held since then" if top["kind"].endswith("long-term") else ""
    label = f"{words(ahead).capitalize()} of {tried} active rules {'has' if ahead == 1 else 'have'} beaten the trust's plain policy"
    p1 = (
        f"On the closes of {day(priced)}, {top['name']} has the highest return since {start}, {pct(top['annual_return'], 1)} a year after "
        f"costs. It asks for {mix_words(top['weights'])}{today_only}. {calm['name']} has the lowest volatility, {pct(calm['volatility'], 1)}, with "
        f"{mix_words(calm['weights'])}. {'The 60/40 mix' if ratio['name'] == '60/40 mix' else ratio['name']} has the best Sharpe ratio, {ratio['sharpe']:.2f}. The trust's own policy returned "
        f"{pct(policy['annual_return'], 1)} a year with a Sharpe ratio of {policy['sharpe']:.2f}."
    )
    gap = leader["annual_return"] - policy["annual_return"]
    p2 = (
        f"The Leader moves every month to the rule with the best Sharpe ratio of the last three years. It returned "
        f"{pct(leader['annual_return'], 1)} a year, {abs(gap) * 100:.1f} points {'more' if gap >= 0 else 'less'} than the plain policy. "
        f"It now follows {held['name']}: {mix_words(leader['weights'])}."
    )
    moved = sorted(((biggest_move(r), r["name"]) for r in rows.values()), key=lambda x: -x[0][0])
    moved = [(what, name) for (size, what), name in moved if size >= 0.01][:3]
    p3 = (
        f"The largest moves since {month_day(s['month_ago'])}, as prices changed: " + and_list([f"{name} {what}" for what, name in moved]) + "."
        if moved else f"No approach has moved more than a point of its portfolio since {month_day(s['month_ago'])}."
    )
    if s.get("late_dividends"):
        p3 += (
            f" Yahoo Finance shows no dividend yet this month for {and_list([d['fund'] for d in s['late_dividends']])}, usually paid by now. "
            "If it is only late, the latest returns are a little low."
        )
    verdict = (
        f'\n            <span class="verdict-label neutral">{esc(label)}</span>\n'
        "            <h2>What the latest prices show</h2>\n"
        f"            <p>{esc(p1)}</p><p>{esc(p2)}</p><p>{esc(p3)}</p>\n          "
    )
    src = {name: f"../assets/code/asset-allocation-{name}.svg?v={version}" for name in figures}
    gallery = (
        gallery_button(1, src["allocations"], f"The weights each approach asks for on {day(priced)}")
        + gallery_button(2, src["weights"], "What the maximum Sharpe mix on recent prices has held")
        + gallery_button(3, src["growth"], "Growth of $1 after costs")
        + gallery_button(4, src["frontier"], "Efficient frontiers on CalPERS' assumptions, kept current")
        + gallery_button(5, src["rebalancing"], "Equities in the trust's policy under three trading rules")
        + "  "
    )
    pill = f'<span class="verdict-pill neutral">{ahead} of {tried} active rules beat the plain policy</span>'
    card = (
        "\n              "
        + card_metric(pct(top["annual_return"], 1), f"Highest return a year since {start[-4:]}")
        + "\n              "
        + card_metric(f"{ratio['sharpe']:.2f}", f"Best Sharpe ratio, policy {policy['sharpe']:.2f}")
        + "\n              "
        + card_metric(pct(fall["max_drawdown"], 1), f"Smallest worst fall, policy {pct(policy['max_drawdown'], 1)}")
        + "\n            "
    )
    return {
        "page": {
            "aa-asof": f"<span>Prices to {day(priced)}</span>",
            "aa-metrics": metrics,
            "aa-verdict": verdict,
            "aa-gallery": gallery,
            "aa-lightbox": f'<img src="{src["allocations"]}" alt="" data-lightbox-image>',
            "aa-report": f'<li><a href="reports/asset-allocation.html" target="_blank" rel="noopener">Report for {day(priced)}</a></li>',
        },
        "index": {"aa-card-pill": pill, "aa-card-metrics": card},
        "copy": {
            report: ROOT / "code" / "reports" / "asset-allocation.html",
            **{p: ROOT / "assets" / "code" / f"asset-allocation-{name}.svg" for name, p in figures.items()},
        },
        "summary": s,
    }


MR_FIGURES = ("finalists", "funnel", "luck", "picks")
MR_NAMES = {"victory": "Victory RS", "franklin": "Franklin", "janus": "Janus Henderson", "baillie": "Baillie Gifford", "harris": "Harris", "trowe": "T. Rowe Price", "pimco": "PIMCO"}


def quarter(text: str) -> str:
    """'2026-06' is 'June 2026'."""
    return f"{dt.date.fromisoformat(text + '-01'):%B %Y}"


def ratings_words(cards: dict) -> str:
    """'Franklin green; Victory RS and PIMCO amber; Harris red', by the client's own rules."""
    groups = [(tone, [MR_NAMES[k] for k, c in cards.items() if c["rating"] == tone]) for tone in ("green", "amber", "red")]
    return "; ".join(f"{and_list(names)} {tone}" for tone, names in groups if names)


def manager_research(out: pathlib.Path) -> dict[str, dict[str, str]]:
    """The blocks for the manager research page and its card, and the files to copy."""
    s = json.loads((out / "summary.json").read_text())
    finalists, cards, calls, past = (s.get(k) for k in ("finalists", "scorecards", "calls", "screen_in_the_past"))
    if not finalists or not cards or not calls or not past:
        raise ValueError("the run has no finalists, scorecards, calls or test on past dates")
    report = out / "report.html"
    figures = {name: out / "figures" / f"{name}.svg" for name in MR_FIGURES}
    missing = [str(p) for p in (report, *figures.values()) if not p.exists()]
    if missing:
        raise ValueError(f"the run is missing {', '.join(missing)}")

    priced = s["data_as_of"]["prices"]
    as_of = f"Prices to {day(priced)}" if priced else f"Filed returns to {quarter(s['data_as_of']['filed_returns'])}"
    version = (priced or s["written"]).replace("-", "")
    first = next((f for f in finalists.values() if f["rating"].startswith("Buy")), None)
    if first is None:
        raise ValueError("no finalist is rated Buy, so the page's text needs a person")
    judged = [c for c in calls if c["so_far"]]
    right = sum(c["so_far"] == "right" for c in judged)
    scored = f"{right} of {len(judged)}"

    metrics = (
        metric(f"{len(finalists)} of {s['names']}", "Fund names that passed the rules", f"{s['portfolios']} different portfolios behind them")
        + "\n"
        + metric(minus(f"{first['best_guess']:+.1f}"), "Best guess of the first choice's lead", f"Points a year after fees; its record shows {minus(format(first['lead'], '+.1f'))}")
        + "\n"
        + metric(minus(f"{past['picks']:+.1f}"), "The same rules on past dates", f"Points against the index a year later; all funds {minus(format(past['all'], '+.1f'))}")
        + "\n"
        + (metric(scored, "Calls right so far", "Each one followed from the month after") if judged else metric(str(len(calls)), "Calls on the log", "Followed from the month after"))
        + "  "
    )
    p1 = (
        f"The paper of {day(s['written'])} puts {first['name']} first, if four conditions are met before any money moves, and keeps an index fund as the "
        f"alternative. Its lead of {first['lead']:.1f} points a year does not prove skill. Allowing for luck, the best guess of the lead to come is "
        f"{minus(format(first['best_guess'], '.1f'))}."
    )
    latest = max(c["quarter"] for c in cards.values())
    p2 = f"On the client's own rules, at the last quarter on file ({quarter(latest)} for most), the American funds that stand in for the managers are rated: {ratings_words(cards)}."
    said = [
        f"{MR_NAMES[c['fund']]} ({c['call'][0].lower() + c['call'][1:]}) is {abs(c['gap']):.1f} points {'ahead of' if c['gap'] > 0 else 'behind'} its yardstick, {c['so_far']} so far"
        for c in judged
    ]
    p3 = ("Every call is followed. " + ". ".join(said) + ".") if said else "Every call is followed from the month after it was made."
    if s.get("new_filings"):
        n = s["new_filings"]
        p3 += f" {words(n).capitalize()} new filing{'s name' if n != 1 else ' names'} one of the funds since the paper was written."
    verdict = (
        '\n            <span class="verdict-label neutral">No record proves skill</span>\n'
        "            <h2>Where it stands</h2>\n"
        f"            <p>{esc(p1)}</p><p>{esc(p2)}</p><p>{esc(p3)}</p>\n          "
    )
    src = {name: f"../assets/code/manager-research-{name}.svg?v={version}" for name in figures}
    gallery = (
        gallery_button(1, src["finalists"], "The finalists' lead over the index in every three-year period")
        + gallery_button(2, src["funnel"], f"From {s['names']} names to {words(len(finalists))}")
        + gallery_button(3, src["luck"], "The records found, and the records luck would give")
        + gallery_button(4, src["picks"], "What the rules would have picked before, and how it did a year later")
        + "  "
    )
    card = (
        "\n              "
        + card_metric(f"{len(finalists)} of {s['names']}", "Fund names that passed the rules")
        + "\n              "
        + card_metric(minus(f"{past['picks']:+.1f}"), f"Points against the index for past picks, all funds {minus(format(past['all'], '+.1f'))}")
        + "\n              "
        + (card_metric(scored, "Calls right so far") if judged else card_metric(str(len(calls)), "Calls being followed"))
        + "\n            "
    )
    return {
        "page": {
            "mr-asof": f"<span>{as_of}</span>",
            "mr-metrics": metrics,
            "mr-verdict": verdict,
            "mr-gallery": gallery,
            "mr-lightbox": f'<img src="{src["finalists"]}" alt="" data-lightbox-image>',
            "mr-report": f'<li><a href="reports/manager-research.html" target="_blank" rel="noopener">Report, {as_of[0].lower() + as_of[1:]}</a></li>',
        },
        "index": {"mr-card-pill": '<span class="verdict-pill neutral">No record proves skill</span>', "mr-card-metrics": card},
        "copy": {
            report: ROOT / "code" / "reports" / "manager-research.html",
            **{p: ROOT / "assets" / "code" / f"manager-research-{name}.svg" for name, p in figures.items()},
        },
        "summary": s,
    }


PROJECTS = {
    "euro-curve-risk": euro_curve,
    "ucits-limit-monitor": ucits,
    "private-credit-valuation": private_credit,
    "portfolio-backtest": portfolio_backtest,
    "global-value-screener": value_screener,
    "global-value-screener-small": value_screener_small,
    "portfolio-performance": performance,
    "lp-secondaries-pricing": lp_secondaries,
    "asset-allocation": asset_allocation,
    "manager-research": manager_research,
}
PAGES = {"global-value-screener-small": "global-value-screener"}  # runs that share another project's page


# ---------------------------------------------------------------------------
# Home page: the opening charts, the strip of results and the small charts
# ---------------------------------------------------------------------------

OPENING = "opening.json"  # in code/live/: the series behind the opening charts, from each project's last good run
PROBLEMS = (OSError, ValueError, KeyError, IndexError, TypeError, AttributeError, ArithmeticError, StopIteration, csv.Error)  # a run that doesn't look right


def sig(value: float | None, digits: int = 5) -> float | None:
    """Fewer digits, so the page stays small."""
    return None if value is None else float(f"{value:.{digits}g}")


def company(key: str) -> str:
    """The short name of an issuer, for a label."""
    return re.sub(r" (Corp|Corporation|Inc|Plc|Ltd)$", "", issuer(key)).replace("NVIDIA", "Nvidia")


def signed(value: float, digits: int = 1) -> str:
    return minus(f"{value * 100:+.{digits}f}%")


def axis(values: list[float], styles: tuple[str, str, str]) -> dict:
    """The range of a chart, a few round gridlines, and the number style that
    fits them: none, one or two decimals."""
    lo, hi = min(values), max(values)
    edge = (hi - lo) * 0.04 or 1.0
    lo, hi = lo - edge, hi + edge
    size = 10.0 ** math.floor(math.log10((hi - lo) / 3))
    step = next(k * size for k in (1, 2, 2.5, 5, 10, 20) if (hi - lo) / (k * size) <= 5)
    ticks = [round(k * step, 6) for k in range(math.ceil(lo / step), math.floor(hi / step) + 1)]
    decimals = next((d for d in (0, 1) if all(abs(t * 10**d - round(t * 10**d)) < 1e-6 for t in ticks)), 2)
    return {"lo": sig(lo), "hi": sig(hi), "ticks": ticks, "tf": styles[decimals]}


def clean(chart: dict) -> dict:
    """The chart, or an error if a number in it is missing: browsers can't read NaN."""
    json.dumps(chart, allow_nan=False)
    return chart


def month_before(month: str) -> str:
    y, m = int(month[:4]), int(month[5:7])
    return f"{y - 1}-12" if m == 1 else f"{y}-{m - 1:02d}"


def chart_lines(path: pathlib.Path) -> list[list[tuple[float, float]]]:
    """The lines of one of the projects' SVG charts, as (years, value) points
    read back off its own axes."""
    svg = path.read_text(encoding="utf-8")
    inner = svg[svg.rindex("<svg"):]
    labels = [(float(x), float(y), t) for x, y, t in re.findall(r'<text x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]*)</text>', inner)]
    up = [(y - 4, float(t[:-1])) for x, y, t in labels if re.fullmatch(r"-?[\d.]+%", t) and x < min(a for a, _, b in labels if b == "0") + 1]
    across = [(x, float(t)) for x, _, t in labels if re.fullmatch(r"\d+", t)]
    (y0, v0), (y1, v1) = up[0], up[-1]
    (x0, a0), (x1, a1) = across[0], across[-1]
    return [
        [(a0 + (float(x) - x0) * (a1 - a0) / (x1 - x0), v0 + (float(y) - y0) * (v1 - v0) / (y1 - y0)) for x, y in re.findall(r"[ML]\s?([-\d.]+),([-\d.]+)", d)]
        for d in re.findall(r'<path [^>]*?\bd="([^"]+)"', inner)
    ]


def growth_opening(out: pathlib.Path, s: dict) -> dict:
    """What $1 has become in the best mix, the trust's policy and two rules."""
    with open(out / "monthly_returns.csv", encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    best = s["best"]["return"]
    lines = [(best, "Highest-return mix", "hi"), ("benchmark", "The trust's policy", "w"), ("leader", "Leader rule", "g1"), ("trend", "Trend following", "g2")]
    lines = [x for i, x in enumerate(lines) if x[0] not in [y[0] for y in lines[:i]]]
    series = []
    for key, name, look in lines:
        worth = [1.0]
        for row in rows:
            worth.append(worth[-1] * (1 + float(row[key])))
        published = (s["benchmark"] if key == "benchmark" else s["approaches"][key])["growth"]
        if not abs(worth[-1] - published) <= 0.01:
            raise ValueError(f"{name} grows to {worth[-1]:.3f} by the monthly returns and {published:.3f} in the summary")
        series.append([name, [round(x, 3) for x in worth], look])
    top, policy = series[0][1][-1], series[1][1][-1]
    first, last = rows[0]["date"], rows[-1]["date"]
    return {
        "id": "growth", "tab": "Growth of $1", "href": "code/asset-allocation.html", "project": "Asset Allocation on Live Prices",
        "say": f"The best of {len(s['approaches'])} mixes turned $1 into ${top:.2f}. The trust's own policy made ${policy:.2f}.",
        "note": f"After costs, from {year_month(first)} to {year_month(last)}",
        "f": "usd2", "xf": "my", "x": [month_before(first)] + [row["date"] for row in rows], "series": series,
        **axis([x for _, line, _ in series for x in line], ("usd0", "usd2", "usd2")),
    }


def curve_opening(out: pathlib.Path, s: dict) -> dict:
    """The euro yield curve, now and a year earlier."""
    lines = sorted(chart_lines(out / "figures" / "curve.svg"), key=lambda p: abs(p[-1][1] - s["zero_rates"]["30y"]))
    ten = min(lines[0], key=lambda p: abs(p[0] - 10))[1]
    if len(lines) != 2 or not (abs(ten - s["zero_rates"]["10y"]) <= 0.02 and abs(lines[0][-1][1] - s["zero_rates"]["30y"]) <= 0.02):
        raise ValueError("the curve on the chart doesn't match the summary")
    when, change = s["valuation_date"], s["ten_year_change_bp"]["1y"]
    move = f"{'up' if change > 0 else 'down'} {abs(change):.0f} basis points" if round(change) else "the same as"
    say = f"The 10-year yield is {s['zero_rates']['10y']:.2f}%, {move} {'in a year' if round(change) else 'a year earlier'}."
    series = [[month_day(when), [round(v, 3) for _, v in lines[0]], "hi"], ["A year earlier", [round(v, 3) for _, v in lines[1]], "w"]]
    return {
        "id": "curve", "tab": "Euro yield curve", "href": "code/euro-curve-risk.html", "project": "Euro Curve and Rate Risk", "say": say,
        "note": f"Government bonds rated AAA, European Central Bank, {day(when)}",
        "f": "pct2", "xf": "yr", "x": [round(x, 2) for x, _ in lines[0]], "series": series,
        **axis([v for _, line, _ in series for v in line], ("pct0", "pct1", "pct2")),
    }


def funds_opening(out: pathlib.Path, s: dict) -> dict:
    """What buyers would pay for WSIB's buyout funds, each trading day."""
    with open(out / "daily.csv", encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    worth = [round(float(row["value_dollars"]) / 1e9, 3) for row in rows]
    if not abs(worth[-1] - s["value_dollars"] / 1e9) <= 0.01:
        raise ValueError("the last daily value doesn't match the summary")
    return {
        "id": "funds", "tab": "Buyout fund value", "href": "code/lp-secondaries-pricing.html", "project": "LP Secondaries Pricing",
        "say": f"Buyers would pay about {usd_bn(s['value_dollars'])} for {usd_bn(s['nav'])} of Washington State's buyout funds, or {pct(s['value'], 1)} of NAV.",
        "note": f"Worked out again each trading day, to {day(rows[-1]['date'])}",
        "f": "usd2bn", "xf": "dmy", "x": [row["date"][:10] for row in rows], "series": [["Secondary market value", worth, "hi"]],
        **axis(worth, ("usd0bn", "usd1bn", "usd2bn")),
    }


PICKED = "#257de0"        # the color of a pick's dot in the value screener's charts
LOW, HIGH = -30.0, 40.0   # the range of the stock picks chart


def stock_name(raw: str) -> str:
    """A name from the screen's table, which has them in capitals."""
    return re.sub(r"-([a-z])", lambda m: "-" + m.group(1).upper(), company(re.sub(r" CLASS [A-Z]$", "", raw)))


def picks_opening(out: pathlib.Path, s: dict) -> dict:
    """The cheap, sound stocks: the growth each price asks for, against the
    growth the company has delivered. Banks and insurers aren't on it, because
    the screen checks them on return on equity. The picks are named as in the
    report, the others from the screen's own table."""
    table = {(html.unescape(t), html.unescape(n).rstrip("*")) for t, n in re.findall(r"<tr><td>([^<]+)</td><td>([^<]+)</td><td>", (out / "report.html").read_text(encoding="utf-8"))}
    picked = {t: n.replace(" BUY", " Buy") for t, n in table if sum(t == u for u, _ in table) == 1}
    others = {}
    if (out / "screen.csv").exists():
        with open(out / "screen.csv", encoding="utf-8", newline="") as f:
            others = {(row["region"], row["ticker"]): stock_name(row["name"]) for row in csv.DictReader(f)}
    points = {}
    for figure, region in (("growth_us", "US"), ("growth_europe", "Europe")):
        svg = (out / "figures" / f"{figure}.svg").read_text(encoding="utf-8")
        for color, ticker, asked, got in re.findall(r'<circle [^>]*fill="(#\w+)"[^>]*><title>([^<]+): implied (-?[\d.]+)%, delivered (-?[\d.]+)%</title>', svg):
            ticker, gold = html.unescape(ticker), color == PICKED
            name = picked.get(ticker) if gold else others.get((region, ticker))
            points[region, ticker] = [name or ticker, float(got), float(asked), int(gold)]
    if sum(p[3] for p in points.values()) != sum(r["growth_checked"] for r in s["regions"].values()):
        raise ValueError("the stocks on the charts don't match the summary")
    total = sum(r["picks"] for r in s["regions"].values())
    inside = [[p[0], max(LOW, min(HIGH, p[1])), max(LOW, min(HIGH, p[2]))] for p in points.values()]
    edge = sum(p[1:3] != q[1:3] for p, q in zip(points.values(), inside))
    x, y = (axis([q[k] for q in inside], ("pct0", "pct1", "pct2")) for k in (1, 2))
    return {
        "id": "picks", "kind": "dots", "tab": "Stock picks", "href": "code/global-value-screener.html", "project": "Global Value Screener",
        "say": f"{total} of {s['scored']:,} stocks pass every check. The gold ones are priced for less growth than the companies have delivered.",
        "note": f"Cheap stocks with sound accounts in the S&P 500, FTSE 100 and STOXX 600, {day(s['as_of'])}, without banks and insurers"
                + (f"; {edge} beyond the scale {'is' if edge == 1 else 'are'} drawn at the edge" if edge else ""),
        "f": "pct1s", "xn": "Sales growth delivered, a year", "yn": "Growth the price asks for, a year", "pts": sorted(points.values(), key=lambda p: p[1]),
        "xlo": x["lo"], "xhi": x["hi"], "xticks": x["ticks"], **y,
    }


def portfolios_opening(out: pathlib.Path, s: dict) -> dict:
    """The backtest's four portfolios and the S&P 500 since live tracking began."""
    with open(out / "live_values.csv", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        rows, date = list(reader), reader.fieldnames[0]
    looks = {"min_variance": "hi", "risk_parity": "g1", "max_sharpe": "g2", "equal_weight": "g3", "S&P 500": "w"}
    series, since = [], s["live"]["returns"]
    for key, look in looks.items():
        line = [round((float(row[WEIGHTINGS[key]]) - 1) * 100, 3) for row in rows]
        if not abs(line[-1] - since[key] * 100) <= 0.01:
            raise ValueError(f"{WEIGHTINGS[key]} doesn't match the summary")
        series.append([WEIGHTINGS[key], line, look])
    best = max((k for k in looks if k != "S&P 500"), key=since.get)

    def move(value):
        return f"{'up' if value >= 0 else 'down'} {abs(value) * 100:.1f}%"
    return {
        "id": "portfolios", "tab": "Live portfolios", "href": "code/portfolio-backtest.html", "project": "Portfolio Construction Backtest",
        "say": f"{WEIGHTINGS[best]} is the best of four portfolios, {move(since[best])} since {month_day(s['live']['start'])}. The S&P 500 is {move(since['S&P 500'])}.",
        "note": f"After costs, tracked every trading day to {day(s['live']['end'])}",
        "f": "pct1s", "xf": "dmy", "x": [row[date][:10] for row in rows], "series": series, "zero": True,
        **axis([v for _, line, _ in series for v in line], ("pct0s", "pct1s", "pct2s")),
    }


def loans_opening(out: pathlib.Path, s: dict) -> dict:
    """The price of the Blackstone fund's loans each day, at public credit
    spreads and the way the fund has marked them."""
    with open(out / "live_path.csv", encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    market, marks = ([round(float(row[k]), 3) for row in rows] for k in ("full", "fit"))
    if not (abs(market[-1] - s["market_price"]) <= 0.01 and abs(marks[-1] - s["fit_price"]) <= 0.01):
        raise ValueError("the last daily price doesn't match the summary")
    return {
        "id": "loans", "tab": "Loan prices", "href": "code/private-credit-valuation.html", "project": "Private Credit Valuation",
        "say": f"Blackstone's lending fund marked its loans at {s['reported_price']:.2f} on {month_day(s['schedule_date'])}. At public credit spreads they are worth {s['market_price']:.2f}.",
        "note": f"Percent of face value, {s['loans']} loans, worked out again each weekday to {day(s['market_date'])}",
        "f": "dec2", "xf": "dmy", "x": [row["date"][:10] for row in rows], "series": [["At public spreads", market, "hi"], ["As the fund marks", marks, "w"]],
        **axis(market + marks, ("int", "dec1", "dec2")),
    }


def limits_opening(out: pathlib.Path, s: dict) -> dict:
    """The technology fund's largest holdings against their limits."""
    limits = s["IUIT"]["limits"]
    top = limits["top_issuers"]
    first = top[0]
    return {
        "id": "limits", "kind": "bars", "tab": "Fund limits", "href": "code/ucits-limit-monitor.html", "project": "UCITS Limit Monitor",
        "say": f"{company(first['issuer'])} is {pct(first['weight'], 1)} of the technology fund, and one company may reach {first['limit'] * 100:g}%. The rest stop at {limits['single_issuer_limit'] * 100:g}%.",
        "note": f"iShares S&P 500 Information Technology fund, five largest companies, {day(limits['as_of'])}",
        "f": "pct1", "lf": "pct0", "word": "of the fund", "limit": "limit", "lo": 0,
        "rows": [[company(x["issuer"]), sig(x["weight"] * 100), "" if i else "hi", sig(x["limit"] * 100)] for i, x in enumerate(top)],
    }


def pension_opening(out: pathlib.Path, s: dict) -> dict:
    """The estimated value of WSIB's pension fund, each trading day since its last report."""
    with open(out / "estimate_daily.csv", encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    now = s["estimate"]
    worth = [round(v / 1e9, 3) for v in [now["base_value"]] + [float(row["estimate"]) for row in rows]]
    if not abs(worth[-1] - now["value"] / 1e9) <= 0.01:
        raise ValueError("the last daily estimate doesn't match the summary")
    change = now["change"]
    move = f"{'up' if change > 0 else 'down'} {pct(abs(change), 1)} since its report for" if round(change, 3) else "level with its report for"
    return {
        "id": "pension", "tab": "Pension fund", "href": "code/portfolio-performance.html", "project": "Total Portfolio Performance and Attribution",
        "say": f"Washington State's pension fund is worth about {usd_bn(now['value'])}, {move} {month_day(now['base'])}.",
        "note": f"Estimated each trading day from index funds, with private markets held at their last value, to {day(now['date'])}",
        "f": "usd1bn", "xf": "dmy", "x": [now["base"]] + [row["date"][:10] for row in rows], "series": [["Estimated value", worth, "hi"]],
        **axis(worth, ("usd0bn", "usd1bn", "usd2bn")),
    }


def managers_opening(out: pathlib.Path, s: dict) -> dict:
    """The three finalists' lead over the index in every three-year period."""
    svg = (out / "figures" / "finalists.svg").read_text(encoding="utf-8")
    names = [html.unescape(n) for n in re.findall(r'class="legendtext"[^>]*>([^<]+)<', svg)]
    up = [(float(y) - 4, float(v)) for y, v in re.findall(r'<text class="tick" [^>]*y="([\d.]+)" text-anchor="end">([-+\d.]+)</text>', svg)]
    years = [(float(x), int(t)) for x, t in re.findall(r'<text class="tick" x="([\d.]+)"[^>]*text-anchor="middle">(\d{4})</text>', svg)]
    paths = [[tuple(map(float, p)) for p in re.findall(r"[ML]\s?([-\d.]+)[ ,]([-\d.]+)", d)] for d in re.findall(r'<path class="line"[^>]*? d="([^"]+)"', svg)]
    (y0, v0), (y1, v1) = up[0], up[-1]
    month = (years[-1][0] - years[0][0]) / 12 / (years[-1][1] - years[0][1])
    months = [years[0][1] * 12 + round((x - years[0][0]) / month) for x, _ in paths[0]]
    lead = {n: [round(v0 + (y - y0) * (v1 - v0) / (y1 - y0), 2) for _, y in p] for n, p in zip(names, paths)}
    ends = {html.unescape(n): float(v) for v, n in re.findall(r'<text class="endlabel"[^>]*>([-+][\d.]+) ([^<]+)</text>', svg)}
    if len(paths) != len(names) or set(ends) != set(names) or any(abs(lead[n][-1] - ends[n]) > 0.06 for n in names) or months != list(range(months[0], months[-1] + 1)):
        raise ValueError("the finalists' chart can't be read")
    order = sorted(names, key=lambda n: -lead[n][-1])
    best, last = order[0], order[-1]
    end = f"{'led it by' if lead[last][-1] >= 0 else 'trailed it by'} {abs(lead[last][-1]):.1f}"
    looks = dict(zip(sorted(names), ("hi", "g1", "g2")))
    x = [f"{m // 12}-{m % 12 + 1:02d}" for m in months]
    return {
        "id": "managers", "tab": "Fund managers", "href": "code/manager-research.html", "project": "Manager Research for a Pension Fund",
        "say": f"{words(len(names)).capitalize()} of {s['names']} fund names pass the search. {best} led the index by {lead[best][-1]:.1f} points a year over three years, and {last} {end}.",
        "note": f"Points a year after fees over each three-year period, the last one to {year_month(x[-1])}",
        "f": "dec1s", "xf": "my", "x": x, "series": [[n, lead[n], looks[n]] for n in order], "zero": True,
        **axis([v for line in lead.values() for v in line] + [0.0], ("int", "dec1s", "dec2s")),
    }


# The opening charts, in the order of the tabs. The CLO's comes from one report, so its chart stays as it is in opening.json.
OPENING_CHARTS = {
    "asset-allocation": growth_opening, "euro-curve-risk": curve_opening, "global-value-screener": picks_opening, "lp-secondaries-pricing": funds_opening,
    "portfolio-backtest": portfolios_opening, "private-credit-valuation": loans_opening, "ucits-limit-monitor": limits_opening,
    "portfolio-performance": pension_opening, "manager-research": managers_opening, "clo-collateral-admin": None,
}

SHOCKS = {"parallel up": "All up", "parallel down": "All down", "steepener": "Steeper", "flattener": "Flatter", "short up": "Short up", "short down": "Short down"}
WEIGHTINGS = {"min_variance": "Minimum variance", "risk_parity": "Risk parity", "max_sharpe": "Maximum Sharpe", "equal_weight": "Equal weight", "S&P 500": "S&P 500"}
CAPTIONS = {"global-value-screener": "gvs", "portfolio-backtest": "pbt", "private-credit-valuation": "pcv", "asset-allocation": "aa", "manager-research": "mr"}  # small charts with a date or a count in the title
AGES = {"0-3": "Up to 3", "4-6": "4 to 6", "7-9": "7 to 9", "10-12": "10 to 12", "13+": "13 or more"}


def card_charts(live: dict[str, dict]) -> dict[str, dict]:
    """The small chart on each project's card, for assets/js/charts.js. A chart
    that can't be drawn is left out, and the page keeps the one it has."""

    def screener(s):
        regions = s["regions"].values()
        steps = [("In the three indexes", s["companies"]), ("Enough data to score", s["scored"]), ("Cheap for the sector", sum(r["cheap"] for r in regions)),
                 ("Sound accounts too", sum(r["sound"] for r in regions)), ("Pass every check", sum(r["picks"] for r in regions))]
        return {"type": "bars", "cap": f"From {s['companies']:,} companies to the picks", "f": "int", "rows": [[n, v, "on" if i == 4 else ""] for i, (n, v) in enumerate(steps)]}

    def limits(s):
        top = s["IUIT"]["limits"]["top_issuers"]
        return {"type": "bars", "cap": "Largest holdings in the technology fund", "f": "pct1", "limit": "Limit",
                "rows": [[company(x["issuer"]), sig(x["weight"] * 100), "" if i else "on", sig(x["limit"] * 100)] for i, x in enumerate(top)]}

    def shocks(s):
        return {"type": "columns", "cap": "Change in the bond fund if rates move", "f": "pct1s",
                "items": [[SHOCKS[x["name"]], sig(x["pnl_pct"] * 100), "neg" if x["pnl_pct"] < 0 else "on"] for x in s["scenarios"]]}

    def weightings(s):
        since = sorted(s["live"]["returns"].items(), key=lambda x: -x[1])
        return {"type": "columns", "cap": f"Return since {day(s['live']['start'])}", "f": "pct1s",
                "items": [[WEIGHTINGS[k], sig(v * 100), "neg" if v < 0 else "" if i else "on"] for i, (k, v) in enumerate(since)]}

    def loans(s):
        steps = [["Pull to par", sig(s["carry_points"])], ["Base rates", sig(s["rates_points"])], ["Credit spreads", sig(s["spread_points"])]]
        return {"type": "bridge", "cap": f"Change in loan prices since {month_day(s['schedule_date'])}, points", "f": "dec2s", "steps": steps, "total": ["Total", sig(s["change_points"])]}

    def pension(s):
        years = {"1y": "1 year", "3y": "3 years", "5y": "5 years", "10y": "10 years", "20y": "20 years"}
        both = [[name, [sig(s["returns"][key][y] * 100) for y in years], look] for name, key, look in (("Fund", "fund", "c1"), ("Passive", "passive", "cx"))]
        return {"type": "pairs", "cap": "Return a year by period", "f": "pct1", "label": 0, "cats": list(years.values()), "series": both}

    def ages(s):
        return {"type": "columns", "cap": "Price of a buyout fund by age in years, % of NAV", "f": "pct1",
                "items": [[AGES[k], sig(v * 100), "" if i else "on"] for i, (k, v) in enumerate(s["value_by_age"].items())]}

    def mixes(s):
        best, named = s["best"], {}
        for key, name in (("return", "Highest return"), ("sharpe", "Best Sharpe"), ("fall", "Smallest fall")):
            named[best[key]] = f"{named[best[key]]}, {name[0].lower()}{name[1:]}" if best[key] in named else name
        points = [[x["name"], sig(x["volatility"] * 100), sig(x["annual_return"] * 100), named.get(k, "")] for k, x in s["approaches"].items()]
        policy = s["benchmark"]
        return {"type": "dots", "cap": f"{len(points)} ways to split the trust since {s['record']['from'][:4]}", "f": "pct1", "fx": "pct1",
                "xn": "Volatility", "yn": "a year", "pts": points, "bench": ["The trust's policy", sig(policy["volatility"] * 100), sig(policy["annual_return"] * 100)]}

    def search(s):
        names = {"record": "Full record", "style": "Flexible style", "results": "Ahead after fees", "active": "Active enough", "unchanged": "Same strategy today"}
        left = [["Names in the filings", s["names"], ""], ["Different portfolios", s["portfolios"], ""]] + [[n, s["funnel"][k], ""] for k, n in names.items()]
        left[-1][2] = "on"
        return {"type": "bars", "cap": f"From {s['names']} fund names to {words(left[-1][1])}", "f": "int", "rows": left}

    builders = {
        "global-value-screener": screener, "ucits-limit-monitor": limits, "euro-curve-risk": shocks, "portfolio-backtest": weightings, "private-credit-valuation": loans,
        "portfolio-performance": pension, "lp-secondaries-pricing": ages, "asset-allocation": mixes, "manager-research": search,
    }
    charts = {}
    for name, build in builders.items():
        try:
            charts[name] = clean(build(live[name]))
        except PROBLEMS as exc:
            print(f"{name}: small chart left as it was, {type(exc).__name__} {exc}")
    return charts


def strip_items(live: dict[str, dict]) -> str:
    """The latest results that run across the page. One that can't be read is left out."""

    def weighting(s):
        name, value = max(((k, v) for k, v in s["live"]["returns"].items() if k != "S&P 500"), key=lambda x: x[1])
        return f"{WEIGHTINGS[name]} portfolio since {month_day(s['live']['start'])}", signed(value)

    def holding(s):
        top = s["IUIT"]["limits"]["top_issuers"][0]
        return f"{company(top['issuer'])} in the technology fund", f"{pct(top['weight'], 1)}, limit {top['limit'] * 100:g}%"

    def shock(s):
        up = next(x for x in s["scenarios"] if x["name"] == "parallel up")
        return f"Bond fund if euro rates rise {s['shock_sizes_bp']['parallel'] / 100:g} points", signed(up["pnl_pct"])

    items = (
        ("euro-curve-risk", lambda s: ("Euro 10-year yield", f"{s['zero_rates']['10y']:.2f}%")),
        ("global-value-screener", lambda s: ("Stocks that pass every check", f"{sum(r['picks'] for r in s['regions'].values())} of {s['scored']:,}")),
        ("portfolio-backtest", weighting),
        ("portfolio-performance", lambda s: ("Washington's pension fund, estimate", usd_bn(s["estimate"]["value"]))),
        ("lp-secondaries-pricing", lambda s: ("Buyout funds on the secondary market", f"{pct(s['value'], 1)} of NAV")),
        ("private-credit-valuation", lambda s: ("Blackstone fund's loans at public spreads", f"{s['market_price']:.2f}")),
        ("ucits-limit-monitor", holding),
        ("asset-allocation", lambda s: (f"Best Sharpe ratio of {len(s['approaches'])} portfolios", f"{s['approaches'][s['best']['sharpe']]['sharpe']:.2f}")),
        ("euro-curve-risk", shock),
        ("manager-research", lambda s: ("Global equity funds that pass the search", f"{s['funnel']['unchanged']} of {s['names']}")),
    )
    out = []
    for name, read in items:
        try:
            label, value = read(live[name])
        except PROBLEMS as exc:
            print(f"{name}: not on the strip today, {type(exc).__name__} {exc}")
            continue
        out.append(f'<li><a href="code/{name}.html">{esc(label)} <b>{esc(value)}</b></a></li>')
    if not out:
        raise ValueError("nothing to put on the strip")
    return "".join(out)


def data_script(name: str, data) -> str:
    text = json.dumps(data, ensure_ascii=False, allow_nan=False, separators=(",", ":")).replace("</", "<\\/")
    return f'<script type="application/json" id="{name}">{text}</script>'


def opening_tab(chart: dict, first: bool) -> str:
    return (
        f'\n          <button type="button" role="tab" id="tab-{chart["id"]}" data-tab aria-controls="opening-plot" aria-selected="{"true" if first else "false"}">'
        f'<i class="tab-time"></i>{esc(chart["tab"])}</button>'
    )


def opening_say(chart: dict, first: bool) -> str:
    """What the chart shows, and where it comes from."""
    return (
        f'\n          <div class="say{" on" if first else ""}" data-say><p>{esc(chart["say"])}</p>'
        f'<p class="opening-note">{esc(chart["note"])}. <a href="{chart["href"]}">{esc(chart["project"])}</a></p></div>'
    )


def home(root: pathlib.Path = ROOT) -> None:
    """Fill the home page's charts and strip from each project's last good run."""
    folder = root / "code" / "live"
    live = {name: json.loads((folder / f"{name}.json").read_text(encoding="utf-8")) for name in PROJECTS if (folder / f"{name}.json").exists()}
    opening = json.loads((folder / OPENING).read_text(encoding="utf-8"))
    charts = [opening[name] for name in OPENING_CHARTS if name in opening]
    path = root / "index.html"
    index = path.read_text(encoding="utf-8")
    old = re.search(r'<script type="application/json" id="code-charts">(.*?)</script>', index, re.S)
    small = {**(json.loads(old.group(1)) if old else {}), **card_charts(live)}
    first = charts[0]
    for block, content in {
        "home-tabs": "".join(opening_tab(c, c is first) for c in charts) + "\n        ",
        "home-says": "".join(opening_say(c, c is first) for c in charts) + "\n        ",
        "home-strip": strip_items(live),
        "home-data": "\n  " + data_script("opening-data", charts) + "\n  " + data_script("code-charts", small) + "\n  ",
        **{f"{prefix}-card-cap": esc(small[name]["cap"]) for name, prefix in CAPTIONS.items() if name in small},
    }.items():
        index = replace_block(index, block, content)
    path.write_text(index, encoding="utf-8")


def refresh(outdir: pathlib.Path, root: pathlib.Path = ROOT) -> list[str]:
    """Update every project with complete outputs in outdir. Returns the ones updated."""
    done = []
    index_path = root / "index.html"
    for name, build in PROJECTS.items():
        out = outdir / name
        if not out.is_dir():
            print(f"{name}: no outputs, left as it was")
            continue
        try:
            update = build(out)
            page_path = root / "code" / f"{PAGES.get(name, name)}.html"
            page = page_path.read_text(encoding="utf-8")
            for block, content in update["page"].items():
                page = replace_block(page, block, content)
            index = index_path.read_text(encoding="utf-8")
            for block, content in update["index"].items():
                index = replace_block(index, block, content)
        except (OSError, ValueError, KeyError, IndexError, TypeError) as exc:
            print(f"{name}: left as it was, {exc}")
            continue
        for source, target in update["copy"].items():
            target = root / target.relative_to(ROOT)
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, target)
        live = root / "code" / "live" / f"{name}.json"
        live.parent.mkdir(parents=True, exist_ok=True)
        live.write_text(json.dumps(update["summary"], indent=2) + "\n", encoding="utf-8")
        page_path.write_text(page, encoding="utf-8")
        index_path.write_text(index, encoding="utf-8")
        print(f"{name}: updated")
        done.append(name)
        if OPENING_CHARTS.get(name):
            try:
                chart = clean(OPENING_CHARTS[name](out, update["summary"]))
                path = root / "code" / "live" / OPENING
                series = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
                path.write_text(json.dumps({**series, name: chart}, ensure_ascii=False, separators=(",", ":"), sort_keys=True) + "\n", encoding="utf-8")
            except PROBLEMS as exc:
                print(f"{name}: opening chart left as it was, {exc}")
    if done:
        try:
            home(root)
        except PROBLEMS as exc:
            print(f"home page charts: left as they were, {exc}")
    return done


def weekdays_between(start: dt.date, end: dt.date) -> int:
    """The weekdays after start, up to and including end."""
    return sum(1 for n in range(1, (end - start).days + 1) if (start + dt.timedelta(days=n)).weekday() < 5)


def record(updated: list[str], today: dt.date, path: pathlib.Path = STATUS) -> dict:
    """Note today as the last update of each project in updated. The file only
    changes when a project updates, so a quiet day makes no commit."""
    status = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    for name in PROJECTS:
        status.setdefault(name, {"last_updated": None})
        if name in updated:
            status[name]["last_updated"] = today.isoformat()
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(status, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    return status


def check(today: dt.date, outcomes: dict[str, str], path: pathlib.Path = STATUS, days: int = STALE_WEEKDAYS) -> tuple[list[str], list[str]]:
    """A table of how each project stands, and the projects that have gone
    more than `days` weekdays without an update."""
    status = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    rows = ["| Project | This run | Last on the site | Weekdays since |", "| --- | --- | --- | --- |"]
    stale = []
    for name in PROJECTS:
        last = (status.get(name) or {}).get("last_updated")
        since = weekdays_between(dt.date.fromisoformat(last), today) if last else None
        if since is None or since > days:
            stale.append(name)
        rows.append(f"| {name} | {outcomes.get(name, 'not run')} | {day(last) if last else 'never'} | {'' if since is None else since} |")
    return rows, stale


def main(argv: list[str]) -> int:
    today = dt.datetime.now(dt.timezone.utc).date()
    if len(argv) == 1 and not argv[0].startswith("-"):
        record(refresh(pathlib.Path(argv[0])), today)
        return 0
    if argv and argv[0] == "--check":
        outcomes = dict(arg.split("=", 1) for arg in argv[1:] if "=" in arg)
        rows, stale = check(today, outcomes)
        table = "\n".join(rows)
        print(table)
        summary = os.environ.get("GITHUB_STEP_SUMMARY")
        if summary:
            with open(summary, "a", encoding="utf-8") as f:
                f.write("## Live data\n\n" + table + "\n")
        if stale:
            print(f"::error::Not updated for more than {STALE_WEEKDAYS} weekdays: {', '.join(stale)}. "
                  "The site still shows their last good run; the project's step in this run says what went wrong.")
            return 1
        return 0
    print(__doc__)
    return 1


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
