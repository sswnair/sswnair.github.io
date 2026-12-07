# Sanjay Nair Finance Portfolio

This repository hosts 22 finance case studies across corporate finance, equity research, investment banking, private markets, credit, real estate and portfolio management.

Each case presents its origin and model period alongside the question, structure, selected outputs, conclusion, public sources and limitations. Each case says whether it is academic work, the dissertation, or my own work on public data or hypothetical figures. Excel workbooks are kept private and are not included in this repository.

Project metadata and case pages are maintained as static site files.

## Portfolio coverage

- Private Equity, Venture Capital and Private Markets
- Real Estate and Private Equity Real Estate
- Investment Banking and M&A
- Credit Analysis and Treasury
- Equity Research, Valuation and Public Markets
- Corporate Finance and Financial Analysis
- Portfolio Management, Risk and Sustainable Investing

## Live data

Two of the code projects update themselves. Every weekday evening, `.github/workflows/live.yml` reruns the euro curve and UCITS projects with that day's public data, the ECB's curves and iShares' holdings and NAVs, and `live/refresh.py` puts the new reports, figures and headline numbers on their pages. If a source doesn't answer, the page keeps its last good run.

View the live portfolio at [sswnair.github.io](https://sswnair.github.io/).
