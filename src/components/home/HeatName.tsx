"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { strike } from "@/components/forge/Sparks";

/* Timings, in seconds. The name is scribed, poured, then cools. */
const DRAW_START = 0.25; // first letter's outline starts
const DRAW = 1.4; // each letter's outline
const STAGGER = 0.07; // between letters
const POUR = 0.8; // molten fill sweeps left to right
const COOL = 1.4; // molten fades to finished cream

const FONT = 100; // layout size in SVG units; the SVG scales to fit its width
const DASH = FONT * 7; // longer than any glyph's outline

type Glyph = { ch: string; x: number };
type Box = { x: number; y: number; w: number; h: number };

/**
 * The name, sized to exactly fill its rail at every width (an SVG scaled to
 * 100%). It arrives the way everything on this site does: drawn first as an
 * ember outline, letter by letter; then molten metal pours through it from
 * the left, throwing sparks; then it cools to finished cream. Hovering it
 * re-scribes the outline over the finished name.
 */
export function HeatName({ text, label }: { text: string; label: string }) {
  const reduce = useReducedMotion();
  const probeRef = useRef<SVGTextElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [layout, setLayout] = useState<{ box: Box; glyphs: Glyph[] } | null>(null);
  const done = useRef(false);
  const redrawing = useRef(false);

  // --- Measure: lay the word out once, read each letter's position ---------
  useLayoutEffect(() => {
    const probe = probeRef.current;
    if (!probe) return;
    let cancelled = false;
    const measure = () => {
      if (cancelled) return;
      let bb: DOMRect;
      try {
        bb = probe.getBBox();
      } catch {
        return;
      }
      if (!bb.width) return;
      const glyphs = Array.from(text).map((ch, i) => ({ ch, x: probe.getStartPositionOfChar(i).x }));
      const pad = FONT * 0.04;
      setLayout({ box: { x: bb.x, y: bb.y - pad * 0.5, w: bb.width, h: bb.height + pad }, glyphs });
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [text]);

  // --- The arrival ------------------------------------------------------------
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !layout) return;
    if (reduce) {
      done.current = true;
      return;
    }
    const strokes = [...svg.querySelectorAll<SVGTextElement>("[data-stroke]")];
    const molten = svg.querySelector<SVGGElement>("[data-molten]");
    const forged = svg.querySelector<SVGGElement>("[data-forged]");
    if (!molten || !forged) return;

    const anims: Animation[] = [];
    const timers: number[] = [];
    const n = strokes.length;

    // 1. Scribe: each letter's outline draws in, one after another.
    strokes.forEach((s, i) =>
      anims.push(
        s.animate([{ strokeDashoffset: DASH }, { strokeDashoffset: 0 }], {
          duration: DRAW * 1000,
          delay: (DRAW_START + i * STAGGER) * 1000,
          easing: "cubic-bezier(0.45, 0, 0.2, 1)",
          fill: "both",
        }),
      ),
    );

    // 2. Pour: molten metal sweeps through the outline from the left.
    const pourAt = DRAW_START + (n - 1) * STAGGER + DRAW * 0.7;
    anims.push(
      molten.animate([{ clipPath: "inset(-20% 102% -20% -2%)" }, { clipPath: "inset(-20% -2% -20% -2%)" }], {
        duration: POUR * 1000,
        delay: pourAt * 1000,
        easing: "cubic-bezier(0.6, 0, 0.3, 1)",
        fill: "both",
      }),
    );

    // 3. Cool: finished cream comes up over the molten fill, and the outline goes.
    const coolAt = pourAt + POUR * 0.6;
    anims.push(
      forged.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: COOL * 1000,
        delay: coolAt * 1000,
        easing: "ease-out",
        fill: "both",
      }),
    );
    strokes.forEach((s) =>
      anims.push(
        s.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 900,
          delay: (coolAt + COOL * 0.5) * 1000,
          easing: "ease-out",
          fill: "forwards",
        }),
      ),
    );

    // Sparks follow the pour's leading edge along the base of the word.
    timers.push(
      window.setTimeout(() => {
        if (window.scrollY > 200) return;
        const r = svg.getBoundingClientRect();
        [0.08, 0.28, 0.5, 0.72, 0.92].forEach((f, i) =>
          timers.push(
            window.setTimeout(
              () => strike({ x: r.left + r.width * f, y: r.bottom - r.height * 0.1, count: 12, power: 1 }),
              i * POUR * 170,
            ),
          ),
        );
      }, pourAt * 1000),
    );
    timers.push(window.setTimeout(() => (done.current = true), (coolAt + COOL) * 1000));

    return () => {
      anims.forEach((a) => a.cancel());
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [layout, reduce]);

  // --- Hover: re-scribe the outline over the finished name ------------------
  const rescribe = () => {
    const svg = svgRef.current;
    if (!svg || reduce || !done.current || redrawing.current) return;
    redrawing.current = true;
    const strokes = [...svg.querySelectorAll<SVGTextElement>("[data-stroke]")];
    strokes.forEach((s, i) =>
      s.animate(
        [
          { strokeDashoffset: DASH, opacity: 1 },
          { strokeDashoffset: 0, opacity: 1, offset: 0.7 },
          { strokeDashoffset: 0, opacity: 0 },
        ],
        { duration: 1600, delay: i * 45, easing: "cubic-bezier(0.45, 0, 0.2, 1)" },
      ),
    );
    window.setTimeout(() => (redrawing.current = false), 1600 + strokes.length * 45);
  };

  const box = layout?.box;
  const glyphs = layout?.glyphs ?? [];

  return (
    <h1
      aria-label={label}
      className="relative w-full"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") rescribe();
      }}
    >
      <svg
        ref={svgRef}
        aria-hidden
        className="block h-auto w-full overflow-visible"
        viewBox={box ? `${box.x} ${box.y} ${box.w} ${box.h}` : `0 -${FONT} ${FONT * 5} ${FONT}`}
        style={box ? undefined : { visibility: "hidden" }}
      >
        <defs>
          <linearGradient id="name-forged" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffaf3" />
            <stop offset="45%" stopColor="#f3efe8" />
            <stop offset="100%" stopColor="#cfc8bc" />
          </linearGradient>
          <linearGradient id="name-molten" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff6ec" />
            <stop offset="25%" stopColor="#ffd4b0" />
            <stop offset="55%" stopColor="#ff8a4c" />
            <stop offset="100%" stopColor="#9a3208" />
          </linearGradient>
        </defs>

        {/* Probe: the whole word laid out once, for measuring. Never painted. */}
        <text ref={probeRef} className="name-type" x="0" y="0" fill="none" visibility="hidden">
          {text}
        </text>

        {/* Molten pour, then the cooled metal over it. */}
        <g data-molten style={reduce ? { display: "none" } : { clipPath: "inset(-20% 102% -20% -2%)" }}>
          {glyphs.map((g, i) => (
            <text key={i} className="name-type" x={g.x} y="0" fill="url(#name-molten)">
              {g.ch}
            </text>
          ))}
        </g>
        <g data-forged style={reduce ? undefined : { opacity: 0 }}>
          {glyphs.map((g, i) => (
            <text key={i} className="name-type" x={g.x} y="0" fill="url(#name-forged)">
              {g.ch}
            </text>
          ))}
        </g>

        {/* The scribed outline, on top so it reads over the pour. */}
        {glyphs.map((g, i) => (
          <text
            key={i}
            data-stroke
            className="name-type"
            x={g.x}
            y="0"
            fill="none"
            stroke="#ff8a4c"
            strokeWidth={1.5}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            strokeDasharray={DASH}
            style={{ strokeDashoffset: DASH, opacity: reduce ? 0 : 1 }}
          >
            {g.ch}
          </text>
        ))}
      </svg>
    </h1>
  );
}
