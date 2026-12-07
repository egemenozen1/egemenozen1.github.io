---
title: "AI Session Doctor"
category: "Open source / developer tool"
thesis: "Find out why your Claude Code and Codex sessions burn context, not only how many tokens they used."
summary: "A local command-line tool that reads the session logs Claude Code and the Codex CLI already write to disk and turns them into a single-file dashboard of evidence-backed diagnostics."
year: "2026"
role: "Product direction, diagnostic rules and release, with AI-assisted development"
status: "Open source (MIT) · v0.1.0 on npm"
sourceUrl: "https://github.com/egemenozen1/ai-session-doctor"
order: 6
flagship: false
disciplines: ["Developer Tooling", "AI Engineering", "Data Analytics"]
technologies: ["Node.js", "JavaScript", "JSONL log parsing", "Self-contained HTML dashboard", "SVG charts", "esbuild", "node:test", "GitHub Actions", "npm"]
tool:
  version: "0.1.0"
  command: "npx ai-session-doctor --demo --open"
  runtime: "Node.js 18.17+"
  packageUrl: "https://www.npmjs.com/package/ai-session-doctor"
  releaseUrl: "https://github.com/egemenozen1/ai-session-doctor/releases/tag/v0.1.0"
  highlights:
    - "Context growth, cache rebuilds, repeated reads, retry loops"
    - "Each finding labelled measured, heuristic or mixed"
    - "Prompts and responses are never stored or exported"
evidence:
  - state: verified
    text: "53 tests pass in CI on Linux, Windows and macOS with Node 18 to 24, on the release preparation commit (30 November 2026)."
  - state: live
    text: "Version 0.1.0 is released on GitHub and npm under the MIT license, with a bundled demo on synthetic sessions."
  - state: by-design
    text: "One static HTML file with no server, account or telemetry. Its Content Security Policy blocks network requests, and a share mode pseudonymises paths, projects, branches and commands."
  - state: limit
    text: "Cost is an estimate at API list prices, not a bill or subscription quota. Heuristic findings can be wrong, and both tools change their log formats over time."
cover: "../../assets/work/session-doctor-overview.png"
coverAlt: "The AI Session Doctor overview: the headline “5 of 12 sessions show patterns worth fixing” above token, context, cache and failure figures."
coverCaption: "The overview for the bundled demo. Synthetic sessions."
---
## The question

A token counter says how much a coding session used. It does not say why: whether the context kept growing, the cache was rebuilt after a pause, the same file was read again, or a failing command was retried unchanged.

## What it diagnoses

Context growth and compaction, long-context load, cache rebuilds after idle gaps, files re-read without changes, identical tool calls, blind retry loops, large tool outputs, edit failures and bookkeeping turns. Every finding shows its evidence and suggests a concrete fix.

The detectors are deliberately conservative: a re-read after an edit or a compaction is not flagged, and re-running tests after changing code is not a retry loop.

## Measured versus heuristic

Token counts, cache reads and writes, error flags and timestamps are read from the log. Interpretations are labelled as heuristic, with a note on what could make them wrong. The what-if replay is a simulation, not a promised saving.

## Limits

Tool output sizes are estimated from characters. Models without a known price are reported as unpriced. Subscription plans meter usage differently and do not expose it in these logs.
