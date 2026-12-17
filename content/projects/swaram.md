---
title: Swaram
date: '2026-09'
type: Hackathon
summary: Voice-first app for India's ASHA health workers that turns a natural Malayalam conversation at the doorstep into a verified health survey, and remembers every household across visits.
stack:
- React Native
- Expo
- TypeScript
- FastAPI
- MongoDB
- Google Gemini
- Sarvam AI
repo: https://github.com/a6hinandh/Swaram
role: Started and led the build. App structure, longitudinal vitals, the reporting module and the final UI
team: 4 people
duration: Hackathon weekend
status: Prototype
hallmark: Hack26 · Care Beyond Labels
featured: false
---

## The problem

ASHA workers are the front line of public health in India. They go door to door, recording pregnancies, child growth, blood pressure and chronic illness for every household in their ward. The apps they're given to do this are walls of dropdowns and nested forms, filled in on cheap phones while standing at someone's doorstep. Fields get skipped, surveys get rushed, and each visit is filed and forgotten. Nothing connects this year's reading to last year's.

We built Swaram at Hack26 (IEEE MACE), under the theme **Care Beyond Labels**.

## What we built

Swaram (സ്വരം, "voice") replaces the form with a conversation. The worker simply talks about the visit in Malayalam. Swaram transcribes it, pulls out the survey fields, vitals and risk factors, and asks out loud for anything that's missing ("what was the BP?"). It then shows everything on a review card, and **nothing is filed until the worker checks and confirms it**.

Around that core:

- **Household memory.** Every family has a running record across visits, so the worker sees what happened last time before stepping in.
- **Vitals and change tracking.** Today's readings are compared with each person's own history, so a quiet rise in blood pressure stands out.
- **Screening built in:** the government's CBAC checklist for chronic disease, a short mental health screen (GAD-2 and PHQ-2), and malnutrition checks for children.
- **Local conditions.** Live weather and air quality for the ward, tied to the people in it who are most at risk.

It's fully bilingual, offline-first, and built in Malayalam from the ground up rather than translated afterwards.

I set up the project and its four-module structure, built the longitudinal vitals engine and the reporting and priorities module, and did the final UI pass. My teammates built the voice pipeline, the database and backend, and the mental health and climate modules.

## Why it matters

What excites me most is what happens if something like this runs at scale. Every visit becomes structured, verified data instead of a half-filled form. Collected with consent and across thousands of wards, that's a picture of the country's health from the grassroots up: where anaemia is rising, which villages are missing vaccinations, where heat is hurting the elderly. Health planning could start from what's actually happening at people's doorsteps, instead of guesses.

## What I learned

Designing for someone standing in the sun with a phone in one hand is a different problem from designing for a desk. The best interface for them was almost no interface: talk, check, confirm.
