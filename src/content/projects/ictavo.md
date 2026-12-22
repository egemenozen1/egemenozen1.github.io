---
title: "Ictavo"
category: "Data product / market intelligence"
thesis: "Shows what happened on the markets this week and what may explain it. Every number comes with its source and age, and missing data is named."
summary: "A market app that replays the week hour by hour, splits changes in your holdings into price, exchange-rate and transaction effects, and tests possible causes one by one — without investment advice or trading. A research lab adds backtests and probabilistic forecasts that are checked against a naive benchmark and state their limits. The public demo runs it in your browser with live public market data and a sample portfolio."
year: "2026"
role: "Product direction, data rules and full-stack build, with AI-assisted development"
status: "Public demo with live public data · private source"
liveUrl: "https://ictavo.mitoric.com/"
order: 3
flagship: true
disciplines: ["Data Analytics", "Product Development", "AI Engineering"]
technologies: ["React", "TypeScript", "Python", "FastAPI", "SQLite", "Motion", "Lenis", "Pyodide (WebAssembly)", "Cloudflare Pages, Functions & Workers KV", "CoinGecko, ECB, Fed, SEC & GDELT data"]
evidence:
  - state: verified
    text: "Optional AI narrative, tested with Claude Haiku on eight synthetic scenarios, three runs each (December 2026): one added repair step raised the answers that passed every check from 16 to 19 up to 22 of 24. No accepted answer contained an invented figure or advice."
  - state: verified
    text: "530 backend tests, 30 browser-engine tests, 31 tests for the live-data function and the type check pass, with 21 local and 14 demo browser journeys; CI green (4 December 2026)."
  - state: live
    text: "The public demo runs the same interface and Python calculations in the browser. Since 27 November 2026 it shows live public market data (crypto prices, ECB rates and series, central-bank and official releases, headlines) through a Cloudflare function and a scheduled cache, each value with its source and age; the sample holdings are invented."
  - state: limit
    text: "No investment advice, orders or trading. The lab's forecasts are research outputs — distributions with measured interval coverage, compared with a naive benchmark — not predictions to rely on. The explanation thresholds on the week screen are product judgement."
  - state: by-design
    text: "Local-first: in the full app, quantities and trades stay in a local SQLite ledger and a Why? page sends only the asset's public ID to CoinGecko and GDELT. In the demo, records stay in the visitor's browser."
  - state: by-design
    text: "Each possible cause is tested separately and stamped Fits, Partly, Doesn't fit or Can't check. Fitting the evidence is not presented as proof."
  - state: limit
    text: "The optional AI narrative is off in the public demo; the rules-based reading is used there. It was tested only on small synthetic sets, not with real users."
  - state: private
    text: "The source is private. Provider terms were reviewed from public documents; written confirmation from a data provider and a legal review of the terms and privacy pages are still open."
cover: "../../assets/work/ictavo-week.png"
coverAlt: "The week screen in Ictavo: the headline “A heavy week. 59 of 73 fell.” above an hourly line of the typical asset over seven days, with a replay slider. Sample portfolio with invented holdings."
coverCaption: "The week, replayable hour by hour. Sample portfolio, invented holdings."
---
## The question

What changed since I last looked, what may explain it, what did it do to my holdings, and what should I watch next? A first redesign answered this with a dense, dark dashboard. I replaced it: now the colour of a page follows the market, and every screen opens with one answer generated from data.

## Four screens

**The week** puts seven days into one sentence and one line you can drag or play back. Assets appear as bubbles sized by market value, central-bank publications sit on the timeline, and “What the week hid” surfaces measured facts — the worst hour, assets that moved against the crowd, large assets furthest below their peak (a research list, never a buy signal).

**Your beat** shows what changed in your holdings since your last visit, split into price, exchange-rate and own-transaction effects that add up exactly to the change in recorded value. A missing or changed price source is excluded and named.

**Why?** takes one asset and tests explanations one by one. A market-wide move counts when beta × Bitcoin covers at least 70% of it; an asset-specific one when the remainder is at least 1.5 times its usual size; volume is compared with its 30-day median.

**Ahead** lists the next official dates and Federal Reserve and ECB publications next to your exposure.

## Data and the AI boundary

In the local app, market data comes from CoinGecko, the ECB, the Federal Reserve and GDELT, cached in memory with timestamps and backoff; unreliable sources degrade to a stated gap. The accounting engine and ledger schema stayed unchanged through the rebuild. An optional model narrative receives public evidence only, and an answer is shown only if every statement cites that evidence and contains no advice, prediction or unhedged cause.

## Try it in two minutes

1. **The week**: read the one sentence, then drag the line to replay the week.
2. **Your beat**: choose *Try it with a sample portfolio* to see what moved the invented holdings.
3. **Why?** on one holding: check which explanations fit and which do not.
4. **Ahead**: the next official dates beside the holdings they can reach.

The first visit downloads about 11 MB to run the calculations in your browser.

## Limits

The full application is local and single-user. The public demo has live public data but a sample portfolio, no accounts and no AI, keeps records in one browser and downloads about 11 MB on the first visit. When a source is unavailable it shows the last answer with its age, or a stated gap, never an invented value. In the local app, live data covers crypto and official macro sources; stocks, ETFs and gold can be recorded but have no live feed. Portfolio returns are not computed because cash flows are outside the ledger. Real holdings in the new screens, a screen reader and a physical phone have not been tested.
