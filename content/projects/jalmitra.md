---
title: JalMitra
code: LDG-05
date: '2025-09'
type: Hackathon
summary: Ask India's groundwater data a question in plain language, in six languages, and get an answer grounded in the government's own assessments, plus a map, forecasts and advice for farmers.
stack:
- Python
- FastAPI
- Neo4j
- Pinecone
- Google Gemini
- React
repo: https://github.com/a6hinandh/Jalmitra_Backend
live: https://jalmitra.onrender.com
role: Built the GraphRAG pipeline with a teammate, role-based answers and the data visualisation, then rebuilt the whole platform for version 2
duration: Hackathon, then rebuilt
status: Live
hallmark: Smart India Hackathon 2025
featured: false
---

## The problem

Groundwater is one of India's main sources of water, and it's being drawn faster every year. The Central Ground Water Board does assess it carefully, district by district, and publishes the results. But they come out as dense tables in PDFs and spreadsheets that only a specialist can really read. A farmer deciding what to sow, a panchayat planning a recharge pit, or someone who just wants to know whether their district's water is safe has no easy way to ask.

We built JalMitra (जलमित्र, "friend of water") for the Smart India Hackathon 2025. The more we read into the problem, the more it felt like something that needed to exist: something that makes people understand how serious the issue is, not just a place to look up numbers.

## What we built

At its core is a chat assistant. You ask a question in plain language, and the answer is built only from the assessment data, never from the model's own memory. Every question goes two ways:

- a **knowledge graph** in Neo4j that holds the structure (state → district → year → metric);
- a **vector index** in Pinecone for searching the assessment text by meaning.

Gemini is then given the merged results and asked to summarise them, not to invent anything. If the graph is unavailable, it falls back to semantic search instead of failing.

The answers change with who's asking:

- **Farmers** get plain language and a sowing and irrigation advisory.
- **Policymakers** get comparisons and a what-if simulator ("what if we cut farm usage by 15%?").
- **Researchers** get the sources behind every answer.

It works in English, Hindi, Telugu, Tamil, Kannada and Malayalam, with no login anywhere.

Around the chat there's:

- an interactive map of every state;
- comparison charts;
- a deliberately simple forecast of where each region's extraction is heading, which is honest about its own confidence;
- PDF reports;
- a way for anyone to submit a real well-depth reading for their district.

## My part

During the hackathon I set up the vector store, and built the GraphRAG pipeline together with a teammate. I added role-based answers and insights, and built the data visualisation on both the backend and the frontend. In July 2026 I came back and rebuilt the platform for version 2. That brought in forecasting, the simulator, the farmer advisory, reports, field data and the map. It's deployed and running today.

## Where it stands

The data covers the 2023 and 2024 assessment cycles for 28+ states and union territories. District-level detail currently exists only for Kerala's 14 districts, and the app says so openly rather than guessing. Widening that coverage, partly through the readings people submit, is the next step.
