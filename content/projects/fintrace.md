---
title: FinTrace
date: '2026-03'
type: Hackathon
summary: Concept prototype of an anti-money-laundering cockpit, where an analyst triages alerts, traces money through a transaction graph, and builds an evidence report in one flow.
stack:
- React
- TypeScript
- Vite
- Tailwind CSS
repo: https://github.com/a6hinandh/VioniX_FinTrace
live: https://fintrace-vx.vercel.app
role: Solo build. Design and frontend
team: Solo
duration: Hackathon, then a redesign
status: Concept prototype
featured: false
---

## The idea

Money laundering rarely shows up in a single transaction. It shows up in shapes: money split into small amounts to stay under reporting limits, passed through a chain of accounts, or sent in a circle back to where it started. Bank analysts hunting for these shapes usually juggle separate tools for alerts, investigation and reporting, and most of the alerts are false alarms.

FinTrace imagines a single cockpit for that work. An analyst sees live alerts, opens one, follows the money across a network graph of accounts, reads why the risk score is what it is, and turns the case into an evidence package, all in one place.

## What's in it

I built it for a hackathon to show the product concept, and later redesigned it.

- **Dashboard:** live counters, a transaction network, and a panel explaining each flagged entity.
- **Alert triage:** filter, assign and move alerts through review, escalation and resolution.
- **Investigations:** case timelines, collaboration notes and an audit trail.
- **Intelligence Lab and Simulation Studio:** inject a laundering pattern (layering, round-tripping, structuring, a dormant account waking up) and watch it flow through detection and triage.
- **Reports:** evidence packages ready to export.

## Honest status

This is a frontend-only concept. There's no backend and no real detection engine: every transaction, alert, score and graph comes from mock data. The numbers on screen illustrate the idea; they aren't results. What it shows is the product thinking, meaning what an investigator's day could look like, and that's what it was built to show.
