# Sanjay Nair Finance Portfolio

This repository hosts 18 finance case studies across corporate finance, equity research, investment banking, private markets, credit and portfolio management, and the pages for ten Python projects, each with its own repository.

Each case presents its origin and model period alongside the question, structure, selected outputs, conclusion, public sources and limitations. Every case is about a real company, fund or deal, and each says where the work came from and which public sources it uses. Excel workbooks are kept private and are not included in this repository.

Project metadata and case pages are maintained as static site files.

## Portfolio coverage

- Private Equity, Venture Capital and Private Markets
- Investment Banking and M&A
- Credit Analysis and Treasury
- Equity Research, Valuation and Public Markets
- Corporate Finance and Financial Analysis
- Portfolio Management, Risk and Sustainable Investing

## Charts

The charts on the home page and the case pages are drawn in the browser by `assets/js/charts.js`, without a library, from numbers stored in each page. `opening.js` runs the opening screen, with a chart from each of the ten Python projects, and the strip, and `motion.css` holds the styles for all of it. The Electronic Arts, Apple and Verizon cases have sliders (`models.js` and `try.js`) that repeat the last step of the Excel model and give the same answers as its sensitivity tables. Visitors who ask their device for less motion get still charts.

## Live data

Nine of the code projects update themselves. Every weekday evening, `.github/workflows/live.yml` reruns the euro curve, UCITS, private credit, backtest, value screener, performance, LP secondaries, asset allocation and manager research projects with that day's public data: the ECB's curves, iShares' holdings and NAVs, FRED's rates, spreads and S&P 500 close, the latest stock and index fund prices, the companies' latest filings, and any report WSIB has posted since the last run. The value screener runs a second time on three small cap indexes, as a step of its own, so that either screen can fail without holding up the other. `live/refresh.py` then puts the new reports, figures and headline numbers on their pages, and fills the home page's opening charts, its strip of latest results and the small charts on the project cards. `code/live/opening.json` keeps the series behind the opening charts. The CLO's chart in it comes from BNY's April 2025 report and stays the same. If a source doesn't answer, the page keeps its last good run, and `code/live/status.json` keeps the day each project last updated. The job only fails, with an email from GitHub, when a project has gone more than three weekdays without an update. The private credit, value screener, LP secondaries and asset allocation projects read FRED through its API with the repository secret `FRED_API_KEY`. The value screener and the manager research project need the secret `SEC_USER_AGENT`, a name and email address, because the SEC asks every program that downloads from EDGAR to identify itself. The screener, the performance review, the LP secondaries, the asset allocation and the manager research projects keep their downloads between runs in the Actions cache. `live/constraints.txt` holds the package versions the projects were last tested with.

View the live portfolio at [sswnair.github.io](https://sswnair.github.io/).
