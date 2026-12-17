---
title: RakshakX
code: LDG-11
date: '2026-05'
type: Hackathon
summary: Privacy-preserving threat detection engine correlating local DNS interception, accessibility-driven session monitoring, and live call audio against on-device quantized transformer models.
stack:
- Kotlin
- Jetpack Compose
- ONNX Runtime
- TensorFlow Lite
- Vosk
- SQLCipher
repo: https://github.com/a6hinandh/RakshakX
role: One of the main developers. Web layer, cross-channel correlation, call overlay and UI
team: 4 people
duration: 48 hours, then reworked
status: Prototype
event: nmit-hacks-2026
metrics:
- value: Top 10
  label: NMIT Hacks 2026
- value: 7,100+
  label: Registrations
- value: 4,400+
  label: Ideas submitted
hallmark: Top 10 · NMIT Hacks 2026
featured: true
---

## The problem

Most phone scams don't arrive in one piece. Someone calls pretending to be your bank, hangs up, and a few minutes later an SMS lands with a "verification link". Each step looks harmless on its own, so a filter that only watches SMS, or only watches calls, never sees the attack. We wanted one app that watches every channel a scammer uses (calls, SMS, email, messaging apps and the web) and connects the dots, without sending any of the user's data off the phone.

## What I built

RakshakX is a native Android app, built in 48 hours at NMIT Hacks 2026 by a team of four. Every model runs on the device: DistilBERT and IndicBERT, quantized to INT8, classify messages in English and 11 Indian languages, and Vosk transcribes call audio locally. A rule engine sits beside the models (60% model, 40% rules), so a message written to fool the model still gets caught.

My part covered most of the app's spine:

- **The web layer.** A local VPN that intercepts DNS lookups and scores each domain for typosquatting, suspicious TLDs and known-bad lists, then allows, warns or blocks. It never decrypts traffic: no custom certificate, no man-in-the-middle. On top of that, a heuristic engine, a small AI scorer, and a QR and URL scanner.
- **Cross-channel correlation.** The piece that makes RakshakX more than five separate filters. It links events by phone number and domain inside a time window, so a call followed by an SMS from the same number, followed by a visit to a phishing site, becomes one escalating threat instead of three quiet ones.
- **Call protection.** The live overlay that floats over an active call with a risk meter and quick actions, and the audio capture behind it.
- **The UI**, and the project structure everything else plugged into.

After the hackathon we kept going: a 2.0 rework that unified permission handling, tightened startup, and added device health scoring, an app permission audit, Wi-Fi checks and a local network scanner.

## What broke

Android itself. Half our original feature list assumed permissions that newer Android versions simply don't grant any more, so a lot of the 48 hours went into finding workarounds rather than building features.

The hardest one was listening to calls. The idea was simple: while you're on a call, RakshakX listens and quietly warns you if it sounds like a scam. But modern Android doesn't let an app read call audio. Our workaround was to ask the user when a call comes in whether RakshakX should listen; if they agree, the call goes to speaker and the app listens through the microphone. It worked in a demo, but it was fragile (room noise, volume, the other person's line quality) and it was the clearest limitation in what we showed the judges.

## What I learned

I'd built apps before, but never one that fights the operating system for every capability. Platform limits are part of the design, not an afterthought: check what the OS will actually allow before you promise a feature. And the scale surprised me: 7,100+ registrations and 4,400+ ideas from across the country. Finishing in the top two of the cybersecurity track, and so in the top 10 overall, at my first national hackathon and the longest one I've done meant a lot.

Getting this to real users would need real infrastructure behind it: shared threat intelligence, number reputation, and a way to hear calls that the platform actually supports.
