---
title: "Gatehouse"
category: "AI automation / customer operations"
thesis: "A customer asks for a quote by e-mail. The AI reads the request, fixed rules calculate the price, and a person approves the offer."
summary: "A German and English workflow for small service businesses. It asks for missing information, resumes when the customer replies and prepares a PDF quote for review."
year: "2026"
role: "Independent project · workflow design, integration and testing with AI-assisted development"
status: "Local prototype, formerly “Quote Desk” · private source"
order: 2
flagship: true
disciplines: ["AI Automation", "AI Engineering", "Product Development"]
technologies: ["Python", "FastAPI", "LangChain", "LangGraph", "n8n", "SQLite"]
evidence:
  - state: verified
    text: "On 23 December 2026, 704 automated tests passed locally on Windows with SQLite; 7 were skipped. This suite calls no real model and is separate from the runs below."
  - state: verified
    text: "On 22 December 2026, the end-to-end run with n8n passed 44 of 44 checks. An earlier run on 19 December with Claude Haiku 5.5 passed 39 of 39. Mail and CRM were local stand-ins."
  - state: verified
    text: "Reading messy e-mails with Claude Haiku 5.5, 23 December 2026: of 30 invented e-mails the model had not seen, it read 28 completely right in the first run, and all 30 prices were right. I wrote down the expected answers before the run. In the first set, before I corrected the program, it was 34 of 40."
  - state: by-design
    text: "Application rules determine prices, discounts and tax. Staff review the offer before it can be sent."
  - state: private
    text: "The implementation is private. The example on this page uses fictional data and invented prices."
  - state: limit
    text: "Synthetic data only. No company uses it yet, no real mailbox or CRM was connected, and no time savings were measured."
cover: "../../assets/work/quote-desk-approval.png"
coverAlt: "Gatehouse with quote Q-2026-0001 marked Needs approval: what the customer wrote, the offer text, the calculation of 65.45 euros per visit and 567.24 euros per month for 220 square metres, and the buttons Approve, Edit and Reject."
coverCaption: "A quote waiting for a person. Fictional customer, invented prices."
---
## Where the model stops

LangChain extracts structured fields. LangGraph stores the workflow state between messages. Python checks the amounts in the draft and controls approval. The n8n workflows handle handoffs to mail and CRM systems. The application can also run offline with the labelled demo provider.

## What I learned from the tests

A model can recognise the deadline and still miss a service in a request that names several. In one German example, a model left that field empty. A reviewer could fill it in before pricing. I measure field extraction and pricing separately, because a correct calculation on the wrong items still produces the wrong quote.

The integration checks covered a local setup. Before a customer pilot, I would verify sender identity, replayed replies and delivery failures with the intended mail and CRM providers.
