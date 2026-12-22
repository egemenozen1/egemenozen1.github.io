---
title: "FutureMe AI"
category: "Decision lab"
thesis: "Helps you think through a hard decision, write down what you expect, and check later whether you were right."
summary: "A local-first decision lab. It frames a choice in your own words, asks you to set the probabilities, helps you commit, and later compares what you said with what actually happened. It never predicts outcomes."
year: "2026"
role: "Product direction, backend, interface and deployment, with AI-assisted development"
status: "Live public demo"
order: 4
flagship: true
disciplines: ["Product Development", "AI Engineering", "Data Analytics"]
technologies: ["Python", "FastAPI", "React", "TypeScript", "Vite", "Motion", "Claude API (off by default)", "Docker", "Render", "GitHub Actions"]
liveUrl: "https://futureme-ai-6rgq.onrender.com/"
evidence:
  - state: verified
    text: "Filter against promises of a guaranteed outcome, 344 synthetic Turkish sentences (17 December 2026, development version): all 169 promises blocked; harmless sentences blocked by mistake fell from 133 to 24 of 175. Most of these sentences were also used to improve the filter, so this is not a blind result."
  - state: verified
    text: "135 Python tests, 10 web unit tests, the type check and 12 browser journeys on desktop and mobile pass (re-run on 26 November 2026)."
  - state: limit
    text: "The live demo runs guided templates with AI switched off. The Claude path is not live; only its framing step had small checks with real models on synthetic cases (December 2026), not a quality evaluation."
  - state: live
    text: "The public demo runs the new version, with a fictional worked example that shows the full loop."
  - state: by-design
    text: "FutureMe never predicts outcomes or gives odds. You set every probability."
  - state: by-design
    text: "Decisions are saved only in your browser: no account, database, cookies or analytics. Framing sends the text to the server for that request; it is not logged or stored."
  - state: private
    text: "Source repository is private. Screens show a fictional example."
cover: "../../assets/work/futureme-home.png"
coverAlt: "FutureMe home: “Decide today. Find out who was right.” beside a fork diagram with three options and dated predictions, above the field “What are you deciding?”."
coverCaption: "Live demo home, captured 26 November 2026."
---
## The problem

People facing a job offer, a move or a course already have plenty of advice. What they lack is a record of what they expected at the time. Six months later hindsight rewrites the story, so nothing is learned about their own judgement.

## One loop, four stages

**Frame** turns free text into the real options, what matters, what is still unknown and the assumptions underneath. **Forecast** asks for your own probability or number on dated predictions. **Decide** runs a pre-mortem and records a commitment, with calendar check-ins. **Keep score** compares predictions with what happened: a Brier score, an honesty curve of what you said against what came true, and how far time and cost estimates drift.

The fork is the product's signature: today branches into one road per option, and every dated prediction is a knot on its road.

## AI, where it helps and no further

The AI integration is built but switched off in production. It is designed as a bounded drafting engine for frames, pre-mortems and reflections — behind consent, a daily budget, a safety screen and an output critic that rejects certainty language and invented numbers — and is tested against a recording fake. During development in December 2026, only the framing step had small checks with real Claude models on synthetic cases; they found false refusals in the safety filter and do not measure answer quality. What actually runs today is the deterministic, structured guided mode, and it says so. Money and time ranges come from a seeded, versioned simulation rather than from a language model.

## Safety and privacy

Crisis language is detected before any engine runs and is routed to human help; nothing is sent to AI. Regulated topics are framed but never judged. Decisions can be exported, imported or deleted at any time.

## What changed

The first version compared three fixed fictional scenarios and accepted no personal input. The rebuild lets people work on real decisions by keeping them in their own browser, and moves the simulation from being the product to one optional tool inside a decision.

## Try it in two minutes

1. **Open a worked example**: a fictional decision whose check dates have passed.
2. **Track record**: what was said against what happened.
3. **Decide**: type a choice with two options and press *Frame my decision*. The probabilities stay empty until you set them.

The free hosting plan sleeps when idle, so the first request can take up to about a minute.

## Limits

The browser storage is unencrypted and lives on one device. A Brier score becomes meaningful only after roughly ten resolved predictions. No usage or outcome metrics are claimed, and nothing here is financial, medical, legal or psychological advice.
