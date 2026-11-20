"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { m, useReducedMotion } from "framer-motion";
import { strike } from "@/components/forge/Sparks";

const LAND = 0.25; // first letter lands
const STEP = 0.055; // between letters
const RISE = 0.75; // each letter's travel
const WAVE_START = 2.2; // the first wave, once everything has landed

/**
 * The name, set to exactly fill its rail at every width. Letters rise in one
 * after another; afterwards a wave keeps running through them, A to H: each
 * letter lifts, its fill drains to a glowing edge, and it settles again.
 */
export function HeatName({ text, label }: { text: string; label: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const [size, setSize] = useState<number | null>(null);
  // The rise needs each letter masked; once landed the mask goes, so the
  // wave's glowing edge isn't cut off at the letter's sides.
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
              className={`relative inline-block align-bottom ${reduce ? "" : "wave-glyph"}`}
              style={{ "--i": i, "--wave-start": `${WAVE_START}s` } as CSSProperties}
            >
              <span className={`relative inline-block pb-[0.08em] align-bottom ${landed || reduce ? "" : "overflow-hidden"}`}>
                <m.span
                  className="relative inline-grid [&>span]:col-start-1 [&>span]:row-start-1"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: RISE, delay: LAND + i * STEP, ease: [0.2, 0.9, 0.25, 1] }}
                >
                  <span className="text-forged">{ch}</span>
                  {reduce ? null : <span className="glyph-edge">{ch}</span>}
                </m.span>
              </span>
            </span>
          ))}
        </span>
      </h1>
    </div>
  );
}
