"use client";

import Link from "next/link";
import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ForgeBackdrop } from "@/components/forge/ForgeBackdrop";
import { HeatName } from "@/components/home/HeatName";
import { EASE } from "@/components/motion";
import type { Profile } from "@/lib/content";

const FADE = "linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%)";
const AFTER = 1.15; // when the supporting content follows the name in

export type Tally = { value: number; label: string };

export function Hero({
  site,
  tally,
  since,
}: {
  site: Pick<Profile, "name" | "fullName" | "shortRole" | "location">;
  tally: Tally[];
  since: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // On the way out, the name sinks back and the room dims — the forge scene takes over.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const nameScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const glow = useTransform(scrollYProgress, [0, 0.8], [1, 1.6]);

  const meta = [
    { k: "Role", v: site.shortRole },
    { k: "Based in", v: site.location },
    { k: "Studying", v: "B.Tech CSE", sub: "AI & Data Science specialization" },
  ];

  return (
    <section ref={sectionRef} data-stage="Sketch" className="relative isolate flex min-h-svh flex-col overflow-hidden">
      {/* Everything behind the hero dissolves toward its bottom edge, so it
          flows into the next scene instead of stopping at a line. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ maskImage: FADE, WebkitMaskImage: FADE }}>
        <div className="blueprint absolute inset-0" />
        <m.div
          className="absolute inset-x-0 bottom-0 h-[80%] origin-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.6 }}
          style={reduce ? undefined : { scaleY: glow }}
        >
          {/* The fire under the name: a wide glow, and a tighter bed of coals
              that flickers on its own rhythm. Opacity only, so it costs nothing. */}
          <div
            className="flame-breathe absolute inset-0"
            style={{
              background:
                "radial-gradient(62% 70% at 50% 80%, rgba(244,87,13,0.26) 0%, rgba(154,50,8,0.11) 42%, transparent 74%)",
            }}
          />
          <div
            className="flame-flicker absolute inset-0"
            style={{
              background:
                "radial-gradient(30% 26% at 50% 82%, rgba(255,176,122,0.22) 0%, rgba(244,87,13,0.12) 45%, transparent 75%)",
            }}
          />
        </m.div>
        <ForgeBackdrop density={1.15} intensity={1} source={{ x: 0.5, y: 0.86 }} />
      </div>

      <div className="rail flex flex-1 flex-col pb-6 pt-20 md:pb-8 md:pt-24">
        {/* Who and where. Small captions over plain values, no rules between. */}
        <m.dl
          className="grid grid-cols-2 gap-x-8 gap-y-5 pt-8 sm:flex sm:flex-wrap sm:items-start sm:gap-x-14"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        >
          {meta.map((item) => (
            <div key={item.k} className={item.sub ? "col-span-2 sm:col-span-1" : ""}>
              <dt className="micro-label text-cream-faint">{item.k}</dt>
              <dd className="mt-1.5 font-display text-[0.98rem] font-medium leading-snug tracking-tight text-cream">
                {item.v}
                {item.sub ? <span className="block text-[0.85rem] font-normal text-cream-dim">{item.sub}</span> : null}
              </dd>
            </div>
          ))}
          <div className="hidden sm:ml-auto sm:block sm:text-right">
            <dt className="micro-label text-cream-faint">Status</dt>
            <dd className="mt-1.5 flex items-center gap-2 font-display text-[0.98rem] font-medium tracking-tight text-ember-300 sm:justify-end">
              <span aria-hidden className="ember-breathe h-1.5 w-1.5 rounded-full bg-ember-500" />
              At the anvil
            </dd>
          </div>
        </m.dl>

        {/* The name ------------------------------------------------------ */}
        <div className="flex flex-1 items-center py-12 md:py-8">
          <m.div className="w-full origin-bottom" style={reduce ? undefined : { y: nameY, scale: nameScale }}>
            <HeatName text={site.name} label={site.fullName} />
          </m.div>
        </div>

        {/* Who, what, and how much ----------------------------------------- */}
        <m.div
          className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end"
          style={reduce ? undefined : { opacity: fade }}
        >
          <div>
            <m.p
              className="max-w-[30ch] font-display text-[1.2rem] font-medium leading-snug tracking-tight text-cream md:text-[1.45rem]"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: AFTER, ease: EASE }}
            >
              I take ideas off the drawing board and{" "}
              <span className="text-ember-400">forge them into things that ship.</span>
            </m.p>

            <m.div
              className="mt-7 flex flex-wrap items-center gap-2"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: AFTER + 0.1, ease: EASE }}
            >
              {/* Primary: heat rises through it from the bottom. */}
              <Link
                href="/#work"
                className="group/cta tap relative isolate gap-3 overflow-hidden rounded-full bg-ember-500 px-6 text-ink-950"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 translate-y-full bg-gradient-to-t from-ember-300 via-ember-200 to-white-hot transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-y-0 group-focus-visible/cta:translate-y-0"
                />
                <span className="index-label font-semibold">See the work</span>
                <span aria-hidden className="relative h-4 w-3 overflow-hidden text-[0.9rem] leading-4">
                  <span className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-y-full">
                    ↓
                  </span>
                  <span className="absolute inset-0 -translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-y-0">
                    ↓
                  </span>
                </span>
              </Link>

              {/* Secondary: a sketched outline that gets drawn in on hover. */}
              <Link href="/resume" className="sketch-btn tap relative px-6 text-cream">
                <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
                  <rect className="sketch-btn-draft" x="0.5" y="0.5" rx="22" />
                  <rect className="sketch-btn-ink" x="0.5" y="0.5" rx="22" pathLength={1} />
                </svg>
                <span className="index-label">Resume</span>
              </Link>
            </m.div>
          </div>

          {/* The tally, said as a sentence rather than shown as a dashboard. */}
          <m.p
            className="max-w-[32ch] font-display text-[1.05rem] leading-[1.5] tracking-tight text-cream-dim md:text-[1.15rem] lg:ml-auto lg:text-right"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: AFTER + 0.2, ease: EASE }}
          >
            {tally.map((t, i) => (
              <span key={t.label}>
                <Num>{t.value}</Num> {t.label}
                {i < tally.length - 2 ? ", " : i === tally.length - 2 ? " and " : ""}
              </span>
            ))}
            {", "}since <Num>{since}</Num>.
          </m.p>
        </m.div>

        {/* Scroll cue */}
        <m.div
          aria-hidden
          className="micro-label mt-8 hidden items-center justify-center gap-3 text-cream-faint md:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: AFTER + 0.6 }}
        >
          <span className="relative h-8 w-px overflow-hidden bg-ink-700">
            <m.span
              className="absolute inset-x-0 top-0 h-1/2 bg-ember-500"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          Scroll — watch one get built
        </m.div>
      </div>
    </section>
  );
}

function Num({ children }: { children: number }) {
  return (
    <span className="font-stamp align-[-0.06em] text-[1.65em] leading-none text-cream">{children}</span>
  );
}
