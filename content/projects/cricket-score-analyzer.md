---
title: Cricket Score Analyzer
code: LDG-08
date: '2025-10'
type: Full-stack
summary: A cricket scoring and analysis app built to learn data structures. Undo works as a stack, the batting order as a queue, partnerships as linked lists, player rankings as heaps and win probability as a search tree, all visible as you score.
stack:
- Python
- FastAPI
- React
- Recharts
- Tailwind CSS
repo: https://github.com/jas212-on/Cricket-score-analyzer
live: https://cricket-score-analyzer.onrender.com
role: Batting rankings, the data-structure analysis module and the analytics views, then the 2.0 rebuild
duration: Course project, then rebuilt
status: Live
hallmark: Data Structures & Algorithms course project
featured: false
---

## Why cricket

This started as our project for the Data Structures and Algorithms course. We wanted a domain where the structures wouldn't feel abstract. In India, cricket was the obvious choice: it's one of the most followed sports in the country, and a single match throws off a huge amount of data, including runs, wickets, strike rates, economies, partnerships and the state of the chase after every ball. Fans want those numbers during the match, and handling them well is exactly a data-structures problem.

So the project had two goals at once. Give cricket lovers real statistics, and make us understand how data is actually stored, handled and presented.

## How the structures show up

Each feature is built around a structure, and the app shows it working rather than hiding it:

- **Stack.** Every delivery you score is pushed onto a stack, so "Undo" pops the last ball and rolls back the runs, the bowler's figures and who's on strike.
- **Queue.** The batting order is a queue. When a wicket falls, the next batter comes off the front.
- **Linked lists.** Partnerships are chained one after another through the innings.
- **Heaps.** Batters and bowlers are ranked by runs, strike rate, wickets or economy.
- **Graphs.** A bipartite batter-versus-bowler matrix shows who dominated whom.
- **Search with memoisation.** A depth-first search over the remaining balls estimates the win probability at any point in the chase.
- **Dynamic programming.** A knapsack-style planner works out the best way to share the remaining overs among the bowlers.

There's also a live scoring room for recording your own match, and preset matches from the 2026 T20 World Cup semi-finals and final to explore.

## My part

In the course version I built the sorted batting statistics, the module behind the strategy analysis, and much of the analytics dashboard. In June 2026 I came back for version 2.0. That meant a new "clubhouse" design with scoreboard framing and serif headings, the World Cup match library, a rebuilt live scoring room and win predictor, and tests for the algorithms.
