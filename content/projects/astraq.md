---
title: AstraQ
code: LDG-06
date: '2025'
type: Hackathon
summary: Hybrid retrieval system combining semantic search and knowledge graphs to ground language models in continuously indexed satellite data.
stack:
- React
- TypeScript
- Tailwind CSS
- FastAPI
- Neo4j
- FAISS
- Google Gemini
- Firebase
repo: https://github.com/a6hinandh/AstraQ_Backend
live: https://astraq-am.onrender.com
role: Built the frontend, then rebuilt it and took the backend to production
team: 4 people
duration: Hackathon, then months of rework
status: Live
hallmark: Bharatiya Antariksh Hackathon 2025
featured: true
---

## The problem

ISRO's MOSDAC portal holds a huge amount of Indian satellite data: missions, payloads, data products, and hundreds of PDFs explaining them. Finding a simple answer, like which products INSAT-3DR offers or how sea surface temperature is retrieved, means digging through menus and documents. The Bharatiya Antariksh Hackathon 2025 asked for an AI help bot that could answer those questions directly.

## What I built

For the hackathon, our team of four built the first version, and I built the frontend: the landing page, login, and the first chat interface. We submitted it, and we didn't get selected.

We didn't drop it. A teammate built a working backend that combined a knowledge graph with document search. I then took that further and turned the whole thing into a product:

- **A rewritten frontend** in React 19, TypeScript and Tailwind, with Framer Motion. It has a chat with cited sources and follow-up suggestions, an interactive knowledge graph explorer, a satellite catalogue with per-mission pages, and a global search over the documents.
- **A production backend.** I restructured it into proper routers, hardened its security, swapped heavy embedding libraries for a lighter ONNX-based one so it could run on a small free server, and added tests.
- **Deployment and integration**, so both halves run live and talk to each other.

The core idea is that not every question needs the same tool. "Which satellites observe rainfall?" is a lookup, so it goes to the Neo4j knowledge graph. "How is SST retrieved?" needs an explanation, so it goes to semantic search over the documents. Questions that need both get both, and Gemini writes the final answer with its sources attached. Greetings and glossary terms never touch the model at all, which keeps it cheap.

## What broke

Running an AI app on free hosting. The graph database pauses when idle, the model has quota limits, and the server goes to sleep. Instead of letting any of that break the chat, I made it degrade gracefully. If the graph is down, questions fall back to document search. If Gemini's quota runs out, it answers from the retrieved passages directly. If the server is waking up, the frontend shows a banner and warms it up instead of throwing errors.

## What I learned

A hackathon result isn't the end of a project. The version we submitted lost; the version I kept building is the one I'm proud of. I also learned that a good RAG system is mostly routing: knowing which questions need retrieval, which need a graph, and which need neither.
