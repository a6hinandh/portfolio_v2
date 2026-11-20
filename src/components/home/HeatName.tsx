"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { strike } from "@/components/forge/Sparks";

const LAND = 0.25; // first letter lands
const STEP = 0.055; // between letters
const RISE = 0.75; // each letter's travel
const FIRST_PASS = 2.6; // the hammer's first pass, once everything has landed
const BLOW_GAP = 150; // ms between blows along the word
const PASS_EVERY = 7000; // ms between passes

/**
 * The name, set to exactly fill its rail at every width. Letters rise in one
 * after another; afterwards a hammer works along the word every few seconds.
 * Each letter takes a blow: it squashes and springs back, flashes hot, throws a
 * few sparks, and cools to cream. Hovering a letter strikes it yourself.
 */
export function HeatName({ text, label }: { text: string; label: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const [size, setSize] = useState<number | null>(null);
  // The rise needs each letter masked; once landed the mask goes, so a hot
  // letter's glow isn't cut off at its sides.
  const [landed, setLanded] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setLanded(true), (LAND + STEP * text.length + RISE + 0.1) * 1000);
    return () => window.clearTimeout(id);
  }, [text.length]);

  // --- Fit to width ------------------------------------------------------
  useLayoutEffect(() => {
    const box = boxRef.current;
    const probe = measureRef.current;
    if (!box || !probe) return;
    const fit = () => {
      const natural = probe.getBoundingClientRect().width; // at 100px
      if (natural > 0) setSize((box.clientWidth / natural) * 100 * 0.995);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  // The strike: as the last letter lands, sparks come off the base of the word.
  useEffect(() => {
    if (reduce) return;
    const id = window.setTimeout(() => {
      const box = boxRef.current;
      if (!box || window.scrollY > 200) return;
      const r = box.getBoundingClientRect();
      [0.1, 0.3, 0.5, 0.7, 0.9].forEach((f, i) =>
        window.setTimeout(() => strike({ x: r.left + r.width * f, y: r.bottom - r.height * 0.14, count: 14, power: 1.1 }), i * 70),
      );
    }, (LAND + STEP * (text.length - 1) + RISE * 0.7) * 1000);
    return () => window.clearTimeout(id);
  }, [reduce, text.length]);

  // --- The hammer ------------------------------------------------------------
  const glyphRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lastBlow = useRef<number[]>([]);

  const blow = (i: number, sparks = true) => {
    const glyph = glyphRefs.current[i];
    if (!glyph) return;
    const now = performance.now();
    if (now - (lastBlow.current[i] ?? 0) < 650) return;
    lastBlow.current[i] = now;
    // Squash on impact, overshoot, settle. Transform only: stays on the GPU.
    glyph.animate(
      [
        { transform: "scale(1, 1)" },
        { transform: "scale(1.05, 0.9)", offset: 0.12 },
        { transform: "scale(0.985, 1.03)", offset: 0.35 },
        { transform: "scale(1, 1)" },
      ],
      { duration: 520, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" },
    );
    // The struck letter flashes hot and cools slowly. Opacity only.
    const heat = glyph.querySelector<HTMLElement>("[data-heat]");
    heat?.animate([{ opacity: 0 }, { opacity: 1, offset: 0.06 }, { opacity: 0.55, offset: 0.35 }, { opacity: 0 }], {
      duration: 1700,
      easing: "ease-out",
    });
    if (sparks) {
      const r = glyph.getBoundingClientRect();
      strike({ x: r.left + r.width / 2, y: r.bottom - r.height * 0.16, count: 6, power: 0.55 });
    }
  };

  useEffect(() => {
    if (reduce) return;
    const box = boxRef.current;
    if (!box) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
    io.observe(box);
    const timers: number[] = [];
    const pass = () => {
      if (visible && !document.hidden) {
        for (let i = 0; i < text.length; i++) timers.push(window.setTimeout(() => blow(i), i * BLOW_GAP));
      }
      timers.push(window.setTimeout(pass, PASS_EVERY));
    };
    timers.push(window.setTimeout(pass, FIRST_PASS * 1000));
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reduce, text.length]);

  const letters = Array.from(text);
  const style = size ? { fontSize: `${size}px` } : undefined;

  return (
    <div ref={boxRef} className="relative w-full">
      {/* Measuring probe: the same word at 100px, invisible. */}
      <span
        ref={measureRef}
        aria-hidden
        className="font-stamp pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap text-[100px] leading-none tracking-[-0.055em]"
      >
        {text}
      </span>

      <h1
        aria-label={label}
        className={`font-stamp relative whitespace-nowrap pb-[0.06em] leading-[0.86] tracking-[-0.055em] transition-opacity duration-300 ${size ? "opacity-100" : "opacity-0"}`}
        style={style}
      >
        <span aria-hidden className="relative block">
          {letters.map((ch, i) => (
            <span
              key={i}
              ref={(el) => {
                glyphRefs.current[i] = el;
              }}
              className="relative inline-block origin-bottom align-bottom"
              onPointerEnter={(e) => {
                if (!reduce && landed && e.pointerType === "mouse") blow(i);
              }}
            >
              <span className={`relative inline-block pb-[0.08em] align-bottom ${landed || reduce ? "" : "overflow-hidden"}`}>
                <m.span
                  className="relative inline-grid [&>span]:col-start-1 [&>span]:row-start-1"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: RISE, delay: LAND + i * STEP, ease: [0.2, 0.9, 0.25, 1] }}
                >
                  <span className="text-forged">{ch}</span>
                  {reduce ? null : (
                    <span data-heat className="text-molten opacity-0 [filter:drop-shadow(0_0_0.08em_rgba(244,87,13,0.55))]">
                      {ch}
                    </span>
                  )}
                </m.span>
              </span>
            </span>
          ))}
        </span>
      </h1>
    </div>
  );
}
