---
title: "AI Config Inspector"
category: "Open source / developer tool"
thesis: "See what your Claude Code and Codex configuration actually does."
summary: "A local, read-only inspector for coding-agent configuration: instructions, permissions, hooks, MCP servers and context overhead, with sanitized evidence and a fix for every finding."
year: "2026"
role: "Product direction, rule design and release, with AI-assisted development"
status: "Open source (MIT) · v0.1.0 on npm"
sourceUrl: "https://github.com/egemenozen1/ai-config-inspector"
order: 7
flagship: false
disciplines: ["Developer Tooling", "AI Engineering"]
technologies: ["Node.js", "JavaScript", "TOML and JSON parsing", "Model Context Protocol", "Self-contained HTML report", "Content Security Policy", "node:test", "GitHub Actions", "npm"]
tool:
  version: "0.1.0"
  command: "npx ai-config-inspector demo"
  runtime: "Node.js 22+"
  packageUrl: "https://www.npmjs.com/package/ai-config-inspector"
  releaseUrl: "https://github.com/egemenozen1/ai-config-inspector/releases/tag/v0.1.0"
  highlights:
    - "92 rules across settings, permissions, hooks, MCP and instructions"
    - "Shows what each agent loads, and where the two drift apart"
    - "Read-only, offline, credentials redacted"
evidence:
  - state: verified
    text: "43 unit tests pass in CI on Linux, Windows and macOS with Node 22 and 24, on the release preparation commit (30 November 2026)."
  - state: live
    text: "Version 0.1.0 is released on GitHub and npm under the MIT license, with an interactive demo on a synthetic project."
  - state: by-design
    text: "Files are only read. User-level configuration is inspected only on request, credentials are redacted at ingest, and there is no telemetry."
  - state: limit
    text: "Token counts are estimates and conflict detection is heuristic. Skills, plugin manifests, managed settings, and Codex hooks and profiles are not covered yet."
cover: "../../assets/work/config-inspector-overview.png"
coverAlt: "The AI Config Inspector overview sheet: 13 errors to fix, and an elevation drawing of the files Claude Code and Codex load."
coverCaption: "The overview for the bundled demo project. Synthetic data."
---
## The question

Agent configuration fails silently. A permission rule never matches, a hook never fires, a long instruction file is cut off, or two files tell an agent opposite things. The inspector shows the effective behaviour before it surprises someone.

## What it checks

Syntax, Claude Code settings, permission rules, hooks, MCP servers, Codex configuration, instruction files, context budget and credential-like values. Every finding states how it was determined: documented, file fact, inferred or heuristic.

## What each agent loads

The report draws Claude Code's instruction and import tree next to Codex's chain of instruction files, explains permission precedence, lets you test a tool call against your rules, and surfaces drift between the two agents.

## Limits

Rules reflect the documentation at the time of release, so unknown keys are reported as information rather than errors. The permission tester explains documented matching behaviour; it is not a security guarantee.
