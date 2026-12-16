---
title: VisionGuard
code: LDG-10
date: '2026'
type: Tooling
summary: Runtime resilience layer for computer vision systems that dynamically gates unreliable inferences by evaluating temporal consistency, adversarial signals, and epistemic uncertainty.
stack:
- Python
- OpenCV
- FastAPI
- Streamlit
- Prometheus
- OpenTelemetry
- Docker
team: Solo
status: In progress
featured: true
---

## Where it started

A while back I was working on another project, a low-cost licence plate reader for moving cars: CCTV feeds on Raspberry Pi-class hardware, YOLO to find the plate, tracking, then OCR to read it. It worked, but it kept producing wrong plate numbers, and the worst part was that it never said so. A rain-smeared or glare-washed plate still came back with high confidence and a perfectly valid-looking number.

I didn't know much about computer vision then, so I started digging, and found that this has a name: **silent failure**. The environment degrades, the model keeps running, no rule is broken, so the confidence stays high and everything downstream trusts an answer that is wrong. It's not specific to plates either. Traffic counters, crowd monitors and factory inspection cameras all fail the same way.

## The idea

The usual answers are to ignore it, to fix the hardware or the environment where you can, or to report failures after the fact. VisionGuard takes a different angle. It doesn't try to make the model more accurate. It sits beside any vision model and keeps asking one question:

> Should the system trust what it's seeing right now?

Instead of treating the model's confidence as the truth, it treats it as one weak signal among several:

- **The input itself:** blur, glare, low light, a tampered or frozen camera.
- **How the model is behaving:** sudden shifts in what it detects and how sure it is.
- **Consistency over time:** whether detections move and persist the way real objects physically can.
- **Uncertainty and attacks:** whether the model is guessing, and whether the feed looks replayed or adversarial.

Those signals combine into a trust score and a state (trusted, uncertain, degraded or unreliable). The system responds in steps, from adapting quietly, to falling back, to asking a human, to cutting automation off entirely like a circuit breaker. Every change comes with a plain-language explanation of why.

## Where it is now

It's a working prototype, not a finished product. There's a Python library with the core engines, small plugins for specific failure modes (headlight glare, plate sharpness, conveyor motion), and domain profiles for licence plates, traffic, crowds and industrial inspection. Around that sit a FastAPI service, a Streamlit dashboard, Prometheus metrics and tracing, all running in Docker.

What's still ahead is the part that matters most: proving it on real degraded footage, and tuning the trust score so it catches silent failures without crying wolf.
