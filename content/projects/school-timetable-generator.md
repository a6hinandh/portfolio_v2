---
title: School Timetable Generator
code: LDG-03
date: '2025'
type: Full-stack
summary: Constraint programming system that synthesizes feasible school timetables while diagnosing mathematical conflicts and validating manual edits in real time.
stack:
- Python
- FastAPI
- Google OR-Tools
- React
- Tailwind CSS
- MongoDB
repo: https://github.com/a6hinandh/School_TimeTable_Generator
live: https://timetable-generator-t4h3.onrender.com
role: My idea. I built the solver and backend, deployed it, and later rebuilt the UI
team: 2 people
duration: 3 weeks, then a 2.0 rework
status: Live
hallmark: First full-stack product
featured: true
---

## The problem

My mother is a teacher, and through her I learned that many Indian government schools still make their timetables by hand. No software, just paper and patience. Getting a timetable where no teacher is in two classrooms at once, every subject gets its hours, and nobody is overloaded can take days.

I knew I couldn't build something that handles every rule every school has. But if I could give them a solid timetable to start from, one they could then adjust, that alone would take most of the work off their hands.

## What I built

It was one of my first full-stack projects. A friend worked with me on the frontend; the idea, the solver and the backend were mine.

You walk through a four-step setup (classes, subjects, teachers and their availability), and the app hands the whole thing to Google's OR-Tools CP-SAT solver. Instead of trying combinations one by one, you describe the rules: no teacher in two places at once, labs in back-to-back double periods, a class teacher who takes the first period, a cap on each teacher's load. The solver finds a timetable that satisfies all of them, usually in well under a minute.

From there you can view the timetable by class or by teacher, edit it by hand, and export it as a PDF, an Excel sheet, a calendar file or a print-ready page. Timetables are saved with versions, so a school can keep drafts.

In June 2026 I came back to it for a 2.0. I moved the whole interface to Tailwind, redesigned it, and reworked parts of the backend.

## What broke

Two things taught me the most.

**When the answer is "impossible".** Sometimes there simply is no valid timetable, for example too few teachers for the hours required. A solver just says "infeasible", which is useless to a teacher. So before solving, the app checks the setup for impossible demands, and I added a second, relaxed model that's allowed to break rules at a cost and reports which ones it had to break. The teacher gets a plain sentence instead: a teacher is assigned 34 periods but is only available for 30, or a lab subject has an odd number of periods and can't be paired.

**Manual edits.** The moment a person swaps two cells, the timetable can become invalid without anyone noticing. Every edit is now checked on the server against the same rules before it's saved.

## What I learned

The hard part of a scheduling tool isn't scheduling. It's explaining failure to someone who doesn't care about constraints, and keeping a human's edits from quietly breaking what the solver got right. And building for one real person, my mother, kept every decision grounded.
