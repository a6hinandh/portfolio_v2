---
title: GroundML
code: LDG-12
date: '2026-10'
type: AI
summary: Multi-agent AutoML that tests its plans on real data before trusting them. Describe the goal in plain language, and a team of LLM agents plans, verifies, trains and reports a model.
stack:
- Python
- FastAPI
- Google Gemini
- LightGBM
- Polars
- Next.js
- TypeScript
repo: https://github.com/VioniX37/VX04
role: Architecture, core pipeline, integration
team: 5 people
status: In progress
hallmark: Artificial Intelligence course project
featured: 5
---

## Where it started

GroundML began as our academic project for the Artificial Intelligence course. We picked a recent research paper, AutoML-Agent (ICML 2025), and set out to rebuild it from the paper and then improve on it. In that system a team of LLM agents takes a dataset and a request in plain English, plans candidate machine-learning pipelines, writes the training code and reports the result.

## What we changed

The original picks its plan by asking the LLM to *predict* how well each plan will score, and never checks. GroundML runs the candidates on growing samples of the real data and keeps the one that actually measures best. That is where the name comes from: the choice is grounded in real runs.

Around that we added:

- **Experience memory:** plans, scores and bug fixes from past runs on similar datasets feed into new ones.
- **Large data on a laptop:** Parquet ingest and LightGBM/XGBoost, tested on 8.9 million rows with 16 GB of RAM and the Gemini free tier.
- **Checks you can trust:** a data audit before training catches leaky columns, and a model card after it explains the result.
- **A web UI** that streams every step of a run live, plus human approval of plans, model serving and time-series forecasting.

I designed the architecture and built the core pipeline, the research extensions and the web UI, then integrated the feature tracks my four teammates built.

## Where it stands

The early results are interesting: the LLM's predicted scores were consistently over-optimistic, and grounding changed its pick to the measured best in two of the four runs that used it. The course submission is done. We haven't decided yet whether to close it there or carry it on into a research paper, so for now it stays a work in progress.

*The screenshots come from a local run in offline demo mode, where a stand-in replaces Gemini but the models are really trained on a small sample churn dataset.*
