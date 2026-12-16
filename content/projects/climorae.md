---
title: Climorae
code: LDG-02
date: '2025-08'
type: Hackathon
summary: A climate dashboard that turns live weather data into something people can act on. It covers real-time conditions, 24-hour forecasts with risk and crop advice, weather maps and an assistant that adapts to farmers or city dwellers.
stack:
- React
- Python
- FastAPI
- Google Gemini
- Supabase
- Leaflet
repo: https://github.com/a6hinandh/Climorae
live: https://climorae-vx.onrender.com
role: Map, real-time and prediction views and the backend in the original, then rebuilt the whole thing on my own for version 2
team: 5 people
duration: Hackathon, then rebuilt
status: Live
featured: false
---

## Where it started

Climorae was another hackathon build. The idea was a climate platform for everyday people rather than meteorologists. You'd look up where you are, see what the weather is actually doing, how risky the next day looks, and what that means for your crops or your city.

Technically there isn't a lot of depth to it, and I'll say that up front. It pulls live data from a weather API, asks Gemini to classify the risk and write an advisory, and puts it all on screen. What I care about here is the interface.

## The rebuild

The first version was rough enough that, honestly, it barely felt like a website. In 2026 I rebuilt it from the ground up for version 2:

- **A new design throughout.** Warm, editorial type, calm cards, and a landing page with a particle canvas that cycles through spring, summer, autumn and winter.
- **Custom charts.** The forecast charts are hand-drawn SVG with no chart library.
- **A proper dashboard.** Real-time conditions with air quality, AI risk classification with crop guidance, and a map with live weather overlays. There's also an assistant with general, farmer and urban modes, a community forum, games and achievements.
- **A backend that behaves.** The weather API key never reaches the browser: map tiles go through the server, and only an allowed set of layers is accepted. There's rate limiting on every endpoint. If the AI call fails, a rule-based fallback answers instead, so a prediction always comes back.

I know not everyone will rate the UI as highly as I do. But this is the project where I learned to care about how something feels, not just whether it works.

The dashboard screenshots were taken locally, against the live backend, with real data for Kochi.
