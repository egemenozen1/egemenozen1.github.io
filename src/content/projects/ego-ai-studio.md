---
title: "EGO AI Studio"
category: "Agent systems / AI automation"
thesis: "My own AI office. It shows what I have to do next, hands work to AI agents and stops before anything that cannot be undone."
summary: "A local program I built for my own work. One page shows the next step for me and the jobs for the AI. A Director passes each job to the fitting specialist agent. Sending, publishing, buying and pushing stay with me."
year: "2026 — ongoing"
role: "Creator and solo developer, with AI-assisted development"
status: "In daily use on my computer · private source"
order: 6
flagship: true
disciplines: ["AI Engineering", "AI Automation", "Product Development"]
technologies: ["Claude Code subagents", "Claude API", "Node.js", "Claude Code hooks", "Obsidian", "n8n"]
evidence:
  - state: verified
    text: "1,228 automated tests on 22 December 2026, without a paid model call. 1,225 passed in the full run; three hit their time limit on the busy computer and passed when run alone. After the start page was added, every test file passed again on 23 December."
  - state: verified
    text: "One agent or a team? Twelve synthetic requests with Claude Haiku 5.5, 44 runs, 22 December 2026: the team scored 98.6 of 100, a single specialist 95.3. That difference could be chance (p = 0.5), and the team cost 2.4 times as much. One specialist stays the default."
  - state: by-design
    text: "Sending, applying, publishing, buying and pushing stay with me."
  - state: private
    text: "The program and its data are private. The picture shows the real start page with invented tasks."
  - state: limit
    text: "One user: me. It has no customers, and I have not measured how much time it saves."
cover: "../../assets/work/ai-studio-desk.png"
coverAlt: "The start page “Masam” in Turkish: the next step in large letters with the button Done, a list of jobs for Claude with Copy buttons, one open task for the owner, a field for a new job, and three project cards with progress bars."
coverCaption: "“Masam” (my desk), the start page. The interface is Turkish; the tasks are invented."
---
## What it is for

I work on several projects at once, together with AI agents. EGO AI Studio answers three questions on one page: What do I have to do next? What can the AI do now? Where does each project stand?

- **My next step** stands at the top, one at a time.
- **Jobs for Claude** come with a ready brief to copy: the task, the folder and the rules that always apply.
- **Projects** show how many of their tasks are done.

The page reads and writes one plain note, so I can also edit it by hand. If the note has changed in the meantime, the program refuses to overwrite it.

## How a job runs

A Director reads the request. It answers a short question itself or gives the job to one of nine specialists, for example research, software, finance or quality review. A second specialist joins only when a part needs different skills. Code compares figures and web addresses in an answer with the sources.

## What I measured

Does a team of agents beat a single one? On twelve requests I could not show a clear benefit, but the team cost 2.4 times as much and took about a third longer. I had written down the rule for the decision before I saw any result, so the simpler setup stayed. The requests were easy enough for both, and I tested only one model.

## An earlier run, step by step

This is a shortened replay of a coordination test from November 2026, when the office had six specialists.
