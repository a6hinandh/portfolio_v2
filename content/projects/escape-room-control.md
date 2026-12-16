---
title: Escape Room Control
code: LDG-07
date: '2026-02'
type: Full-stack
summary: The platform that ran The Survival Room, a timed escape-room event at my college. It handled team logins, live countdowns, key submissions, a control room for the organisers and a public leaderboard.
stack:
- TypeScript
- Next.js
- React
- Supabase
- PostgreSQL
- Tailwind CSS
repo: https://github.com/a6hinandh/escape_room
live: https://escape-room-gamma-one.vercel.app
role: Built it end to end
team: Solo
duration: Built for one event, then hardened
status: Live
featured: false
---

## Why it exists

I was part of my college's technical club when the college ran **The Survival Room**, an escape-room event where teams of four had a fixed window to work through puzzles and find a final key. Running that by hand, with clocks, paper clues and someone tracking who's still in, doesn't hold up once several teams are playing at once. The organisers needed a platform for the game to happen on, so I built one.

It was also my first build with Next.js.

## How it works

There are three views, all updating live:

- **Teams** sign in with the email the organisers mapped to their Team ID. They get a big countdown, any documents assigned to them, and a box for submitting the key. They have a limited number of attempts, and the session ends on its own when time runs out.
- **The control room** is where organisers register teams and set the session length and attempt limit. From there they hand out documents and per-team keys, and can start, stop, pause or terminate any team's session. They can also broadcast a message that appears full-screen on every team's device.
- **The leaderboard** is public, and ranks the teams that got out by how long it took them.

Each team's status (standby, active, survived, deactivated or terminated) is worked out from its row in the database in a fixed order of priority. That way the control room, the team's screen and the leaderboard always agree.

## Making it solid

The first version was built quickly for the event itself. In June 2026 I came back and hardened it:

- Sessions moved to server-side auth, and every change to the database now goes through server actions that check who's asking.
- The database rules are strict: participants can only read their own row, and the correct key is never sent to the browser, only whether one has been assigned.
- I added tests, end-to-end smoke tests and CI.

The screenshots here use demo data rather than the real event's.

## What's next

I built this for one event, with no long-term plan behind it. But it came out well enough that I can see what it could become with a bit more work: a general platform where anyone can host this kind of timed, team-based game for their own event.
