---
title: Adaptive Learning Agent
code: LDG-09
date: '2026-01'
type: Hackathon
summary: A desktop study companion that watches what a student is actually studying, works out what they know, and builds the roadmap, quizzes and schedule around them instead of the other way round.
stack:
- Python
- FastAPI
- React
- Tauri
- Tesseract OCR
- Google Gemini
- Supabase
repo: https://github.com/jas212-on/adaptive-learning-agent
role: Frontend and the learning features. Detection flow, roadmaps, concept graph, timetable, suggestions and AI assistant, then the production hardening pass
team: 4 people
duration: Hackathon, then reworked
status: Prototype
featured: false
---

## The idea

Almost every learning platform works the same way. Someone decides the course, the order and the pace, and the student is expected to follow it. If they learn differently, or they're already halfway through a topic from somewhere else, the platform doesn't notice.

We wanted to flip that. The Adaptive Learning Agent puts the learner at the centre and builds everything else around the way they already study. It was one of the first full applications our team built, made for a hackathon as a desktop app rather than a website, and I still like the concept more than almost anything else I've worked on.

## How it works

- **It notices what you're studying.** With detection switched on, the app reads your screen with OCR, whether that's a PDF, VS Code, a browser tab or slides. It filters out what isn't study material and asks Gemini what the topic is. You don't pick a course; your own studying becomes the course.
- **It works out what you know.** Every quiz answer updates a Bayesian Knowledge Tracing model of how well you've mastered each concept. Mastery also decays over time, so a topic you haven't touched in weeks comes back for review.
- **It plans around you.** From the detected topics it builds a roadmap, a concept dependency graph showing what to learn first, explanations, and quizzes that get harder as mastery rises. It also produces a study timetable weighted towards your weakest topics and nearest deadlines.

Privacy was part of the design from the start. Screen capture can be switched off completely, with text pasted in by hand instead.

## My part

I built most of the frontend during the hackathon: the detection page, the module-wise roadmaps, the concept graph, the timetable, summaries, suggestions and the AI assistant, wired up to the backend as we went. Later I came back for a production pass. That meant JWT verification and config checks on the backend, database migrations checked into the repo, an offline sync queue with retries so progress isn't lost, a proper design-token system, and full documentation. A teammate has since wrapped it in a native Tauri desktop shell.

## What I learned

The hardest part wasn't technical. On the surface, plenty of existing products look like this one, and in a short judging slot it's easy to be read as "another AI tutor". The difference is the direction things flow, from the student outwards rather than from the syllabus inwards. That has to be shown in the first minute, not explained at the end. I think about that a lot now when I pitch anything.
