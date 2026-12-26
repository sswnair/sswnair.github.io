window.portfolioProjects = [
  {
    "id": "financial-statement-analysis",
    "group": "corporate-finance",
    "title": "NEXT and JD Sports Financial Statement Analysis",
    "eyebrow": "Financial statement analysis",
    "company": "NEXT plc and JD Sports Fashion plc",
    "decision": "Which retailer earns the better return on its capital, and does the profit turn into cash?",
    "short": "Two UK retailers compared on what they earn on capital, where the gap in returns comes from, and how far the headline profit can be trusted.",
    "featured": true,
    "verdict": "NEXT earns 29% on invested capital against 10% at JD Sports",
    "verdictTone": "positive",
    "conclusion": [
      "NEXT kept 19% of sales as operating profit before one-off items over the last twelve months, against 8% at JD Sports. In the year to January 2026 the margin explains 84% of the gap in return on equity. Borrowing explains none of it, because JD carries slightly more assets for each pound of equity.",
      "JD's headline profit needs care. It led with £852m for January 2026, 35% above the figure it reported, and the add-backs return each year. Cash does back the profit at both, with free cash flow at 89% of profit for NEXT and 98% for JD. The shares trade at 18.1 and 7.5 times this year's earnings. JD is cheap for a reason: it has cut its forecast twice in four months."
    ],
    "metrics": [
      [
        "NEXT return on capital",
        "29.2%",
        "After tax, last twelve months"
      ],
      [
        "JD Sports return on capital",
        "9.5%",
        "After tax, last twelve months"
      ],
      [
        "JD headline above reported",
        "35%",
        "Profit before tax, January 2026"
      ],
      [
        "Price / earnings",
        "18.1x and 7.5x",
        "NEXT and JD, this year's forecast"
      ]
    ],
    "architecture": [
      "Five income periods and six balance sheets for each company",
      "Margins, debt, interest cover and inventory days",
      "Return on equity split into five steps",
      "Return on invested capital, worked out from both sides of the balance sheet",
      "NEXT's loan book separated from its shops",
      "Cash conversion, accruals and the Beneish M-score"
    ],
    "tested": [
      "Profit, assets and net debt against the published accounts",
      "JD's free cash flow against its own £462m",
      "NEXT's earnings per share against its own forecast"
    ],
    "risks": [
      "The two companies define one-off items in different ways. I follow each company's own disclosure.",
      "NEXT lends to its customers, so part of its debt and profit belongs to a loan book.",
      "The value of options held by JD's minority owners moves its profit every year. I leave that out of operating profit.",
      "This is my own reading of the accounts and is not investment advice."
    ],
    "sources": [
      [
        "NEXT results, year to January 2026",
        "https://www.nextplc.co.uk/~/media/Files/N/next-plc-v4/documents/2026/year-end-results-january2026.pdf"
      ],
      [
        "NEXT half-year results, July 2026",
        "https://www.nextplc.co.uk/~/media/Files/N/next-plc-v4/documents/2026/half-year-results-july2026.pdf"
      ],
      [
        "NEXT trading statement, November 2026",
        "https://www.nextplc.co.uk/~/media/Files/N/next-plc-v4/documents/2026/trading-statement-nov-26.pdf"
      ],
      [
        "JD Sports full-year results 2025/26",
        "https://www.jdplc.com/wp-content/uploads/2026/05/20260507-2025_26-Full-year-results_RNS_vF.pdf"
      ],
      [
        "JD Sports half-year results 2026/27",
        "https://www.jdplc.com/half-year-results-2026-27/"
      ],
      [
        "JD Sports trading statement, November 2026",
        "https://www.jdplc.com/q3-2026-27-trading-statement/"
      ]
    ],
    "images": [
      [
        "assets/models/financial-statement-analysis-summary.svg",
        "Summary of margins, returns, debt and price multiples"
      ],
      [
        "assets/models/financial-statement-analysis-dupont.svg",
        "Return on equity in five steps, and where the gap comes from"
      ],
      [
        "assets/models/financial-statement-analysis-roic.svg",
        "Return on invested capital for both companies"
      ],
      [
        "assets/models/financial-statement-analysis-cash-quality.svg",
        "Cash conversion, accruals and headline profit against reported"
      ]
    ],
    "findingTitle": "What the accounts show",
    "contribution": "This began as a team assignment during my MSc. The model on this page is a full rebuild from December 2026, using the two companies' own reports.",
    "contributionKicker": "Project context",
    "contributionTitle": "Where it started",
    "architectureTitle": "Analysis",
    "testedTitle": "Checks",
    "limitsTitle": "Limits to the comparison",
    "buildTitle": "How I compared them",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Ratios, returns and cash",
    "outputsIntro": "The five-step sheet shows how much of the gap comes from margin. The cash sheet shows what JD adds back to reach its headline profit.",
    "limitsKicker": "Comparison limits",
    "basis": "Public data",
    "asOf": "Accounts to August 1, 2026; prices at December 24, 2026"
  },
  {
    "id": "three-statement",
    "group": "corporate-finance",
    "title": "Microsoft Three-Statement Model",
    "eyebrow": "Integrated financial modeling",
    "company": "Microsoft",
    "decision": "What does capital spending on this scale do to Microsoft's margins, cash flow and return on capital?",
    "short": "Microsoft's income statement, balance sheet and cash flow carried to 2031, to see what more than $200bn of capital spending a year does to margins, cash and returns.",
    "featured": true,
    "verdict": "Free cash flow falls to $41bn in FY2027 before it recovers",
    "verdictTone": "caution",
    "conclusion": [
      "Capital spending, leases included, goes from $141bn in FY2026 to $207bn in FY2027. Depreciation follows it, and gross margin slips from 67.9% to 64.8% by FY2028. Operating margin still edges up to 48.0%, because operating expenses grow more slowly than revenue.",
      "Free cash flow drops to $41bn in FY2027, 27% of net income. Count leased data centers as spending and it is $12bn. By FY2031 free cash flow is back to $232bn, but return on invested capital settles at 28%, down from 33%. My FY2027 earnings of $20.05 a share are 3 cents below the average analyst estimate."
    ],
    "metrics": [
      [
        "FY2027E revenue",
        "$396.1bn",
        "19.4% above FY2026"
      ],
      [
        "FY2027E free cash flow",
        "$41.0bn",
        "$67.0bn in FY2026"
      ],
      [
        "FY2027E earnings per share",
        "$20.05",
        "Analysts' average: $20.08"
      ],
      [
        "Return on invested capital",
        "28.1%",
        "FY2031E, from 33.0% in FY2026"
      ]
    ],
    "architecture": [
      "Revenue in three cases: slower demand, base and stronger demand",
      "Capital spending, finance leases and depreciation",
      "Working capital, unearned revenue and deferred tax",
      "Buybacks, dividends and share count",
      "New bonds when cash falls below a set minimum",
      "Three linked statements for eight fiscal years"
    ],
    "tested": [
      "Balance sheet and cash tie in every year",
      "Reported years against the 10-K totals",
      "The September 2026 quarter against the full-year forecast"
    ],
    "risks": [
      "Everything rests on demand for AI capacity. The slower case shows what happens to returns if it fades.",
      "Microsoft changed its segments in September 2026 and has not restated full years, so I forecast from the split between products and services.",
      "No gains or losses on the OpenAI stake are forecast.",
      "The forecast is mine and is not Microsoft guidance."
    ],
    "sources": [
      [
        "Microsoft 10-K, FY2026",
        "https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/"
      ],
      [
        "Microsoft 10-K, FY2025",
        "https://www.sec.gov/Archives/edgar/data/789019/000095017025100235/"
      ],
      [
        "Microsoft 10-Q, September 2026",
        "https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/"
      ],
      [
        "Microsoft earnings call, October 2026",
        "https://stockanalysis.com/stocks/msft/transcripts/718712-q1-2027/"
      ]
    ],
    "images": [
      [
        "assets/models/three-statement-summary.svg",
        "Forecast summary with capital spending, margins and return on capital"
      ],
      [
        "assets/models/three-statement-income-statement.svg",
        "Income statement from FY2024 to FY2031"
      ],
      [
        "assets/models/three-statement-balance-sheet.svg",
        "Balance sheet from FY2024 to FY2031"
      ],
      [
        "assets/models/three-statement-cash-flow.svg",
        "Cash flow statement and free cash flow after leases"
      ]
    ],
    "findingTitle": "What the forecast says",
    "architectureTitle": "Linked schedules",
    "testedTitle": "Model checks",
    "limitsTitle": "What could change the forecast",
    "buildTitle": "How the statements link",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "The summary and the three statements",
    "outputsIntro": "Blue cells are typed inputs, black cells are formulas and green cells link to another sheet.",
    "limitsKicker": "Forecast limits",
    "basis": "Public data",
    "asOf": "FY2026 10-K and the September 2026 quarter; forecast to FY2031"
  },
  {
    "id": "budgeting-fpa",
    "group": "corporate-finance",
    "title": "Walmart Budget, Variance and Cash Forecast",
    "eyebrow": "Budgeting and FP&A",
    "company": "Walmart",
    "decision": "Walmart is ahead of budget after nine months. How much of that will last, and where will the year end?",
    "short": "Walmart's February guidance turned into a budget by segment and quarter, then set against nine months of results to see how much of the profit beat will last.",
    "featured": false,
    "verdict": "Profit is $1,055m ahead of budget, and $51m of that is underlying",
    "verdictTone": "caution",
    "conclusion": [
      "Adjusted operating income for the nine months to October 2026 is $24.8bn against a budget of $23.8bn. Tariff refunds gave about $584m of the difference and a weaker dollar gave $419m. What is left is 0.2% of the budget.",
      "Cash is the weak spot. Capital spending is already $4.6bn over budget, so I expect free cash flow to end the year about $4.2bn short even with profit ahead. My forecast for adjusted earnings is $2.89 a share, against $2.83 in the budget and November guidance of $2.84 to $2.89."
    ],
    "metrics": [
      [
        "Profit against budget",
        "+$1,055m",
        "Adjusted operating income, nine months"
      ],
      [
        "Underlying beat",
        "$51m",
        "Without tariff refunds and currency"
      ],
      [
        "Capital spending over budget",
        "$4.6bn",
        "Nine months"
      ],
      [
        "Full-year earnings per share",
        "$2.89",
        "My forecast; budget $2.83"
      ]
    ],
    "architecture": [
      "February guidance spread by segment and quarter",
      "Results adjusted for one-off items the way Walmart does it",
      "Variances by segment, line and quarter",
      "Profit bridge: sales, gross margin, other income and operating costs",
      "U.S. sales split into transactions and average ticket",
      "Fourth-quarter forecast, cash flow and working capital"
    ],
    "tested": [
      "Sales, profit and earnings per share against each earnings release",
      "The bridge from budget to reported operating income",
      "Budget and outlook inside Walmart's published ranges"
    ],
    "risks": [
      "Walmart does not publish a budget. I use its guidance of February 19, 2026, the plan it gave investors.",
      "The split by segment and quarter is mine and follows last year's pattern.",
      "The tariff refund is worked out from what Walmart said about growth with and without it, so it is approximate.",
      "The fourth quarter is my forecast."
    ],
    "sources": [
      [
        "Walmart release, Q4 fiscal 2026",
        "https://www.sec.gov/Archives/edgar/data/104169/000010416926000032/"
      ],
      [
        "Walmart release, Q1 fiscal 2027",
        "https://www.sec.gov/Archives/edgar/data/104169/000010416926000095/"
      ],
      [
        "Walmart release, Q2 fiscal 2027",
        "https://www.sec.gov/Archives/edgar/data/104169/000010416926000145/"
      ],
      [
        "Walmart release, Q3 fiscal 2027",
        "https://www.sec.gov/Archives/edgar/data/104169/000010416926000168/"
      ],
      [
        "Walmart 10-K, fiscal 2026",
        "https://www.sec.gov/Archives/edgar/data/104169/000010416926000055/"
      ],
      [
        "Walmart 10-Q, October 2026",
        "https://www.sec.gov/Archives/edgar/data/104169/000010416926000174/"
      ]
    ],
    "images": [
      [
        "assets/models/budgeting-fpa-summary.svg",
        "Nine months against budget and the full-year outlook"
      ],
      [
        "assets/models/budgeting-fpa-variance.svg",
        "Actual against budget by segment and quarter"
      ],
      [
        "assets/models/budgeting-fpa-profit-bridge.svg",
        "Bridge from budget to actual profit"
      ],
      [
        "assets/models/budgeting-fpa-cash-and-capex.svg",
        "Capital spending, cash flow and working capital against budget"
      ]
    ],
    "findingTitle": "What the variances show",
    "architectureTitle": "Planning schedules",
    "testedTitle": "Checks",
    "limitsTitle": "Limits to the budget",
    "buildTitle": "How the variances are explained",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Budget, variances and cash",
    "outputsIntro": "The bridge splits the profit beat by segment into sales, gross margin, other income, costs and currency.",
    "limitsKicker": "Planning limits",
    "basis": "Public data",
    "asOf": "Fiscal 2027, nine months to October 31, 2026"
  },
  {
    "id": "siemens-corporate-finance",
    "group": "corporate-finance",
    "title": "Siemens Corporate Finance and Capital Allocation",
    "eyebrow": "Corporate finance",
    "company": "Siemens",
    "decision": "After the Healthineers spin-off, how much could Siemens borrow, and what should it do with the room?",
    "short": "Siemens plans to hand 34% of Healthineers to its shareholders and get about €12bn of loans repaid. This works out how much it could then borrow, and what the money is best spent on.",
    "featured": false,
    "verdict": "The spin-off leaves net cash and about €24bn of room to borrow",
    "verdictTone": "positive",
    "conclusion": [
      "Healthineers repays about €12bn of loans. That turns €4.8bn of industrial net debt into net cash of €4.3bn by September 2027. On my plan Siemens could borrow €23.7bn more by fiscal 2028 and stay inside its own limit of 1.5 times EBITDA and S&P's level for the AA- rating. That is 13% of its market value after the spin-off.",
      "A further €10bn buyback would add 2.1% to fiscal 2028 earnings per share. That is modest, because the shares trade at 23 times earnings. Growth looks like the better use: the remaining businesses earned 17.6% on capital in fiscal 2026 against a cost of about 9.9%. The market already expects a lot, since the price needs free cash flow to grow 5.3% a year forever."
    ],
    "metrics": [
      [
        "Room to borrow",
        "€23.7bn",
        "Fiscal 2028, inside both limits"
      ],
      [
        "Industrial net cash",
        "€4.3bn",
        "September 2027E"
      ],
      [
        "Gain from a €10bn buyback",
        "+2.1%",
        "Fiscal 2028 earnings per share"
      ],
      [
        "Cost of capital",
        "9.9%",
        "Return on capital: 17.6%"
      ]
    ],
    "architecture": [
      "Four years of results, with and without Healthineers",
      "Cost of capital at different levels of debt",
      "Forecast to fiscal 2029 for the three remaining businesses",
      "Spin-off: loans repaid and value handed to shareholders",
      "Net debt after dividends, buybacks and acquisitions",
      "Room to borrow under Siemens' limit and S&P's"
    ],
    "tested": [
      "Net debt, profit and ROCE against the annual report",
      "Fiscal 2027 inside company guidance and S&P's EBITDA range",
      "Buybacks of €5bn to €20bn"
    ],
    "risks": [
      "Shareholders vote on the spin-off in February 2027. Everything after that date assumes it goes ahead.",
      "Healthineers owes €13.9bn but may repay less than face value. I use the €12bn Siemens shows in its presentation.",
      "Growth and margins after fiscal 2027 are my assumptions.",
      "This is a study of the balance sheet and is not investment advice."
    ],
    "sources": [
      [
        "Siemens Annual Financial Report, fiscal 2026",
        "https://assets.new.siemens.com/siemens/assets/api/uuid:314c9563-af4a-46dd-9a40-542ee9913955/Annual-Financial-Report-FY2026.pdf"
      ],
      [
        "Siemens Q4 earnings release",
        "https://assets.new.siemens.com/siemens/assets/api/uuid:16651110-e5c9-4b73-91bd-e6fa7217c75f/2026-q4-earnings-release-en.pdf"
      ],
      [
        "Siemens results presentation",
        "https://assets.new.siemens.com/siemens/assets/api/uuid:9ae98ef3-c21e-4485-906c-6d4264960796/4-and-Full-Year-FY-2026-Presentation.pdf"
      ],
      [
        "Spin-off agreement",
        "https://www.siemens-healthineers.com/press/releases/separation"
      ],
      [
        "Siemens Healthineers Annual Report 2026",
        "https://assets.new.siemens.com/siemens/assets/api/uuid:3439fcfc-9d6b-483c-add4-c25966096117/siemens-healthineers-ir-annual-report-2026.pdf"
      ],
      [
        "Damodaran, equity risk premium",
        "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/home.htm"
      ]
    ],
    "images": [
      [
        "assets/models/siemens-corporate-finance-summary.svg",
        "Summary of net debt, earnings and room to borrow"
      ],
      [
        "assets/models/siemens-corporate-finance-outlook.svg",
        "Forecast for the three remaining businesses"
      ],
      [
        "assets/models/siemens-corporate-finance-spin-off.svg",
        "What the spin-off does to net debt and the share price"
      ],
      [
        "assets/models/siemens-corporate-finance-capital-plan.svg",
        "Net debt plan, borrowing limits and extra buybacks"
      ]
    ],
    "findingTitle": "What the spin-off changes",
    "contribution": "This began as a team assignment during my MSc. The model on this page is a full rebuild from December 2026, using Siemens' own reports.",
    "contributionKicker": "Project context",
    "contributionTitle": "Where it started",
    "architectureTitle": "Analysis",
    "testedTitle": "Checks",
    "limitsTitle": "What the plan depends on",
    "buildTitle": "How I sized the room to borrow",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Forecast, spin-off and capital plan",
    "outputsIntro": "The capital plan shows net debt after dividends, buybacks and acquisitions, and what an extra buyback does to earnings per share.",
    "limitsKicker": "Capital allocation limits",
    "basis": "Public data",
    "asOf": "Fiscal 2026 results; prices at December 23, 2026"
  },
  {
    "id": "dcf-valuation",
    "group": "equity-research",
    "title": "Apple DCF Valuation",
    "eyebrow": "Equity valuation",
    "company": "Apple",
    "decision": "What is Apple worth on its own cash flows, and what does the market price assume?",
    "short": "Ten years of Apple cash flows in three cases, discounted at 9.8%, then run backward to see how much growth the share price needs.",
    "featured": true,
    "verdict": "My cases average $177.50 a share against a price of $345.67",
    "verdictTone": "caution",
    "conclusion": [
      "The base case gives $186 a share, the downside $119 and the upside $244. At $345.67 the market is paying 86% more than my base case, and more than the upside.",
      "Run backward, the price needs free cash flow to grow 14.9% a year for ten years. It grew 4.4% a year from FY2022 to FY2026. Someone buying at this price earns about 6.8% a year on my forecast. A 10-year Treasury at 5.0% does much of the damage: half a point off the discount rate adds about $15 a share."
    ],
    "metrics": [
      [
        "Value per share",
        "$177.50",
        "Weighted average of three cases"
      ],
      [
        "Share price",
        "$345.67",
        "December 24, 2026"
      ],
      [
        "Growth the price needs",
        "14.9%",
        "Free cash flow, a year for ten years"
      ],
      [
        "WACC",
        "9.8%",
        "Growth after FY2036: 3.5%"
      ]
    ],
    "architecture": [
      "Five years of 10-K figures",
      "Sales by product line, margins and stock pay",
      "Downside, base and upside cases worked out side by side",
      "Cost of capital from a 60-month beta",
      "Terminal value that pays for its own growth",
      "Reverse DCF for the growth and return in the price"
    ],
    "tested": [
      "WACC and long-run growth",
      "WACC and operating margin",
      "What common shortcuts would do to the value"
    ],
    "risks": [
      "Growth, margins, long-run growth and the case weights are my assumptions. Yellow cells mark them.",
      "The terminal value is 56% of enterprise value.",
      "Lower interest rates or a new source of growth would close part of the gap.",
      "This is my own work for my portfolio and is not investment advice."
    ],
    "sources": [
      [
        "Apple 10-K, FY2026",
        "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/"
      ],
      [
        "Apple 10-K, FY2025",
        "https://www.sec.gov/Archives/edgar/data/320193/000032019325000079/"
      ],
      [
        "Apple 10-K, FY2024",
        "https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/"
      ],
      [
        "Damodaran, equity risk premium",
        "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/home.htm"
      ]
    ],
    "images": [
      [
        "assets/models/dcf-valuation-summary.svg",
        "Value per share in three cases against the market price"
      ],
      [
        "assets/models/dcf-valuation-cases.svg",
        "Downside, base and upside forecasts to FY2036"
      ],
      [
        "assets/models/dcf-valuation-value.svg",
        "From free cash flow to enterprise value and value per share"
      ],
      [
        "assets/models/dcf-valuation-sensitivity.svg",
        "Value per share by WACC, long-run growth and margin"
      ]
    ],
    "findingTitle": "What Apple is worth on these numbers",
    "architectureTitle": "Valuation build",
    "testedTitle": "Sensitivity work",
    "limitsTitle": "What could change the valuation",
    "buildTitle": "How the value is built",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Cases, value and sensitivity",
    "outputsIntro": "The three cases run side by side. The last table shows what common shortcuts would do to the answer.",
    "limitsKicker": "Valuation limits",
    "basis": "Public data",
    "asOf": "FY2026 10-K; share price at December 24, 2026"
  },
  {
    "id": "comparable-companies",
    "group": "equity-research",
    "title": "Microsoft Comparable Companies",
    "eyebrow": "Trading comparables",
    "company": "Microsoft and eight listed peers",
    "decision": "Is Microsoft priced like a cloud platform or like a software company?",
    "short": "Four cloud platforms and four software companies, all on the last twelve months and all after stock pay, to see which group the market puts Microsoft in.",
    "featured": false,
    "verdict": "The market prices Microsoft like a cloud platform",
    "verdictTone": "neutral",
    "conclusion": [
      "Microsoft trades at 21.0 times 2027 earnings after stock pay. The cloud platforms sit at 20.8 times and application software at 14.1 times. Peer multiples put a share at $289 to $469 with a middle of $378, against a price of $466.63.",
      "Software has been marked down hard. Adobe trades at 8.7 times and Salesforce at 12.6 times, because investors doubt that revenue sold by the seat survives AI agents. If that view reached Microsoft 365, the software multiple points to about $313 a share."
    ],
    "metrics": [
      [
        "Peer value per share",
        "$378",
        "Middle of $289 to $469"
      ],
      [
        "Share price",
        "$466.63",
        "December 24, 2026"
      ],
      [
        "Microsoft price / earnings",
        "21.0x",
        "2027, after stock pay"
      ],
      [
        "Software median",
        "14.1x",
        "Cloud platforms: 20.8x"
      ]
    ],
    "architecture": [
      "Last twelve months for nine companies, from their own filings",
      "Enterprise value after leases, preferred stock and private stakes",
      "Analyst estimates moved to calendar 2027",
      "Multiples with stock pay treated as a cost",
      "Regression of revenue multiples on growth plus margin",
      "Sum of the parts on segment profit"
    ],
    "tested": [
      "Twelve-month revenue against four quarters as announced",
      "Equity value against market data",
      "Any peer can be switched off to see the effect"
    ],
    "risks": [
      "Eight peers is a small group, and the list is my judgment.",
      "Amazon's depreciation includes video content and leases, which flatters its EBITDA. EV/EBIT avoids that.",
      "Private AI stakes come out of enterprise value at the figure each company reports.",
      "This is a study of multiples and is not investment advice."
    ],
    "sources": [
      [
        "Microsoft filings",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=789019"
      ],
      [
        "Alphabet filings",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1652044"
      ],
      [
        "Amazon filings",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1018724"
      ],
      [
        "Meta filings",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1326801"
      ],
      [
        "Oracle filings",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1341439"
      ],
      [
        "Salesforce filings",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1108524"
      ],
      [
        "Adobe filings",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=796343"
      ],
      [
        "ServiceNow filings",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1373715"
      ],
      [
        "Intuit filings",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=896878"
      ]
    ],
    "images": [
      [
        "assets/models/comparable-companies-summary.svg",
        "Multiples by peer group and the value of a Microsoft share"
      ],
      [
        "assets/models/comparable-companies-multiples.svg",
        "Trading multiples for Microsoft and eight peers"
      ],
      [
        "assets/models/comparable-companies-regression.svg",
        "EV / revenue against growth plus margin"
      ],
      [
        "assets/models/comparable-companies-valuation.svg",
        "Value per share by method, with a sum of the parts"
      ]
    ],
    "findingTitle": "What the multiples say",
    "architectureTitle": "Peer analysis",
    "testedTitle": "Checks",
    "limitsTitle": "Where the comparison can mislead",
    "buildTitle": "How the peers are compared",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Multiples and value per share",
    "outputsIntro": "Any peer can be switched off in the yellow column. The regression leaves Microsoft out, then reads its multiple off the line.",
    "limitsKicker": "Peer-set limits",
    "basis": "Public data",
    "asOf": "Prices at December 24, 2026; last twelve months from SEC filings"
  },
  {
    "id": "precedent-transactions",
    "group": "investment-banking",
    "title": "Software Precedent Transactions",
    "eyebrow": "Transaction valuation",
    "company": "Salesforce's offer for Braze",
    "decision": "Is $47.50 a share a fair price for Braze?",
    "short": "Salesforce agreed in October 2026 to buy Braze for $47.50 a share. This sets the offer against 143 software deals since 2011, most of them taken from the lists advisers publish in merger filings.",
    "featured": false,
    "verdict": "The $47.50 offer is 11% below the middle of what past deals suggest",
    "verdictTone": "neutral",
    "conclusion": [
      "Past deals put a Braze share between $38 and $60, with a middle of $53. Since 2023 buyers have paid a median 6.5 times next year's revenue for software companies growing at a similar pace. Salesforce is paying 5.7 times, and only 3 of those 15 deals were cheaper.",
      "Marketing software is the counterargument. Adobe paid 3.4 times for Semrush and Publicis 2.4 times for LiveRamp, both within a year of this deal. The 58% premium also flatters the offer: the stock had fallen to $15.79 in February 2026, and the board decided not to contact other buyers. I would call the price acceptable but not generous."
    ],
    "metrics": [
      [
        "Middle value per share",
        "$53.29",
        "Range $38.30 to $60.45"
      ],
      [
        "Offer",
        "$47.50",
        "58% premium, in cash"
      ],
      [
        "Offer multiple",
        "5.7x",
        "Next-12-month revenue"
      ],
      [
        "Deals in the list",
        "143",
        "Software, 2011 to 2026"
      ]
    ],
    "architecture": [
      "Deals from the advisers' lists in six merger filings",
      "Seven recent deals worked out from the filings themselves",
      "Filters for date, expected growth and type of buyer",
      "Medians and quartiles by group, year and growth rate",
      "Value per share after net cash and dilution",
      "The bank's cash flow range rebuilt from Braze's plan"
    ],
    "tested": [
      "The rebuilt cash flow range of $34.78 to $50.54 against the published $34.75 to $50.55",
      "Enterprise value against Salesforce's own figure",
      "My recent multiples against the advisers' ranges"
    ],
    "risks": [
      "Next-year revenue in the lists is analysts' view on the day of each deal, so it carries the mood of the time.",
      "Growth is worked out from multiples rounded to one decimal, so it is approximate.",
      "Ten of the 14 deals on the bank's marketing list are from 2018 or before.",
      "The deal had not closed when this was written. This is a study of the price, not advice on how to vote or invest."
    ],
    "sources": [
      [
        "Braze merger proxy",
        "https://www.sec.gov/Archives/edgar/data/1676238/000114036126045933/"
      ],
      [
        "Salesforce and Braze 8-K",
        "https://www.sec.gov/Archives/edgar/data/1676238/000095010326015850/"
      ],
      [
        "CyberArk 6-K, deal list",
        "https://www.sec.gov/Archives/edgar/data/1598110/000110465925106346/"
      ],
      [
        "PROS proxy, deal list",
        "https://www.sec.gov/Archives/edgar/data/1392972/000119312525262697/"
      ],
      [
        "Splunk proxy, deal list",
        "https://www.sec.gov/Archives/edgar/data/1353283/000114036123050211/"
      ],
      [
        "Semrush proxy, deal list",
        "https://www.sec.gov/Archives/edgar/data/1831840/000162828025059012/"
      ],
      [
        "OneStream information statement",
        "https://www.sec.gov/Archives/edgar/data/1889956/000119312526079612/"
      ]
    ],
    "images": [
      [
        "assets/models/precedent-transactions-summary.svg",
        "Value of a Braze share by method against the offer"
      ],
      [
        "assets/models/precedent-transactions-statistics.svg",
        "Revenue multiples by group, year, growth and buyer"
      ],
      [
        "assets/models/precedent-transactions-valuation.svg",
        "From deal multiples to a price per share"
      ],
      [
        "assets/models/precedent-transactions-bank-check.svg",
        "The bank's price ranges and cash flow value rebuilt"
      ]
    ],
    "findingTitle": "How the offer compares",
    "architectureTitle": "Transaction analysis",
    "testedTitle": "Checks",
    "limitsTitle": "Limits of the deal set",
    "buildTitle": "How the deals are chosen and used",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Deal multiples and implied value",
    "outputsIntro": "The last sheet rebuilds the bank's published price ranges, which confirms the share count, net cash and revenue behind them.",
    "limitsKicker": "Deal-set limits",
    "basis": "Public data",
    "asOf": "Offer of October 19, 2026; share price at December 24, 2026"
  },
  {
    "id": "option-pricing",
    "group": "equity-research",
    "title": "Apple Option Pricing and Greeks",
    "eyebrow": "Derivatives valuation",
    "company": "Apple options",
    "decision": "What risk are Apple options pricing, and can a model match the quoted prices?",
    "short": "132 Apple option quotes solved for implied volatility, American puts priced on a binomial tree and tested against the market, then a collar on 100 shares.",
    "featured": false,
    "verdict": "The model prices 6 of 8 American puts inside the market's bid and ask",
    "verdictTone": "positive",
    "conclusion": [
      "Two-month options price volatility at 25.1%. Apple has moved at 21.7% over the last 60 days, so options look expensive against recent history. The jump in variance across the January expiries points to a move of about 3.4% on results day, or $12 a share.",
      "The right to exercise early is worth $1.72 on the December 2027 350 put. Using only the call quotes, the tree puts 6 of 8 puts at that expiry inside the quoted bid and ask, with an average gap to the middle of $0.24. A European formula misses by $1.88."
    ],
    "metrics": [
      [
        "Implied volatility",
        "25.1%",
        "February 2027, at the forward"
      ],
      [
        "Move priced for results",
        "3.4%",
        "January 2027, one standard deviation"
      ],
      [
        "Early exercise",
        "$1.72",
        "December 2027 350 put"
      ],
      [
        "Collar to June 2027",
        "-10.5% to +12.6%",
        "Costs 0.2% of the share price"
      ]
    ],
    "architecture": [
      "Quotes at nine expiries, from three weeks to two years",
      "Forwards from put-call parity and from dividends and rates",
      "Implied volatility solved quote by quote",
      "A fitted smile for each expiry",
      "60-step binomial tree for American prices",
      "Greeks and a collar for a holder of 100 shares"
    ],
    "tested": [
      "The tree against Black-Scholes and a closed-form American price",
      "Delta and vega by formula and by moving the price",
      "Put prices built without looking at the put quotes"
    ],
    "risks": [
      "Quotes are from the close of a shortened session. They are fine for a study and too stale to trade on.",
      "The smile uses the European formula on out-of-the-money quotes, where early exercise is worth little.",
      "Commissions and tax are left out of the collar.",
      "The figures belong to December 24, 2026. Volatility and rates move every day."
    ],
    "sources": [
      [
        "Apple option chain, Yahoo Finance",
        "https://finance.yahoo.com/quote/AAPL/options"
      ],
      [
        "Treasury yields, Yahoo Finance",
        "https://finance.yahoo.com/quote/%5ETNX"
      ],
      [
        "SOFR, New York Fed",
        "https://www.newyorkfed.org/markets/reference-rates/sofr"
      ]
    ],
    "images": [
      [
        "assets/models/option-pricing-summary.svg",
        "Implied volatility, the priced contract and the collar"
      ],
      [
        "assets/models/option-pricing-term-structure.svg",
        "Forwards, volatility and smile by expiry"
      ],
      [
        "assets/models/option-pricing-greeks.svg",
        "Greeks and profit on one contract by price and volatility"
      ],
      [
        "assets/models/option-pricing-collar.svg",
        "Cost and payoff of the collar"
      ]
    ],
    "findingTitle": "What the quotes say",
    "architectureTitle": "Option-pricing build",
    "testedTitle": "Checks",
    "limitsTitle": "Limits of the pricing",
    "buildTitle": "How the options are priced",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Volatility, Greeks and the collar",
    "outputsIntro": "The volatility curve and the smile come from the solved quotes. The Greeks show what one contract gains or loses as price and volatility move.",
    "limitsKicker": "Pricing limits",
    "basis": "Public data",
    "asOf": "132 option quotes at the December 24, 2026 close"
  },
  {
    "id": "ma-merger",
    "group": "investment-banking",
    "title": "Cisco and Splunk Merger Analysis",
    "eyebrow": "M&A",
    "company": "Cisco acquisition of Splunk",
    "decision": "Did Splunk add to Cisco's earnings, and was it worth $157 a share?",
    "short": "Cisco paid about $28bn for Splunk in March 2024. This rebuilds the deal from the merger proxy and the filings since: purchase accounting, earnings per share, value, and how it has gone.",
    "featured": true,
    "verdict": "Adjusted EPS gains 13 cents in fiscal 2026 and reported EPS loses 24",
    "verdictTone": "neutral",
    "conclusion": [
      "Cisco paid 21.8 times Splunk's planned operating income for the first full year, a 31% premium. On the main forecast Splunk was worth about $165 a share, so $157 already gave its holders nearly all of the value in the plan. On the most careful forecast it was worth $121.",
      "The gain in adjusted earnings comes from cheap funding. The debt costs 3.7% after tax and Splunk's plan earns 5.6% on the price. After stock pay, the return in fiscal 2026 is 3.9%, far below the 12.6% cost of capital Splunk's own advisers used. I estimate that Splunk ran 4% ahead of plan in fiscal 2025 and 11% behind it in fiscal 2026, as customers moved from licenses to cloud subscriptions."
    ],
    "metrics": [
      [
        "Adjusted EPS, fiscal 2026",
        "+$0.13",
        "On plan; leaves out stock pay and amortization"
      ],
      [
        "Reported EPS, fiscal 2026",
        "($0.24)",
        "After stock pay and amortization"
      ],
      [
        "Value per Splunk share",
        "$165",
        "Main forecast; price paid $157"
      ],
      [
        "New goodwill",
        "$19.3bn",
        "At closing"
      ]
    ],
    "architecture": [
      "Price, sources and uses of cash, and seven series of notes",
      "Purchase accounting and the combined balance sheet",
      "Splunk's three board forecasts moved to Cisco's fiscal year",
      "Adjusted and reported EPS to fiscal 2027",
      "Cash flow value and the return on the price paid",
      "Splunk's results since closing, estimated"
    ],
    "tested": [
      "Purchase price and goodwill against the 10-K",
      "The fiscal 2024 effect on reported EPS against Cisco's own figure",
      "Value per share inside Morgan Stanley's published ranges"
    ],
    "risks": [
      "Cisco published the effect on earnings for fiscal 2024 only. Later years are my estimates, built on Splunk's plan.",
      "Cisco no longer reports Splunk on its own. My estimate rests on how fast Cisco's other security products grew.",
      "Cisco has not published synergies, so the model carries none.",
      "The 12.6% discount rate is the middle of the range Morgan Stanley used."
    ],
    "sources": [
      [
        "Splunk merger proxy",
        "https://www.sec.gov/Archives/edgar/data/1353283/000114036123050211/"
      ],
      [
        "Cisco 10-K, fiscal 2024",
        "https://www.sec.gov/Archives/edgar/data/858877/000085887724000017/"
      ],
      [
        "Cisco 8-K on the deal",
        "https://www.sec.gov/Archives/edgar/data/858877/000119312523239165/"
      ],
      [
        "Cisco 8-K on the senior notes",
        "https://www.sec.gov/Archives/edgar/data/858877/000119312524046231/"
      ],
      [
        "Cisco Q4 fiscal 2024 release",
        "https://www.sec.gov/Archives/edgar/data/858877/000119312524200636/"
      ],
      [
        "Cisco 10-Q, October 2026",
        "https://www.sec.gov/Archives/edgar/data/858877/000085887726000132/"
      ]
    ],
    "images": [
      [
        "assets/models/ma-merger-summary.svg",
        "Effect on EPS and value per Splunk share"
      ],
      [
        "assets/models/ma-merger-eps.svg",
        "What Splunk adds to Cisco's adjusted and reported EPS"
      ],
      [
        "assets/models/ma-merger-value.svg",
        "Value of Splunk on its three forecasts"
      ],
      [
        "assets/models/ma-merger-since-closing.svg",
        "Splunk revenue against plan since closing"
      ]
    ],
    "findingTitle": "What the deal did",
    "architectureTitle": "Transaction build",
    "testedTitle": "Checks",
    "limitsTitle": "What could change the result",
    "buildTitle": "How I rebuilt the transaction",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Earnings, value and results since closing",
    "outputsIntro": "The EPS sheet goes from Splunk's plan to Cisco's adjusted and reported earnings. The last sheet sets that plan against what has happened.",
    "limitsKicker": "Deal limits",
    "basis": "Public data",
    "asOf": "Closed March 18, 2024; results through fiscal 2026"
  },
  {
    "id": "listed-private-equity-dissertation",
    "group": "private-markets",
    "title": "Private Market Liquidity in Public View",
    "eyebrow": "MSc Finance dissertation",
    "company": "Trinity College Dublin",
    "decision": "Are UK interest-rate changes associated with wider listed private equity discounts, and do public prices lead later NAV marks?",
    "short": "Do rate shocks widen the discount on listed private equity? Across 25 London-listed vehicles they do, and the discount widens before the NAV marks move.",
    "outputsTitle": "Panel results and price-discovery evidence",
    "outputsIntro": "The panel summary, inference checks and discount-quintile results contain the evidence behind the research conclusion.",
    "accessTitle": "Dissertation access",
    "accessNote": "The dissertation, regression workbook, analysis script and source dataset are maintained privately. A live walkthrough can be provided during an interview.",
    "featured": true,
    "verdict": "Discounts carry information about later NAV marks",
    "verdictTone": "neutral",
    "conclusion": [
      "In a fund fixed-effects panel, a one percentage point rise in the 10-year gilt yield is associated with a price-to-NAV discount 6.1 percentage points wider. The estimate is significant under Driscoll-Kraay inference (p = 0.033) and marginal under fund-and-quarter clustering (p = 0.076), so it is treated as associational rather than causal.",
      "The central result is that current discounts forecast next-quarter NAV returns. The deepest-discount quintile averages −1.0%, versus +4.2% for the narrowest, a 5.2 percentage point endpoint spread. The predicted market-frictions amplification is not supported."
    ],
    "metrics": [
      [
        "Vehicles",
        "25",
        "London-listed private equity vehicles"
      ],
      [
        "Fund-quarters",
        "970",
        "2015Q2 to 2025Q4"
      ],
      [
        "NAV-return spread",
        "5.2 pp",
        "Deepest to narrowest discount quintile"
      ],
      [
        "Rate association",
        "−6.1 pp",
        "Per 1 pp rise in the 10-year gilt yield"
      ]
    ],
    "architecture": [
      "Fund-level quarterly panel",
      "Daily market-data sample",
      "Discount-to-NAV measure",
      "Interest-rate and credit variables",
      "Fund fixed effects",
      "Clustered and Driscoll-Kraay inference",
      "Price-leads-NAV tests"
    ],
    "tested": [
      "Alternative rate measures",
      "Post-2022 subsample",
      "Pre-period placebo",
      "Two-way clustered inference",
      "Discount-quintile price discovery"
    ],
    "risks": [
      "The regressions establish association rather than causation.",
      "The quarterly panel is unbalanced and limited to 25 London-listed vehicles.",
      "NAV timing creates mechanical staleness that cannot be interpreted as managerial delay.",
      "Licensed Morningstar and Refinitiv extracts remain private."
    ],
    "sources": [
      [
        "Trinity MSc Finance",
        "https://www.tcd.ie/business/programmes/masters-programmes/msc-in-finance/"
      ],
      [
        "Bank of England database",
        "https://www.bankofengland.co.uk/boeapps/database/"
      ],
      [
        "UK DMO gilt market data",
        "https://www.dmo.gov.uk/data/gilt-market/"
      ],
      [
        "FTSE UK Index Series",
        "https://www.lseg.com/en/ftse-russell/indices/uk"
      ],
      [
        "FTSE Implied Volatility Index Series",
        "https://www.lseg.com/en/ftse-russell/indices/implied-vol"
      ],
      [
        "ICE fixed-income indices",
        "https://www.ice.com/fixed-income-data-services/index-solutions/fixed-income-indices"
      ],
      [
        "ECB reference exchange rates",
        "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html"
      ],
      [
        "Morningstar UK investment trusts",
        "https://www.morningstar.co.uk/uk/investmenttrusts/default.aspx"
      ]
    ],
    "images": [
      [
        "assets/models/dissertation-panel-overview.png",
        "Dissertation sample and quarterly panel overview"
      ],
      [
        "assets/models/dissertation-inference.png",
        "Baseline association under alternative inference methods"
      ],
      [
        "assets/models/dissertation-price-discovery.png",
        "Discount quintiles and next-quarter NAV returns"
      ]
    ],
    "findingTitle": "Main empirical result",
    "architectureTitle": "Research design",
    "testedTitle": "Robustness work",
    "limitsTitle": "Limits to interpretation",
    "buildTitle": "How I set up the empirical tests",
    "outputsKicker": "Research evidence",
    "limitsKicker": "Interpretation",
    "basis": "Trinity College Dublin",
    "asOf": "Submitted July 2026"
  },
  {
    "id": "leveraged-buyout",
    "group": "private-markets",
    "title": "Electronic Arts LBO",
    "eyebrow": "Leveraged buyout",
    "company": "Electronic Arts",
    "decision": "What return can the new owners of Electronic Arts expect at $210 a share?",
    "short": "The $55bn buyout of Electronic Arts rebuilt from the merger proxy and the closing filings: seven debt tranches, a cash sweep, three operating cases and the return at each exit.",
    "featured": true,
    "verdict": "My base case returns 11.1% a year at the $210 price",
    "verdictTone": "caution",
    "conclusion": [
      "At $210 a share the owners paid 19.8 times trailing EBITDA. My base case returns 11.1% a year to March 2031, or 1.63 times the money. The forecast in the merger proxy gives 16.3%, and the downside loses 0.6% a year. A buyout fund that wants 20% could have paid about $167.",
      "The deal suits an owner with a long horizon, which describes the Public Investment Fund. It put in most of the $35.6bn of equity. Interest takes 42% of EBITDA after staff awards in fiscal 2028. That year also decides the outcome, because management plans 21% growth in bookings. In the downside, debt is still 7.2 times EBITDA at the end of it."
    ],
    "metrics": [
      [
        "Base case IRR",
        "11.1%",
        "Sale in March 2031"
      ],
      [
        "MOIC",
        "1.63x",
        "Base case"
      ],
      [
        "Entry multiple",
        "19.8x",
        "EV / fiscal 2026 EBITDA"
      ],
      [
        "Downside IRR",
        "(0.6%)",
        "0.97x money back"
      ]
    ],
    "architecture": [
      "Sources and uses from the closing filings",
      "Seven debt tranches in dollars and euros, with forward rates",
      "Management, base and downside cases",
      "Cash tax with the limit on interest deductions",
      "Cash sweep on the term loans",
      "Exit value, IRR and where the gain comes from"
    ],
    "tested": [
      "Exit multiple and exit year",
      "Price paid and exit multiple",
      "Highest price at each return an owner might want"
    ],
    "risks": [
      "Electronic Arts stopped reporting after closing. Everything after June 2026 is a forecast.",
      "Fees are my estimate, and the margin on term loan A is not public.",
      "No terms for a management share plan have been published, so none is modeled. A typical plan would take one to two points off the IRR.",
      "Interest is charged on opening balances, which overstates it slightly in years with large repayments."
    ],
    "sources": [
      [
        "Electronic Arts merger proxy",
        "https://www.sec.gov/Archives/edgar/data/712515/000114036125042872/"
      ],
      [
        "Electronic Arts 8-K on closing",
        "https://www.sec.gov/Archives/edgar/data/712515/000114036126031157/"
      ],
      [
        "Electronic Arts 10-K, fiscal 2026",
        "https://www.sec.gov/Archives/edgar/data/712515/000162828026033617/"
      ],
      [
        "Electronic Arts 10-Q, June 2026",
        "https://www.sec.gov/Archives/edgar/data/712515/000162828026051829/"
      ],
      [
        "SOFR, New York Fed",
        "https://www.newyorkfed.org/markets/reference-rates/sofr"
      ]
    ],
    "images": [
      [
        "assets/models/leveraged-buyout-summary.svg",
        "Price, debt and returns in three cases"
      ],
      [
        "assets/models/leveraged-buyout-deal.svg",
        "Price, debt terms and sources and uses"
      ],
      [
        "assets/models/leveraged-buyout-base-case.svg",
        "Base case: operations, cash flow, debt and returns"
      ],
      [
        "assets/models/leveraged-buyout-returns.svg",
        "IRR by exit multiple, exit year and price paid"
      ]
    ],
    "findingTitle": "What the price allows",
    "architectureTitle": "LBO build",
    "testedTitle": "Return sensitivities",
    "limitsTitle": "What the case leaves open",
    "buildTitle": "How the buyout is put together",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Funding, base case and returns",
    "outputsIntro": "The price sheet has every debt tranche with the sources and uses. The returns sheet shows the highest price the base case supports at each return.",
    "limitsKicker": "Underwriting limits",
    "basis": "Public data",
    "asOf": "Closed August 4, 2026; forecast to March 2031"
  },
  {
    "id": "private-equity-fund",
    "group": "private-markets",
    "title": "Private Equity Fund Stake: Hold or Sell",
    "eyebrow": "Private equity fund modeling",
    "company": "NB Crossroads Private Markets Fund V",
    "decision": "Should an investor in this 2018 fund keep the stake or sell it on the secondary market?",
    "short": "A Neuberger Berman fund of private equity funds followed through 17 half-year reports: its return against the stock market, the carry worked out again, and whether an investor should hold or sell.",
    "featured": false,
    "verdict": "A stake is worth about 85% of NAV to a holder who wants 10% a year",
    "verdictTone": "caution",
    "conclusion": [
      "On paper the fund looks good, at 2.09 times the money paid in and 12.2% a year after carry. But only 61 cents of each dollar has come back, and the IRR has slid from 32% in March 2022. Its investments gained 3% a year over the last three and a half years. The same cash in a world share fund on the same days would now be worth more.",
      "On my base case a stake is worth 85% of NAV to a holder who asks for 10% a year. Secondary buyers paid an average of 87% in the first half of 2026, so selling at that price beats holding. Carry is not due in cash until investors have had 125% of their money back, which the base case reaches in September 2028."
    ],
    "metrics": [
      [
        "TVPI",
        "2.09x",
        "DPI 0.61x so far"
      ],
      [
        "IRR after carry",
        "12.2%",
        "32% in March 2022"
      ],
      [
        "Public market equivalent",
        "0.94x",
        "World shares, after carry"
      ],
      [
        "Worth to hold",
        "85%",
        "Of NAV, at 10% a year"
      ]
    ],
    "architecture": [
      "Capital calls, distributions and NAV for 17 half-years",
      "DPI, TVPI, IRR and a public market equivalent",
      "Carry and fees worked out again at each of four feeder funds",
      "Exit forecast in three cases, to December 2030",
      "Growth and required return tested in a price table",
      "The price at which holding and selling are equal"
    ],
    "tested": [
      "NAV rebuilt against every report",
      "Carry against the reported balance at each feeder",
      "My IRR against the fund's own"
    ],
    "risks": [
      "The fund values its holdings at what the underlying managers report, usually a quarter late.",
      "Growth and the timing of exits are my assumptions.",
      "The 87% price is the market average from Jefferies. This stake could fetch more or less.",
      "Each feeder fund pays its own costs, so an investor earns less than the fund. This is a study and is not investment advice."
    ],
    "sources": [
      [
        "Fund reports to the SEC",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001702885&type=N-CSR"
      ],
      [
        "Feeder fund reports",
        "https://www.sec.gov/cgi-bin/browse-edgar?company=nb+crossroads+private+markets+fund+v&type=N-CSRS"
      ],
      [
        "Jefferies, secondary market review",
        "https://www.jefferies.com/wp-content/uploads/sites/4/2026/07/Jefferies-Global-Secondary-Market-Review-July-2026.pdf"
      ],
      [
        "J.P. Morgan long-term assumptions",
        "https://am.jpmorgan.com/content/dam/jpm-am-aem/global/en/insights/portfolio-insights/ltcma/noindex/ltcma-2027-report.pdf"
      ]
    ],
    "images": [
      [
        "assets/models/private-equity-fund-summary.svg",
        "Fund results, forecasts and value to hold"
      ],
      [
        "assets/models/private-equity-fund-returns.svg",
        "Multiples, returns and comparison with the stock market"
      ],
      [
        "assets/models/private-equity-fund-carry.svg",
        "Carry and fees worked out at each feeder fund"
      ],
      [
        "assets/models/private-equity-fund-hold-or-sell.svg",
        "Value to hold, price table and the decision"
      ]
    ],
    "findingTitle": "What the reports show",
    "architectureTitle": "Fund analysis",
    "testedTitle": "Checks",
    "limitsTitle": "What could change the answer",
    "buildTitle": "How the fund is followed and valued",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Returns, carry and stake value",
    "outputsIntro": "Carry worked out again at each feeder fund matches the reported balance. The last sheet has the price at which holding and selling are equal.",
    "limitsKicker": "Fund limits",
    "basis": "Public data",
    "asOf": "Fund reports to September 30, 2026"
  },
  {
    "id": "startup-venture-capital",
    "group": "private-markets",
    "title": "Figma Funding Rounds and Cap Table",
    "eyebrow": "Startup and venture capital",
    "company": "Figma",
    "decision": "Who made money on Figma between the seed round and the IPO, and what is a share worth now?",
    "short": "Every Figma round from 9 cents a share in 2013 to the $33 IPO: who owned what, who gets paid first in a sale, and what each investor's money has become.",
    "featured": false,
    "verdict": "Seed investors hold 161 times their cost, and IPO buyers hold 0.43 times",
    "verdictTone": "neutral",
    "conclusion": [
      "The money was made early. At $14.13 a share, seed investors hold 161 times what they paid and Series A 71 times. The last two private rounds are under water at 0.66 and 0.61 times. Listing also cost Series E its liquidation preference. In a private sale at today's value it would be paid back first and get $198m. As ordinary stock the same shares are worth $131m.",
      "Sales grew 43% last quarter. The weak spots are AI costs, which took the gross margin from 92% to 82% in under two years, and staff stock: the taxes on it used $211m in nine months, more than the $183m of free cash flow. My three cases put a share at $4, $14 and $28, or $15.04 weighted, so the price looks fair."
    ],
    "metrics": [
      [
        "Seed round, 2013",
        "161x",
        "Paid 9 cents a share"
      ],
      [
        "Series E, 2021",
        "0.66x",
        "Paid $21.30 a share"
      ],
      [
        "My value per share",
        "$15.04",
        "Weighted average of three cases"
      ],
      [
        "Share price",
        "$14.13",
        "December 24, 2026"
      ]
    ],
    "architecture": [
      "Price, shares and company value at eight rounds",
      "Ownership after every round, down to staff stock",
      "What $1 put in at each round has become",
      "Who gets paid first at eight sale prices",
      "Quarterly growth, margins and the cost of staff stock",
      "Three cases to 2031, and what an IPO buyer now needs"
    ],
    "tested": [
      "Money raised and share counts against the prospectus",
      "The payout adds back to the sale price in all eight cases",
      "Four quarters against the yearly accounts"
    ],
    "risks": [
      "Company values for Series A to E are press figures. Fully diluted share counts for those rounds follow from them.",
      "The return table ignores tax and any selling along the way.",
      "Some Series E and 2024 buyers also bought earlier, so their own returns can be higher.",
      "Growth, margins and exit multiples are my assumptions. This is a study and is not investment advice."
    ],
    "sources": [
      [
        "Figma IPO prospectus",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001579878&type=424B4"
      ],
      [
        "Figma 10-Q, September 2026",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001579878&type=10-Q"
      ],
      [
        "Figma 10-K, 2025",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001579878&type=10-K"
      ],
      [
        "Figma Q3 2026 release",
        "https://www.sec.gov/Archives/edgar/data/1579878/000162828026070133/q326pressrelease.htm"
      ],
      [
        "PitchBook data, Yahoo Finance",
        "https://finance.yahoo.com/news/adobe-pay-record-setting-20b-050000081.html"
      ],
      [
        "IPO price, CNBC",
        "https://www.cnbc.com/2025/07/30/figma-prices-ipo-at-33-above-expected-range.html"
      ]
    ],
    "images": [
      [
        "assets/models/startup-venture-capital-summary.svg",
        "What each round's money has become, and value per share"
      ],
      [
        "assets/models/startup-venture-capital-cap-table.svg",
        "Ownership after every round"
      ],
      [
        "assets/models/startup-venture-capital-exit-waterfall.svg",
        "Who gets paid first at eight sale prices"
      ],
      [
        "assets/models/startup-venture-capital-forecast.svg",
        "Three cases to 2031 and the value of a share today"
      ]
    ],
    "findingTitle": "Who made money",
    "architectureTitle": "Venture analysis",
    "testedTitle": "Checks",
    "limitsTitle": "What the numbers leave out",
    "buildTitle": "How the rounds are followed",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Rounds, ownership and value",
    "outputsIntro": "The payout sheet runs eight sale prices, from $250m to $20bn, through the order in which each round is paid.",
    "limitsKicker": "Cap-table limits",
    "basis": "Public data",
    "asOf": "Seed round in 2013 to the December 24, 2026 close"
  },
  {
    "id": "european-defence-ma",
    "group": "investment-banking",
    "title": "European Defense M&A: Two Deals of 2026",
    "eyebrow": "M&A valuation",
    "company": "Rheinmetall and NVL, RENK and David Brown Defence",
    "decision": "Did Rheinmetall and RENK pay fair prices for the companies they bought in 2026?",
    "short": "Rheinmetall bought the warship builder NVL, and RENK bought the gear maker David Brown Defence. Each is valued on cash flows, listed peers and past deals, then set against the price.",
    "featured": false,
    "verdict": "NVL is worth €3.3bn on analysts' forecasts against €1.6bn paid",
    "verdictTone": "positive",
    "conclusion": [
      "Rheinmetall paid €1,586m for NVL in February 2026. Four months later Germany dropped the F126 frigates, and €2.2bn of orders went with them, 39% of the order book. I still think the price was good. NVL is worth €3.3bn on analysts' average forecasts, €2.4bn on their lowest, and €1.7bn if sales only keep up with inflation.",
      "RENK has not said what it paid for David Brown Defence. I use €192m, the average of the DZ Bank and Bloomberg estimates. My case makes the business worth €230m. If margins stay where they are it is worth €158m, and RENK would need savings of about €3m a year to get its money back."
    ],
    "metrics": [
      [
        "Paid for NVL",
        "€1.60bn",
        "With deal costs"
      ],
      [
        "NVL, analysts' average",
        "€3.25bn",
        "Range of five cases: €1.7bn to €5.4bn"
      ],
      [
        "Return on NVL",
        "8.6%",
        "2027, against an 8.3% cost of capital"
      ],
      [
        "David Brown, my case",
        "€230m",
        "Price estimated at €192m"
      ]
    ],
    "architecture": [
      "Price, purchase accounting and order book at NVL",
      "Five forecasts for NVL, from the takeover plan to no real growth",
      "Three forecasts for David Brown Defence",
      "Listed peers and six past defense deals",
      "Return on the price against the cost of capital",
      "Effect on each buyer's earnings and debt"
    ],
    "tested": [
      "NVL's price, goodwill and cash outflow against Rheinmetall's report",
      "Cost of capital, margins and fewer ships sold",
      "The fall in sales that would give back the price"
    ],
    "risks": [
      "RENK's price is not public, so the David Brown result rests on two press estimates.",
      "Rheinmetall calls its purchase accounting provisional, and the final price was still being settled at June 30, 2026.",
      "Margin matters most at NVL. I assume 10% in the long run, the listed yards earn 6%, and each point is worth about €223m.",
      "Orders in hand cover 42% of the sales analysts expect to 2030. The rest still has to be won."
    ],
    "sources": [
      [
        "Rheinmetall half-year report 2026",
        "https://www.rheinmetall.com/Rheinmetall%20Group/Investor%20Relations/Ver%C3%B6ffentlichungen/2026/Q2/Rheinmetall-Half-Yearly-Financial-Report-2026.pdf"
      ],
      [
        "Rheinmetall third-quarter statement 2026",
        "https://www.rheinmetall.com/Rheinmetall%20Group/Investor%20Relations/Ver%C3%B6ffentlichungen/2026/Q3/Rheinmetall-Quarterly-Statement-2026-Q3.pdf"
      ],
      [
        "Vara Research, analyst averages",
        "https://vara-services.com/rheinmetall/"
      ],
      [
        "RENK on David Brown Defence",
        "https://www.presseportal.de/pm/171595/6307648"
      ],
      [
        "RENK on the closing",
        "https://defence-industry.eu/renk-acquires-david-brown-defence-to-expand-naval-propulsion-business-in-the-uk/"
      ],
      [
        "Price estimates, Option Finance",
        "https://www.optionfinance.fr/info-financiere-en-continu/d/2026-07-03-renk-rachete-david-brown-defence-dz-bank-reagit.html"
      ],
      [
        "Damodaran, equity risk premium",
        "https://pages.stern.nyu.edu/~adamodar/"
      ]
    ],
    "images": [
      [
        "assets/models/european-defence-ma-summary.svg",
        "Value against price for NVL and David Brown Defence"
      ],
      [
        "assets/models/european-defence-ma-nvl-price.svg",
        "What Rheinmetall paid for NVL, what came with it and the order book"
      ],
      [
        "assets/models/european-defence-ma-david-brown.svg",
        "David Brown Defence in three cases"
      ],
      [
        "assets/models/european-defence-ma-value-ranges.svg",
        "Value of both businesses by method"
      ]
    ],
    "findingTitle": "Were they worth the price?",
    "contribution": "The first version was an academic exercise that tested invented takeovers of Rheinmetall and RENK. This one, from December 2026, values two deals that went through.",
    "contributionKicker": "Project context",
    "contributionTitle": "Where it started",
    "architectureTitle": "Deal analysis",
    "testedTitle": "Checks",
    "limitsTitle": "What the valuation depends on",
    "buildTitle": "How the two deals are valued",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Price paid and value by method",
    "outputsIntro": "Each method gives a low, a middle and a high value, with the price at the foot of the table.",
    "limitsKicker": "Deal limits",
    "basis": "Public data",
    "asOf": "Deals closed in February and November 2026; prices at December 23, 2026"
  },
  {
    "id": "credit-analysis",
    "group": "credit-treasury",
    "title": "Verizon Credit Analysis",
    "eyebrow": "Corporate credit",
    "company": "Verizon Communications",
    "decision": "Is BBB+ still the right rating for Verizon after it bought Frontier?",
    "short": "Verizon after the Frontier deal: debt rebuilt the way each rating agency counts it, a price war as the downside, and how far EBITDA can fall before a downgrade.",
    "featured": true,
    "verdict": "BBB+ looks right. Baa1 is at risk in a price war",
    "verdictTone": "neutral",
    "conclusion": [
      "Buying Frontier took net unsecured debt from 2.2 times EBITDA to 2.6 times in March 2026. It was back to 2.3 times by September, and my base case reaches 2.2 times in 2027, inside Verizon's own target of 2.0 to 2.25 times.",
      "Moody's has the tighter limit. On its measure I get 2.8 times in 2027 against a limit of 3.0, so EBITDA could fall 8% before a downgrade. S&P's limit leaves room for 19%. In a price war, leverage on Moody's basis reaches 3.2 times even with buybacks stopped from 2028."
    ],
    "metrics": [
      [
        "Net unsecured debt / EBITDA",
        "2.3x",
        "September 2026; 2.2x in 2027E"
      ],
      [
        "Leverage on Moody's basis",
        "2.8x",
        "2027E; limit 3.0x"
      ],
      [
        "Room before a downgrade",
        "8%",
        "Fall in EBITDA that reaches Moody's limit"
      ],
      [
        "Sources / uses of cash",
        "1.42x",
        "Next twelve months"
      ]
    ],
    "architecture": [
      "Reported results from 2022 and balance sheets from 2023",
      "Base and price-war forecasts to 2030 with full balance sheets",
      "Debt by type, maturities and junior notes",
      "Leverage rebuilt on S&P's and Moody's basis",
      "Sources and uses of cash for the next twelve months",
      "Tests against each agency's limits"
    ],
    "tested": [
      "EBITDA, net income and debt against the filings",
      "Balance sheets that balance in every year of both cases",
      "Lower EBITDA against larger buybacks"
    ],
    "risks": [
      "The agencies do not publish every adjustment. I rebuild their measures and add the average gap to S&P's own numbers.",
      "The last twelve months hold about eight months of Frontier, so full-year leverage is slightly better than shown.",
      "Verizon's bonds and credit line have no leverage covenant. The rating is what limits its borrowing.",
      "Buybacks of $9bn to $10bn a year from 2027 are my assumption."
    ],
    "sources": [
      [
        "Verizon 10-K, 2025",
        "https://www.sec.gov/Archives/edgar/data/732712/000073271226000007/"
      ],
      [
        "Verizon 10-Q, September 2026",
        "https://www.sec.gov/Archives/edgar/data/732712/000073271226000052/"
      ],
      [
        "Verizon Q3 2026 release",
        "https://www.sec.gov/Archives/edgar/data/732712/000073271226000049/"
      ],
      [
        "S&P on Verizon and Frontier",
        "https://www.spglobal.com/ratings/en/regulatory/article/-/view/type/HTML/id/3505671"
      ],
      [
        "Moody's on Verizon",
        "https://ratings.moodys.com/ratings-news/448347"
      ],
      [
        "Verizon fixed income page",
        "https://www.verizon.com/about/investors/feed/fixed-income"
      ]
    ],
    "images": [
      [
        "assets/models/credit-analysis-summary.svg",
        "Leverage, cash flow and rating tests in both cases"
      ],
      [
        "assets/models/credit-analysis-base-forecast.svg",
        "Base forecast to 2030: earnings, cash flow, balance sheet and credit measures"
      ],
      [
        "assets/models/credit-analysis-debt-and-liquidity.svg",
        "Debt by type, maturities and cash needs"
      ],
      [
        "assets/models/credit-analysis-rating-tests.svg",
        "Distance to S&P's and Moody's limits"
      ]
    ],
    "findingTitle": "Credit view",
    "architectureTitle": "Credit build",
    "testedTitle": "Checks",
    "limitsTitle": "What could weaken the credit view",
    "buildTitle": "How the credit case is built",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Forecast, debt and rating tests",
    "outputsIntro": "Red cells on the rating sheet are above a limit.",
    "limitsKicker": "Credit limits",
    "basis": "Public data",
    "asOf": "Results to September 30, 2026; forecast to 2030"
  },
  {
    "id": "rolls-royce-credit-treasury",
    "group": "credit-treasury",
    "title": "Rolls-Royce Credit and Treasury Review",
    "eyebrow": "Credit and treasury",
    "company": "Rolls-Royce Holdings",
    "decision": "How much cash should Rolls-Royce hold before it agrees the next buyback?",
    "short": "Rolls-Royce plans to buy back £7bn to £9bn of shares by 2028. This asks how much cash it would need if air travel fell the way it did in 2020, and whether the plan leaves enough.",
    "featured": true,
    "verdict": "It needs £6.4bn before a shock and is on course for £5.8bn",
    "verdictTone": "caution",
    "conclusion": [
      "Rolls-Royce earns enough to pay for its buyback. From 2026 to 2028 my forecast buys back £8.6bn of shares, repays every bond that falls due and still ends with £5.3bn of cash.",
      "A repeat of 2020 is the harder test. If flying hours fell to 55% of 2019 levels in 2027, free cash flow would swing to an outflow of £1.4bn and cash would drop to £1.6bn. Getting through that without the credit line takes £6.4bn at the start of 2027, and my forecast is £0.6bn short. I would spread the next buyback over the year and leave the credit line alone."
    ],
    "metrics": [
      [
        "Cash to hold",
        "£6.4bn",
        "Before a shock in 2027"
      ],
      [
        "Cash forecast",
        "£5.8bn",
        "December 2026"
      ],
      [
        "Free cash flow in the shock",
        "(£1.4bn)",
        "2027, hours at 55% of 2019"
      ],
      [
        "Free cash flow, base case",
        "£3.9bn",
        "2026E; £5.1bn in 2028E"
      ]
    ],
    "architecture": [
      "Profit, free cash flow and net cash from 2024",
      "Bonds, maturities and the 2027 repayment",
      "Base forecast to 2028 with buybacks and dividends",
      "An air travel shock measured on 2020 and 2021",
      "The dollar hedge book and its effect on profit",
      "Rating limits and the other two big engine makers"
    ],
    "tested": [
      "Revenue, profit and cash flow against the releases",
      "Flying hours of 43% to 100% of 2019 against five levels of cash",
      "Forecast against 2026 guidance and the 2028 target"
    ],
    "risks": [
      "The shock gives no credit for cost cuts or lower tax, so it is harsh by design.",
      "The 2028 targets will be reviewed with the results on February 25, 2027.",
      "Old currency hedges running off lift profit through 2028. That help ends when the hedge book reaches $1.33 to the pound.",
      "The leverage measures are my estimates from the accounts. The S&P limit is the last one it published, from December 2025."
    ],
    "sources": [
      [
        "Rolls-Royce full-year results 2025",
        "https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/investors/results/2025-full-year-results/rr-holdings-plc-2025-full-year-results-press-release.pdf"
      ],
      [
        "Rolls-Royce half-year results 2026",
        "https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/investors/rr-holdings-plc-2026-half-year-results-press-release.pdf"
      ],
      [
        "Trading update, November 2026",
        "https://www.rolls-royce.com/media/press-releases/2026/12-11-2026-rr-holdings-plc-trading-update.aspx"
      ],
      [
        "Annual Report 2025",
        "https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/annual-report/2026/2025-annual-report-interactive.pdf"
      ],
      [
        "Full-year results 2020",
        "https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/investors/2020-full-year-press-release.pdf"
      ],
      [
        "S&P research update",
        "https://www.spglobal.com/ratings/en/regulatory/article/-/view/type/HTML/id/3625264"
      ]
    ],
    "images": [
      [
        "assets/models/rolls-royce-credit-treasury-summary.svg",
        "Base case, air travel shock and the cash test"
      ],
      [
        "assets/models/rolls-royce-credit-treasury-shock.svg",
        "Cash flow and balance sheet if flying halves in 2027"
      ],
      [
        "assets/models/rolls-royce-credit-treasury-cash-needed.svg",
        "Cash needed to get through the shock"
      ],
      [
        "assets/models/rolls-royce-credit-treasury-stress-grid.svg",
        "Cash left by flying hours and starting cash"
      ]
    ],
    "findingTitle": "Treasury view",
    "architectureTitle": "Credit and liquidity build",
    "testedTitle": "Checks",
    "limitsTitle": "What the cash test leaves out",
    "buildTitle": "How the cash need is worked out",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Shock, cash need and stress grid",
    "outputsIntro": "On the grid, dark red means cash runs out without outside money. Light red means the credit line would be needed.",
    "limitsKicker": "Treasury limits",
    "basis": "Public data",
    "asOf": "Results to June 30, 2026; forecast to 2028"
  },
  {
    "id": "portfolio-management",
    "group": "portfolio-risk",
    "title": "Multi-Asset Portfolio Attribution and Risk",
    "eyebrow": "Portfolio management",
    "company": "iShares Core 60/40 Balanced Allocation ETF",
    "decision": "Why did a global 60/40 fund trail a plain US one, and what would I change now?",
    "short": "Seven years of a $3.9bn 60/40 fund rebuilt from its SEC filings: what drove the return, where the risk sits, and what a smaller share weight does on J.P. Morgan's forecasts.",
    "featured": false,
    "verdict": "Foreign shares explain why the fund trailed a plain 60/40",
    "verdictTone": "neutral",
    "conclusion": [
      "The fund returned 8.0% a year. A plain mix of 60% in an S&P 500 fund and 40% in US bonds returned 9.7%. The fund did its job, trailing its own index by 0.13% a year, about its fee. Foreign shares cost 1.5% a year against the plain mix, though they have added 2.8% since the start of 2025.",
      "Shares are 62% of the money and 86% of the risk. J.P. Morgan expects them to beat bonds by only 2.0% a year, so I would cut shares to 57%. That costs 0.09% a year of expected return and improves a one-in-twenty year by 0.7%. For a client who spends from the pot, 4.5% a year, raised with inflation, lasted 25 years in 9 paths out of 10."
    ],
    "metrics": [
      [
        "Fund return",
        "8.0%",
        "A year, seven years to October 2026"
      ],
      [
        "Plain 60/40",
        "9.7%",
        "S&P 500 and US bond funds"
      ],
      [
        "Risk from shares",
        "86%",
        "On 62% of the money"
      ],
      [
        "Worst fall from a peak",
        "(20.8%)",
        "Monthly figures"
      ]
    ],
    "architecture": [
      "Holdings at 29 quarter ends from SEC filings",
      "Monthly weights and returns for seven underlying funds",
      "Return explained by holding and linked over seven years",
      "Risk by holding, correlations and past bad spells",
      "Expected return and risk on J.P. Morgan's forecasts",
      "300 spending paths of 25 years"
    ],
    "tested": [
      "Rebuilt returns against the fund's own for 2021 to 2025",
      "Monthly effects that leave nothing over",
      "Falls in shares against moves in bond yields"
    ],
    "risks": [
      "Seven years is one sample, and it suited US shares.",
      "Past returns are after fund fees and before tax and dealing costs.",
      "The forecast returns are J.P. Morgan's. The weights and limits are my choices.",
      "With 300 paths, a 10% chance is good to about 2 points either way. This is a study and is not investment advice."
    ],
    "sources": [
      [
        "The fund's holdings filings",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001100663&type=NPORT-P"
      ],
      [
        "iShares prospectus",
        "https://www.blackrock.com/americas-offshore/en/literature/prospectus/p-ishares-allocation-7-31.pdf"
      ],
      [
        "iShares fact sheet",
        "https://www.ishares.com/us/literature/fact-sheet/aor-ishares-core-60-40-balanced-allocation-etf-fund-fact-sheet-en-us.pdf"
      ],
      [
        "J.P. Morgan long-term assumptions",
        "https://am.jpmorgan.com/content/dam/jpm-am-aem/global/en/insights/portfolio-insights/ltcma/noindex/ltcma-2027-report.pdf"
      ]
    ],
    "images": [
      [
        "assets/models/portfolio-management-summary.svg",
        "Fund return, forecast and what made the gap"
      ],
      [
        "assets/models/portfolio-management-attribution.svg",
        "Gap to a plain 60/40 by year and by holding"
      ],
      [
        "assets/models/portfolio-management-risk.svg",
        "Correlations and share of the risk by holding"
      ],
      [
        "assets/models/portfolio-management-stress-tests.svg",
        "Past bad spells and a grid of share and yield moves"
      ]
    ],
    "findingTitle": "What the seven years show",
    "architectureTitle": "Portfolio analysis",
    "testedTitle": "Checks",
    "limitsTitle": "Limits of the analysis",
    "buildTitle": "How the return is explained",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Attribution, risk and stress tests",
    "outputsIntro": "The gap to the plain mix is worked out month by month and linked, so the parts add up to the whole.",
    "limitsKicker": "Portfolio limits",
    "basis": "Public data",
    "asOf": "Seven years to October 31, 2026"
  },
  {
    "id": "sustainable-finance",
    "group": "portfolio-risk",
    "title": "USS Pension Surplus and Climate Review",
    "eyebrow": "Sustainable finance and ALM",
    "company": "Universities Superannuation Scheme",
    "decision": "How much of a £16.9bn pension surplus can be given back?",
    "short": "The UK universities' pension scheme has a £16.9bn surplus. This tests how much could go back to members and employers, how the investment mix changes the risk, and what a carbon price would cost.",
    "featured": false,
    "verdict": "About £4.8bn can go back at a 10% chance of a deficit in six years",
    "verdictTone": "neutral",
    "conclusion": [
      "At a 10% chance of a deficit in six years, USS could spend about £4.8bn today, or £2.6bn if contributions also drop to cost. Spending everything above 115% funded would raise the chance to 14%. Markets did most of the work since 2023, with 74% of the rise coming from returns above plan, and a bad spell could undo it. If growth assets fell 30% and yields fell 2 points, £0.5bn would be left.",
      "Moving growth assets from 60% to 40% cuts the chance of a deficit from 5% to 2% and costs about £0.3bn a year of expected return. Carbon per pound invested is down 63% since 2019, ahead of target. A £150 carbon price, half of it passed on to customers, would cost the fund £1.8bn."
    ],
    "metrics": [
      [
        "Surplus",
        "£16.9bn",
        "127% funded, technical provisions"
      ],
      [
        "Can be given back",
        "£4.8bn",
        "At a 10% chance of a deficit"
      ],
      [
        "Chance of a deficit",
        "5%",
        "Current plan, in six years"
      ],
      [
        "Carbon per £ invested",
        "63% lower",
        "December 2025 against 2019"
      ]
    ],
    "architecture": [
      "The surplus from £7.4bn in 2023 to £16.9bn",
      "A risk model set to match USS's published results",
      "Three strategies USS tested, and one of mine",
      "Spending against the contribution rate",
      "Growth assets against rate hedging",
      "Carbon path, carbon price and greener share indexes"
    ],
    "tested": [
      "Surplus and funding ratios against the consultation",
      "36 published USS figures, with an average miss of 0.7",
      "Risk figures from real fund returns since 2018"
    ],
    "risks": [
      "USS's figures are provisional until the trustee signs off the valuation.",
      "The chance of a deficit counts only where the scheme stands in six years. It could dip below on the way.",
      "Listed funds stand in for USS's unlisted holdings in the market check.",
      "The carbon price table leaves out slower growth across the economy, which is the larger climate risk."
    ],
    "sources": [
      [
        "USS consultation, July 2026",
        "https://www.uss.co.uk/-/media/project/ussmainsite/files/about-us/valuations_yearly/2026-valuation/consultation-on-proposed-technical-provisions-15-july-2026.pdf"
      ],
      [
        "USS supporting information",
        "https://www.uss.co.uk/-/media/project/ussmainsite/files/about-us/valuations_yearly/2026-valuation/consultation-supporting-information-15-july-2026.pdf"
      ],
      [
        "USS climate report 2026",
        "https://www.uss.co.uk/-/media/project/ussmainsite/files/how-we-invest/tcfd-report-2026.pdf"
      ],
      [
        "UCU on the 2026 valuation",
        "https://www.ucu.org.uk/article/14446/2026-USS-valuation"
      ],
      [
        "MSCI World SRI factsheet",
        "https://www.msci.com/documents/10199/255599/msci-world-sri-index-eur-net.pdf"
      ],
      [
        "MSCI Climate Paris Aligned factsheet",
        "https://www.msci.com/documents/10199/255599/msci-world-climate-Paris-aligned-index-eur-net.pdf"
      ],
      [
        "J.P. Morgan long-term assumptions",
        "https://am.jpmorgan.com/content/dam/jpm-am-aem/global/en/insights/portfolio-insights/ltcma/noindex/ltcma-2027-report.pdf"
      ]
    ],
    "images": [
      [
        "assets/models/sustainable-finance-summary.svg",
        "Strategies, chance of a deficit and what can be given back"
      ],
      [
        "assets/models/sustainable-finance-surplus-walk.svg",
        "How the surplus grew from 2023 to 2026"
      ],
      [
        "assets/models/sustainable-finance-using-the-surplus.svg",
        "Chance of a deficit by spending and contribution rate"
      ],
      [
        "assets/models/sustainable-finance-climate.svg",
        "Carbon per pound invested and the cost of a carbon price"
      ]
    ],
    "findingTitle": "What the model says",
    "architectureTitle": "Allocation and ALM build",
    "testedTitle": "Checks",
    "limitsTitle": "Limits of the pension and climate figures",
    "buildTitle": "How the risk is modeled",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Surplus, spending and carbon",
    "outputsIntro": "Red cells on the spending grid are above the 10% chance of a deficit I would accept.",
    "limitsKicker": "Mandate limits",
    "basis": "Public data",
    "asOf": "Valuation at March 31, 2026"
  },
  {
    "id": "multifamily-acquisition-the-louisa",
    "group": "real-estate",
    "title": "The Louisa Multifamily Acquisition and Hold Underwriting",
    "eyebrow": "Multifamily acquisition",
    "company": "The Louisa, Portland, Oregon",
    "decision": "Does the operating recovery support the 2024 acquisition basis and modeled exit?",
    "short": "Bought in 2024, and by Q1 2026 the operations had recovered. The model tests whether that is enough to get the equity back.",
    "featured": true,
    "verdict": "Operating recovery does not restore the modeled equity basis",
    "verdictTone": "caution",
    "conclusion": [
      "Occupancy improved from 93.0% at acquisition to 95.4% in Q1 2026, and annualized Q1 NOI supports 1.42x DSCR.",
      "The base exit produces a 0.82x equity multiple and negative 4.0% XIRR. The model is therefore a downside hold and recovery case, not a successful acquisition recommendation."
    ],
    "metrics": [
      [
        "Total basis",
        "$86.28m",
        "2024 acquisition basis"
      ],
      [
        "Q1 2026 NOI DSCR",
        "1.42x",
        "Annualized quarter"
      ],
      [
        "Equity multiple",
        "0.82x",
        "Modeled exit"
      ],
      [
        "Levered XIRR",
        "(4.0%)",
        "Modeled exit"
      ]
    ],
    "architecture": [
      "Acquisition basis",
      "Rent roll and occupancy",
      "Historical operations",
      "Operating forecast",
      "Interest-only debt",
      "Exit and levered cash flow"
    ],
    "tested": [
      "NOI recovery",
      "Debt service",
      "Forward NOI and exit cap rate"
    ],
    "risks": [
      "Q1 2026 revenue and expenses are annualized from one quarter.",
      "Residential and retail income are split using the acquisition rent mix.",
      "The case combines a 2024 basis with later operating data and therefore measures recovery rather than a new acquisition."
    ],
    "sources": [
      [
        "SEC final prospectus",
        "https://www.sec.gov/Archives/edgar/data/2038433/000153949724002197/0001539497-24-002197-index.htm"
      ],
      [
        "SEC March 2026 asset report",
        "https://www.sec.gov/Archives/edgar/data/2038433/000188852426006674/0001888524-26-006674-index.htm"
      ],
      [
        "SEC Q1 2026 asset and loan report",
        "https://www.sec.gov/Archives/edgar/data/2038433/000188852426012409/0001888524-26-012409-index.htm"
      ],
      [
        "Guardian project page",
        "https://www.gres.com/projects/the-louisa/"
      ]
    ],
    "images": [
      [
        "assets/models/multifamily-acquisition-summary.png",
        "Investment summary and projected return"
      ],
      [
        "assets/models/multifamily-acquisition-returns.png",
        "Valuation and equity return build"
      ],
      [
        "assets/models/multifamily-acquisition-sensitivity.png",
        "Exit cap rate and NOI sensitivity"
      ]
    ],
    "findingTitle": "Hold-case result",
    "architectureTitle": "Underwriting build",
    "testedTitle": "Return sensitivities",
    "limitsTitle": "What could change the hold result",
    "buildTitle": "How I rebuilt the hold case",
    "outputsKicker": "Property views",
    "outputsTitle": "Operating recovery and exit returns",
    "outputsIntro": "The acquisition basis and recent operations feed debt service, exit proceeds and the equity recovery test.",
    "limitsKicker": "Property limits",
    "basis": "Public sources",
    "asOf": "Prepared through Q1 2026"
  },
  {
    "id": "multifamily-refinance-west-palm-gardens",
    "group": "real-estate",
    "title": "West Palm Gardens Debt Refinance and Lender Reporting",
    "eyebrow": "Real estate debt",
    "company": "Five-property West Palm Beach portfolio",
    "decision": "Does the $50.0m loan remain within the model's leverage, coverage and debt-yield screens?",
    "short": "Five properties seen the way a lender sees them: FY2025 NOI against current debt service, a 2024 appraisal, and three sizing screens to find which one bites first.",
    "featured": true,
    "verdict": "The loan stays within the modeled credit screens",
    "verdictTone": "positive",
    "conclusion": [
      "FY2025 NOI supports 1.66x NOI DSCR, 1.62x NCF DSCR and 10.9% NOI debt yield.",
      "The 65% LTV screen is binding and implies $54.73m of capacity, or $4.73m of headroom, using the 2024 appraisal. This is a planning screen, not a lender commitment."
    ],
    "metrics": [
      [
        "Loan balance",
        "$50.0m",
        "Interest-only loan"
      ],
      [
        "NOI DSCR",
        "1.66x",
        "FY2025"
      ],
      [
        "NOI debt yield",
        "10.9%",
        "FY2025"
      ],
      [
        "Appraisal-based LTV",
        "59.4%",
        "2024 appraisal"
      ]
    ],
    "architecture": [
      "Collateral and unit mix",
      "Historical operations",
      "NOI and NCF underwriting",
      "Debt schedule",
      "Credit metrics",
      "Refinance proceeds"
    ],
    "tested": [
      "LTV",
      "NOI and NCF DSCR",
      "Debt yield and refinance headroom"
    ],
    "risks": [
      "LTV and loan capacity rely on a 2024 appraisal.",
      "The lender screens are planning thresholds rather than contractual terms.",
      "Current refinancing pricing, fees and lender appetite require a live market process."
    ],
    "sources": [
      [
        "SEC final prospectus",
        "https://www.sec.gov/Archives/edgar/data/2038433/000153949724002197/0001539497-24-002197-index.htm"
      ],
      [
        "SEC FY2025 asset report",
        "https://www.sec.gov/Archives/edgar/data/2038433/000188852426008598/0001888524-26-008598-index.htm"
      ],
      [
        "SEC June 2026 loan-status report",
        "https://www.sec.gov/Archives/edgar/data/2038433/000188852426012409/0001888524-26-012409-index.htm"
      ]
    ],
    "images": [
      [
        "assets/models/multifamily-refinance-lender-package.png",
        "Lender package and collateral summary"
      ],
      [
        "assets/models/multifamily-refinance-credit-metrics.png",
        "Coverage, leverage and debt yield"
      ],
      [
        "assets/models/multifamily-refinance-debt-sizing.png",
        "Debt sizing and modeled headroom"
      ]
    ],
    "findingTitle": "Refinancing screen",
    "architectureTitle": "Lender analysis",
    "testedTitle": "Sizing checks",
    "limitsTitle": "What the screen cannot answer",
    "buildTitle": "How I sized the debt",
    "outputsKicker": "Lender views",
    "outputsTitle": "Lender package and sizing screens",
    "outputsIntro": "Underwritten NOI and NCF feed coverage, debt yield, LTV and refinance proceeds.",
    "limitsKicker": "Refinancing limits",
    "basis": "Public sources",
    "asOf": "Prepared through June 2026"
  },
  {
    "id": "multifamily-portfolio-nj-asden",
    "group": "real-estate",
    "title": "NJ Asden Multifamily Portfolio Asset Management and Hold/Sell",
    "eyebrow": "Portfolio asset management",
    "company": "Six-property New Jersey portfolio",
    "decision": "Should the owners sell six towers now or keep them until the loan falls due in April 2030?",
    "short": "Six New Jersey towers under one $90m loan. Income is ahead of the lender's plan and costs are further ahead, so the model weighs a sale today against holding to 2030.",
    "featured": true,
    "verdict": "Hold: staying in to 2030 earns 17.9% a year on the cash a sale would bring",
    "verdictTone": "neutral",
    "conclusion": [
      "A sale today would bring about $24m after costs. Staying in to April 2030 earns 17.9% a year on that money in my base case, because the 6.13% loan cannot be repaid yet and is cheaper than anything new. The answer changes if cap rates pass 7.1% by 2030. I assume 6.8%.",
      "I value the portfolio at $118m against a $143.4m appraisal in 2025, so the loan is now 76% of value. Income is 7% above what the lender expected and costs are 17% above. In 2030 a new lender would be $8m short of the $90m due, or $22m if costs keep rising, so the owners need a plan for that now."
    ],
    "metrics": [
      [
        "Return from holding",
        "17.9%",
        "A year, on the cash from a sale today"
      ],
      [
        "Portfolio value",
        "$118m",
        "Appraised at $143.4m in 2025"
      ],
      [
        "Coverage of debt service",
        "1.32x",
        "September 2026; trigger 1.18x"
      ],
      [
        "Refinancing gap in 2030",
        "$8.1m",
        "Base case, on a $90m loan"
      ]
    ],
    "architecture": [
      "Every apartment type and rent for 1,011 units",
      "Results against the lender's figures from closing",
      "Three forecasts to 2031",
      "Value of each tower and of the whole",
      "Sell now or keep it until the loan falls due",
      "Rent control in three cities"
    ],
    "tested": [
      "Units, rents and income against the filings",
      "Cost growth that would trip the lender's cash trigger",
      "Cap rate in 2030 and the return an owner wants"
    ],
    "risks": [
      "Results after 2024 are reported as totals, so the split by tower follows the lender's 2025 figures.",
      "The filings give no split of proceeds between the partners, so returns are for the owners as a whole.",
      "The loan does not allow towers to be sold one by one.",
      "My value adds 0.5 points to the 2025 appraisal cap rates. Local sales data is thin."
    ],
    "sources": [
      [
        "Loan term sheet, BMO 2025-5C10",
        "https://www.sec.gov/Archives/edgar/data/1861132/000153949725001199/n4988_x4-premrktts2.htm"
      ],
      [
        "BMO 2025-5C10 prospectus",
        "https://www.sec.gov/Archives/edgar/data/2057363/000153949725001207/0001539497-25-001207-index.html"
      ],
      [
        "Monthly loan reports to the SEC",
        "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=2057363&type=ABS-EE"
      ],
      [
        "Matthews, Northern New Jersey",
        "https://www.matthews.com/insights/northern-new-jersey-multifamily-q3-2026"
      ],
      [
        "New Jersey cap rates by city",
        "https://northeastdealintel.com/blog/2026-11-30-new-jersey-cap-rates-by-city.html"
      ],
      [
        "Asbury Park rent rules",
        "https://cityofasburypark.com/DocumentCenter/View/2500/Rent-Leveling-Guidance-Presentation?bidId="
      ],
      [
        "East Orange code, chapter 218",
        "https://ecode360.com/9565553"
      ]
    ],
    "images": [
      [
        "assets/models/multifamily-portfolio-nj-asden-summary.svg",
        "Portfolio results, return from holding and refinancing gap"
      ],
      [
        "assets/models/multifamily-portfolio-nj-asden-performance.svg",
        "Income and costs against the lender's figures"
      ],
      [
        "assets/models/multifamily-portfolio-nj-asden-hold-or-sell.svg",
        "Cash from a sale today against holding to 2030"
      ],
      [
        "assets/models/multifamily-portfolio-nj-asden-coverage-stress.svg",
        "Coverage by income growth and cost growth"
      ]
    ],
    "findingTitle": "Hold-versus-sell result",
    "architectureTitle": "Portfolio analysis",
    "testedTitle": "Decision checks",
    "limitsTitle": "Limits to the portfolio view",
    "buildTitle": "How I compared holding and selling",
    "outputsKicker": "Selected sheets",
    "outputsTitle": "Results, hold or sell, and coverage",
    "outputsIntro": "Light red cells on the coverage table are below the level at which the lender holds the cash. Dark red means income no longer covers the interest.",
    "limitsKicker": "Portfolio limits",
    "basis": "Public sources",
    "asOf": "Loan reports to September 30, 2026"
  },
  {
    "id": "multifamily-value-add-west-palm-gardens",
    "group": "real-estate",
    "title": "West Palm Gardens Value-Add Renovation and Capital Plan",
    "eyebrow": "Value-add real estate",
    "company": "Five-property West Palm Beach portfolio",
    "decision": "Does the remaining renovation plan generate enough NOI uplift to justify the scheduled capital?",
    "short": "What's left of the renovation program, counted door by door: cost per unit, rent lift, NOI uplift, the effect on debt capacity, and what the equity gets for the trouble.",
    "featured": true,
    "verdict": "The modeled yield is positive, but the renovation scope needs updating",
    "verdictTone": "neutral",
    "conclusion": [
      "The modeled plan schedules $5.19m of remaining capital and $542,000 of annual NOI uplift, producing a 10.4% untrended yield on cost.",
      "The 252-unit remaining balance is dated August 2024. Renovation progress, achievable rents and construction costs must be refreshed before treating the return as decision-ready."
    ],
    "metrics": [
      [
        "Scheduled capital",
        "$5.19m",
        "Remaining plan as modeled"
      ],
      [
        "Annual NOI uplift",
        "$542k",
        "Modeled"
      ],
      [
        "Yield on cost",
        "10.4%",
        "Untrended"
      ],
      [
        "Levered XIRR",
        "11.5%",
        "From 2024 refinance basis"
      ]
    ],
    "architecture": [
      "Unit mix and renovation status",
      "Renovation schedule",
      "Capital budget",
      "NOI uplift",
      "Debt sizing",
      "Valuation and equity returns"
    ],
    "tested": [
      "Renovation cost",
      "Rent difference",
      "Exit value and levered return"
    ],
    "risks": [
      "The remaining-unit count is dated August 2024.",
      "Rent uplift comes from observed in-place differences rather than a current market-rent study.",
      "Construction cost, downtime, turnover and leasing assumptions need a current scope review."
    ],
    "sources": [
      [
        "SEC final prospectus",
        "https://www.sec.gov/Archives/edgar/data/2038433/000153949724002197/0001539497-24-002197-index.htm"
      ],
      [
        "SEC FY2025 asset report",
        "https://www.sec.gov/Archives/edgar/data/2038433/000188852426008598/0001888524-26-008598-index.htm"
      ],
      [
        "SEC June 2026 loan-status report",
        "https://www.sec.gov/Archives/edgar/data/2038433/000188852426012409/0001888524-26-012409-index.htm"
      ]
    ],
    "images": [
      [
        "assets/models/multifamily-value-add-summary.png",
        "Remaining capital, NOI uplift and projected return"
      ],
      [
        "assets/models/multifamily-value-add-returns.png",
        "Renovation return schedule"
      ],
      [
        "assets/models/multifamily-value-add-sensitivity.png",
        "Renovation yield sensitivity"
      ]
    ],
    "findingTitle": "Renovation result",
    "architectureTitle": "Value-add build",
    "testedTitle": "Program sensitivities",
    "limitsTitle": "What must be refreshed",
    "buildTitle": "How I tied scope to value",
    "outputsKicker": "Renovation views",
    "outputsTitle": "Capital plan, NOI uplift and return",
    "outputsIntro": "Remaining units and cost feed achievable rent, NOI uplift, debt capacity and the projected equity return.",
    "limitsKicker": "Execution limits",
    "basis": "Public sources",
    "asOf": "Prepared through June 2026; renovation count dated August 2024"
  }
];
window.portfolioGroups = [
  {
    "id": "private-markets",
    "title": "Private equity, venture capital and private markets",
    "description": "Listed private equity research, LBO returns, fund cash flows, venture financing and ownership."
  },
  {
    "id": "real-estate",
    "title": "Real estate and private equity real estate",
    "description": "Property cash flows, debt sizing, downside cases and equity returns."
  },
  {
    "id": "investment-banking",
    "title": "Investment banking and M&A",
    "description": "Merger modeling, precedent transactions and deal valuation."
  },
  {
    "id": "credit-treasury",
    "title": "Credit analysis and treasury",
    "description": "Leverage, coverage, liquidity, rating limits and room for buybacks."
  },
  {
    "id": "equity-research",
    "title": "Equity research, valuation and public markets",
    "description": "DCF, trading comps, option pricing and public-market analysis."
  },
  {
    "id": "corporate-finance",
    "title": "Corporate finance and financial analysis",
    "description": "Financial statements, integrated forecasts, budgets and capital-allocation decisions."
  },
  {
    "id": "portfolio-risk",
    "title": "Portfolio management, risk and sustainable investing",
    "description": "Attribution, risk, stress tests, pension funding and climate analysis."
  }
];
