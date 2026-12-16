---
title: Saathi
date: '2026-05'
type: Hackathon
summary: Behavioural defence layer for net banking that spots coercion scams, like digital arrest and fake KYC, from how a person types and hesitates, and blocks the payment before the money leaves.
stack:
- Next.js
- TypeScript
- Tailwind CSS
- FastAPI
- scikit-learn
- SHAP
- SQLite
repo: https://github.com/a6hinandh/Saathi
role: Built the first full prototype and the 2.0 rebuild. Banking portal, telemetry, risk flow and dashboards
team: 4 people
duration: Hackathon, then a 2.0 rebuild
status: Prototype
featured: false
---

## The problem

The scams hurting people in India today often aren't hacks. In a "digital arrest" or fake KYC scam, the victim logs in with their own password on their own phone. Everything looks legitimate to the bank, because it is the real customer. They're just being coached on a call, under pressure, to send money to someone else.

So the question Saathi asks is different: not "is this the right person?" but "is this person acting freely?"

## What we built

Saathi is a mock internet banking portal with a fraud engine running behind it. While someone makes a payment, a small telemetry layer in the browser watches *how* they do it, never *what* they type: the rhythm of their keystrokes, long pauses, how often they leave the window, pasted payee IDs, and how many times they rewrite the amount.

When they hit pay, the backend combines three opinions:

- **A behaviour model** (Isolation Forest) that asks whether this session looks unlike normal use.
- **A note classifier** that reads the payment note for scam language like "KYC update fee" or "digital arrest protection".
- **Coercion rules** for the patterns scammers rely on, like a large amount to a brand-new UPI handle.

These produce one of four decisions: allow, warn, ask for extra verification, or block. A block comes with plain reasons and the national cybercrime helpline number. On the bank's side, an operations dashboard shows every flagged session, its scores and the signals that drove them. The design also includes a **silent panic PIN** (so far only its setup screen): a customer being coerced would enter it, and the transfer would appear to go through while the money is held and the bank is alerted.

I built the first full prototype (the banking portal, the telemetry layer and the risk flow) and later the 2.0 rebuild of the whole interface. My teammates strengthened the ML backend and added SHAP explanations to the analyst view.

## Honest status

It's a prototype. The models are trained on synthetic data, the bank and its payments are simulated, and nothing has been tested on real fraud. On its own test scenarios it gets the clear cases right, and it struggles on deliberately ambiguous ones. The repo reports that openly. What it shows is the idea: behaviour can reveal pressure that credentials never will.
