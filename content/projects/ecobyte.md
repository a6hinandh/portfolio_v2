---
title: EcoByte
code: LDG-04
date: '2025-03'
type: Hackathon
summary: A Flutter app for the e-waste problem. Point the camera at an old device to find out what it is and what to do with it, then find a recycler nearby, sell it on, or learn why it matters.
stack:
- Flutter
- Dart
- Supabase
- Google Gemini
- Google Cloud Vision
repo: https://github.com/VioniX37/EcoByte
role: Co-built the original app, then reworked it on my own through versions 2.0 to 2.4
duration: Hackathon, then reworked in 2026
status: Prototype
hallmark: Google Solution Challenge 2025
featured: false
---

## Where it started

EcoByte was our first Flutter app, and really the first actual product we built as a team. We made it for the Google Solution Challenge 2025, around a problem we kept seeing: old phones, chargers and laptops sitting in drawers because nobody knows what to do with them. Most of it ends up with the regular rubbish or with informal scrap dealers.

## What it does

- **Identify a device from a photo.** EcoBot, the in-app assistant, takes a photo, voice or a typed question. Google Cloud Vision labels the object, and the app matches those labels against known device types. Gemini then explains what the device contains, whether it can be repaired or reused, and how to dispose of it safely.
- **Find a recycler.** A map of recycling centres, searchable by city, name or category, with contact details and directions.
- **Give it a second life.** A marketplace for listing and buying reusable electronics, so a working device doesn't become waste at all.
- **Community and learning.** A feed for sharing posts and photos, a daily quiz, a game for sorting e-waste correctly with rewards and a leaderboard, and short reads on why e-waste matters, mapped to the UN Sustainable Development Goals it touches.

Everything runs on Supabase: accounts, email verification and password reset, the database with row-level security, and storage for uploads.

## Coming back to it

Over the past few months I reworked it heavily through versions 2.0 to 2.4. I rebuilt the auth flows, added migrations and storage policies, redid the recycler map and cleaned up the structure so it can actually be set up and run by someone else.

## Honest status

There's nothing technically exotic here, and the full concept, from photo to pickup to resale, is hard to make real without recyclers and buyers on the other side. What EcoByte really was for us was the first time we took an idea all the way to a working app. Most of what came after started here.
