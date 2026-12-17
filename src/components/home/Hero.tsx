"use client";

import Link from "next/link";
import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ForgeBackdrop } from "@/components/forge/ForgeBackdrop";
import { HeatName } from "@/components/home/HeatName";
import { EASE } from "@/components/motion";
import type { Profile } from "@/lib/content";
import { Arrow } from "@/components/Arrow";

const FADE = "linear-gradient(to bottom, #000 0%, #000 70%, transparent 100%)";
const AFTER = 1.15; // when the supporting content follows the name in

export function Hero({ site }: { site: Pick<Profile, "name" | "fullName" | "shortRole" | "location"> }) {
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
        <ForgeBackdrop density={1.3} intensity={1} source={{ x: 0.5, y: 0.9 }} spread={0.9} scatter={0.45} lift={1.6} />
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
                {item.sub ? <span className="font-normal text-cream-faint">{"  ·  "}{item.sub}</span> : null}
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

        {/* What I do, and where to go next ------------------------------- */}
        <m.div
          className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12"
          style={reduce ? undefined : { opacity: fade }}
        >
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
            className="flex flex-wrap items-center gap-3 lg:justify-self-end"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: AFTER + 0.1, ease: EASE }}
          >
            {/* Primary: a cut plate of hot metal. On hover it heats from the
                bottom up toward white, and the arrow drops through. */}
            <Link
              href="/#work"
              className="plate-btn group/cta tap relative isolate min-h-[3.25rem] gap-3 bg-ember-500 pl-6 pr-5 text-ink-950"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 translate-y-full bg-gradient-to-t from-ember-300 via-ember-200 to-white-hot transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-y-0 group-focus-visible/cta:translate-y-0"
              />
              <span className="font-display text-[1.02rem] font-semibold tracking-[-0.01em]">See the work</span>
              {/* At rest the arrow floats, pointing down the page; on hover it
                  drops out of the plate and a fresh one falls in from above. */}
              <span aria-hidden className="relative h-5 w-5 overflow-hidden">
                <span className="arrow-float absolute inset-0 grid place-items-center group-hover/cta:[animation-play-state:paused]">
                  <span className="grid place-items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-y-full group-focus-visible/cta:translate-y-full">
                    <Arrow dir="down" className="h-[1.1rem] w-[1.1rem]" />
                  </span>
                </span>
                <span className="absolute inset-0 grid -translate-y-full place-items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-y-0 group-focus-visible/cta:translate-y-0">
                  <Arrow dir="down" className="h-[1.1rem] w-[1.1rem]" />
                </span>
              </span>
            </Link>

            {/* Secondary: the same cut plate, still cold. Hover brings up its
                edge and a sheen slides across, like light catching steel. */}
            <Link href="/resume" className="plate-btn plate-btn-cold group/res tap relative isolate min-h-[3.25rem] overflow-hidden px-7 text-cream">
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 -left-1/2 -z-[1] w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-cream/15 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/res:translate-x-[300%] group-focus-visible/res:translate-x-[300%]"
              />
              <span className="font-display text-[1.02rem] font-medium tracking-[-0.01em]">Resume</span>
            </Link>
          </m.div>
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
