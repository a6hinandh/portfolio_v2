---
title: VioniX Sovereign Engine
code: LDG-14
date: '2026-09'
type: Hackathon
summary: A mathematical optimization solver for LP, MILP, QP and MIQP, written from first principles as an Indian alternative to commercial solvers, with an independent certificate on every answer.
stack:
- Python
- NumPy
- SciPy
- Numba
- PyTorch
- FastAPI
- Next.js
repo: https://github.com/VioniX37/VX03
role: Solver engine, benchmarks, dashboard
team: VioniX
status: Under review
hallmark: Smart India Hackathon 2026
featured: 4
---

## The problem

This was our entry for Smart India Hackathon 2026. The problem statement asked for an indigenous, GPU-accelerated optimization solver, a sovereign alternative to commercial tools like CPLEX and Xpress.

Power grids, refineries, logistics networks and defence planning in India run on these foreign, licensed solvers. That means recurring licence costs, dependence on outside licence servers, internals nobody can audit, and trouble in air-gapped environments.

## What we built

A solver where every algorithm is written in the repository itself: simplex, interior point, a GPU-ready first-order method (PDLP) for very large problems, and branch-and-cut for integer problems. It doesn't call Gurobi, HiGHS or any other solver, and a test enforces that. Those solvers appear only in the benchmark scripts, for comparison.

Two ideas shape it:

- **Proof, not trust.** After every solve, an independent validator rebuilds the problem from the raw model and checks the answer: constraints, bounds, integrality, objective and optimality. Each result is labelled certified optimal, certified feasible or failed.
- **A glass box.** Every stage, from presolve to the method the engine picked, the search tree and the certificate, is visible in a dashboard and on the command line.

## The numbers

On a supply-chain problem with a million variables and three million nonzeros, on a 12-thread laptop, it ran several times faster than HiGHS, a strong open-source solver, and reached the same optimum as Gurobi to within about one part in ten million. On a Tesla T4 GPU, the same million-variable problem solved in under 10 seconds, against about 5 minutes for single-threaded HiGHS (that run used a looser tolerance, so it isn't a like-for-like comparison).

We're also honest about where it's behind. Gurobi is still about three to four times faster on the large problem, and on small and medium problems HiGHS is far faster than we are. Our strength today is large sparse problems and answers you can verify.

## Where it stands

We submitted the engine, and it's still under review. The Smart India Hackathon 2026 results haven't been announced yet, so what happens next depends on that.

*The screenshots are from a local run of the dashboard. The head-to-head race replays the team's recorded measurements, and the workbench solve was run live.*
