---
title: Special Mention
org: CODE reCET 3.0
kind: hackathon
period: Mar 2026
date: 2026-03
mark: SPECIAL
summary: Special Mention at a 36-hour hackathon at CET Trivandrum for an energy-aware edge compute controller for satellites, a scheduler that decides what an orbiting computer runs as power and ground contact come and go.
team: VioniX · 3 people
place: CET, Trivandrum
product: The controller
order: 5
---
## The hackathon

CODE reCET 3.0 was a 36-hour hackathon at the College of Engineering, Trivandrum, powered by Armada, with problem statements that were genuinely hard. We went in as team VioniX, three of us. It was unlike anything I had built before.

## The problem

A computer on a satellite has to make do with what it has. Its battery charges only while the panels are in sunlight, and it can talk to the ground only during short passes over a ground station. Some jobs are urgent, some need a link to Earth, some draw far more power than others. The question is what to run, what to hold back, and when, without ever draining the battery into an unsafe state.

## What we built

An energy-adaptive edge compute controller, built as a closed loop. On every tick it simulates the orbit, the solar input and the battery, generates incoming work, and makes its scheduling decisions against the energy and communication it actually has.

- **An energy-aware multi-level feedback queue.** Jobs are scored on deadline urgency, whether a communication window is open, and how much sunlight is coming, then sorted into low-power, deadline and high-power queues.
- **Safety modes governed by the battery.** As the charge drops, the scheduler steps into stricter modes and stops admitting power-hungry work, so the satellite never spends energy it can't afford.
- **Communication-aware execution.** Jobs that need a link wait for the next ground pass instead of running blind, with backpressure and fair handling so deferred jobs aren't starved.
- **Deterministic decisions.** The same inputs always produce the same dispatch, preemption and deferral, and every decision is logged with its reason.
- **Link loss that doesn't break anything.** When the link drops, the backend keeps running and buffers what it produces, then replays it in batches when contact returns.
- **A dashboard on top,** streaming live over WebSockets, to watch the scheduler's decisions, the energy state and what's coming up next. The backend is the single source of truth; the dashboard only shows it.

## My part

I set up the project and the backend structure, and built most of the scheduler: the scheduling engine, the queues, the deferred queue and its fairness, the battery-governed safety modes and the safe-discharge limit. I also did the integration that wired the simulation, scheduler and dashboard together, the WebSocket streaming, and the offline handling. My teammates built the orbital simulation, the priority scoring and the frontend.

## What it taught me

This one wasn't about making something that merely works. It was about how a system behaves under constraints, so we had to think in trade-offs, determinism and failure cases rather than features. Scheduling theory, real-time state, simulation accuracy: a lot of it was new, and we learned it in 36 hours.

## The result

A Special Mention from the judges.

*The screenshots are from a local run of the project, following the real orbit of the ISS. The capture caught it in eclipse and out of contact with the ground, so the mission view is paused on purpose while the scheduler holds communication jobs for the next pass.*
