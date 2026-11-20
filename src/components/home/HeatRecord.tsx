"use client";

import { m } from "framer-motion";
import type { TimelineEntry } from "@/lib/content";

const KIND: Record<TimelineEntry["kind"], string> = {
  education: "Education",
  role: "Role",
  milestone: "Milestone",
};

/**
 * The path, oldest at the top, read the way it happened. No rail through the
 * middle: each entry stands on its own, and its mark flares white-hot as it
 * comes into view, then cools, but keeps its colour. Nothing goes back to cold.
 */
export function HeatRecord({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative overflow-x-clip md:overflow-x-visible">
      {entries.map((e, i) => {
        const right = i % 2 === 1;
        return (
          <li key={e.code} className="relative grid pb-14 pl-10 last:pb-0 md:grid-cols-2 md:gap-16 md:pl-0 md:pb-20">
            {/* The mark: flares, then settles to a cooled ember ring. */}
            <m.span
              aria-hidden
              className="absolute left-[8px] top-2 h-4 w-4 -translate-x-1/2 rounded-full border-2 md:left-1/2"
              initial={{ backgroundColor: "#0e0d0c", borderColor: "#34312c", scale: 1 }}
              whileInView={{
                backgroundColor: ["#0e0d0c", "#fff6ec", "#f4570d", "#3a1203"],
                borderColor: ["#34312c", "#fff6ec", "#f4570d", "#9a3208"],
                scale: [1, 1.6, 1.1, 1],
              }}
              viewport={{ once: true, margin: "0px 0px -35% 0px" }}
              transition={{ duration: 1.4, times: [0, 0.12, 0.45, 1] }}
            />

            <m.div
              className={right ? "md:col-start-2" : "md:text-right"}
              initial={{ opacity: 0, x: right ? 24 : -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -30% 0px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className={`index-label flex flex-wrap items-center gap-x-3 gap-y-1 text-cream-faint ${right ? "" : "md:justify-end"}`}>
                <span className="text-ember-500">{e.period}</span>
                <span aria-hidden className="h-px w-4 bg-ink-600" />
                <span>{KIND[e.kind]}</span>
              </p>
              <h3 className="font-stamp mt-3 text-stamp-md text-cream">{e.title}</h3>
              <p className="mt-1 text-[0.95rem] text-cream-dim">{e.org}</p>
              <p className={`mt-4 max-w-[46ch] text-[0.95rem] leading-relaxed text-cream-dim ${right ? "" : "md:ml-auto"}`}>
                {e.summary}
              </p>
              {e.stack ? (
                <p className="mt-4 font-mono text-[0.72rem] text-cream-faint">{e.stack.join(" · ")}</p>
              ) : null}
            </m.div>
          </li>
        );
      })}
    </ol>
  );
}
