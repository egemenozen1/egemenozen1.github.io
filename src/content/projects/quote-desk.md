---
title: "Quote Desk"
category: "AI automation / customer operations"
thesis: "A customer can ask for a quote in plain language. The model reads the request, code calculates the price and a person approves the offer."
summary: "A German and English workflow for small service businesses. It asks for missing information, resumes when the customer replies and prepares a PDF quote for review."
year: "2026"
role: "Independent project · workflow design, integration and testing with AI-assisted development"
status: "Local prototype · synthetic evaluation · private source"
order: 11
flagship: true
disciplines: ["AI Automation", "AI Engineering", "Product Development"]
technologies: ["Python", "FastAPI", "LangChain", "LangGraph", "n8n", "SQLite"]
evidence:
  - state: verified
    text: "On 21 December 2026, 275 automated tests passed locally on Windows. This suite calls no real model and is separate from the live-model runs below."
  - state: verified
    text: "On 19 December 2026, the local n8n acceptance run passed 39 of 39 checks with Claude Haiku 5.5. Mail and CRM endpoints were local stand-ins."
  - state: verified
    text: "A separate evaluation on 18 December used nine synthetic lead requests, one run each. Haiku 5.5 extracted 27 of 27 service, quantity and deadline fields correctly, Sonnet 5.5 extracted 26 of 27. Too small to rank the models."
  - state: by-design
    text: "Application rules determine prices, discounts and tax. Staff review the offer before it can be sent."
  - state: private
    text: "The implementation is private. The example on this page uses fictional data and invented prices."
  - state: limit
    text: "No production customer deployment, no real mail or CRM provider tested, no measured labour savings. The small test set gives acceptance evidence only."
cover: "../../assets/work/quote-desk-approval.png"
coverAlt: "Quote Desk with quote Q-2026-0001 marked Needs approval: a German offer text for 180 square metres of deep cleaning, the calculation of 630.00 euros net, 119.70 euros VAT and 749.70 euros in total, and the buttons Approve, Edit and Reject."
coverCaption: "A quote waiting for a person. Fictional customer, invented prices."
---
## What happens when the request is incomplete?

A customer of a cleaning company writes: “Guten Tag, wir suchen Grundreinigung für unsere Büroräume innerhalb von 20 Tagen. Bitte senden Sie uns ein Angebot.” The service and the deadline are there. The area is missing, and the price depends on it. Guessing it would produce a convincing price for the wrong order.

Quote Desk asks for the number of square metres and saves its progress.

![The quote page while it waits for the customer: the German question asks for the extent in square metres, between 20 and 3000, and a note says that the e-mail is still in the outbox.](../../assets/work/quote-desk-question.png)

## From the reply to the PDF

1. **The customer replies** “es sind 180 m²”. The reply finds its quote through the number in the subject and the sender's address, and the workflow continues where it stopped.
2. **Code calculates** 180 × €3.50 = €630.00 net, €119.70 VAT, €749.70 in total. The price per square metre comes from the company's own list.
3. **A person approves**, edits or rejects the draft. Until then nothing can be sent.
4. **The PDF** carries the approved amounts in the customer's language.

![The PDF offer in German: deep cleaning, 180 square metres at 3.50 euros, 630.00 euros net, 119.70 euros VAT and 749.70 euros in total.](../../assets/work/quote-desk-pdf.png)

I recorded this run on 21 December 2026 with the built-in rule-based demo provider, so no model was called for these pictures. The interface says so in its sidebar.

## Where the model stops

LangChain extracts structured fields. LangGraph stores the workflow state between messages. Python checks the amounts in the draft and controls approval. The n8n workflows handle handoffs to mail and CRM systems. The application can also run offline with the labelled demo provider.

## What I learned from the tests

A model can recognise the deadline and still miss a service in a request that names several. In one German example, a model left that field empty. A reviewer could fill it in before pricing. I measure field extraction and pricing separately, because a correct calculation on the wrong items still produces the wrong quote.

The 39 integration checks covered a local setup. Before a customer pilot, I would verify sender identity, replayed replies and delivery failures with the intended mail and CRM providers.
