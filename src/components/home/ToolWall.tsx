import Link from "next/link";
import { Reveal } from "@/components/motion";
import { Arrow } from "@/components/Arrow";
import type { SkillGroup } from "@/lib/content";

// The heat ramp, coolest to hottest. A tool picked up for more builds runs hotter.
const RAMP = ["#4a463f", "#6b2205", "#9a3208", "#d2440a", "#f4570d", "#ff8a4c", "#ffb07a", "#ffd4b0", "#fff6ec"];

/**
 * Tools on the wall, each showing its wear. The meter is the number of builds
 * it went into, counted from the projects and written out too, so colour never
 * carries the claim alone. Each tool opens a page listing those builds.
 */
export function ToolWall({ groups }: { groups: SkillGroup[] }) {
  const shown = groups.filter((g) => g.tools.length);
  const max = Math.max(...shown.flatMap((g) => g.tools.map((t) => t.projects.length)));

  // Each group sits in the column skills.md gives it, so the wall reads as four
  // shelves on a wide screen rather than wherever the browser balances it.
  const columns = [1, 2, 3, 4].map((c) => shown.filter((g) => g.column === c)).filter((c) => c.length);

  return (
    <div className="grid gap-x-12 sm:grid-cols-2 xl:grid-cols-4">
      {columns.map((col, ci) => (
        <div key={ci} className="space-y-12 pb-12">
          {col.map((g, gi) => (
            <Reveal key={g.label} delay={ci * 0.06 + gi * 0.04}>
              <section>
                <header className="mb-3 flex items-baseline justify-between gap-3">
                  <h3 className="index-label text-ember-400">{g.label}</h3>
                  <span className="micro-label text-cream-faint">{g.tools.length} tools</span>
                </header>
                <ul>
                  {[...g.tools]
                    .sort((a, b) => b.projects.length - a.projects.length || a.name.localeCompare(b.name))
                    .map((t) => {
                      const n = t.projects.length;
                      return (
                        <li key={t.slug}>
                          <Link
                            href={`/tools/${t.slug}`}
                            aria-label={`${t.name}: ${n} ${n === 1 ? "build" : "builds"}`}
                            className="group/tool -mx-2 grid min-h-9 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 rounded-sm px-2 transition-colors hover:bg-ink-900 focus-visible:bg-ink-900"
                          >
                            <span className="flex min-w-0 items-center gap-1.5 text-[0.9rem] text-cream-dim transition-colors group-hover/tool:text-cream group-focus-visible/tool:text-cream">
                              <span className="py-1 leading-snug">{t.name}</span>
                              <Arrow className="h-[0.85em] w-[0.85em] -translate-x-1 text-ember-500 opacity-0 transition-[opacity,translate] duration-300 group-hover/tool:translate-x-0 group-hover/tool:opacity-100 group-focus-visible/tool:translate-x-0 group-focus-visible/tool:opacity-100" />
                            </span>
                            <span aria-hidden className="flex items-center gap-2">
                              <span className="flex gap-[2px]">
                                {Array.from({ length: max }, (_, i) => (
                                  <span
                                    key={i}
                                    className="h-2.5 w-[5px] rounded-[1px] transition-transform duration-300 group-hover/tool:scale-y-125"
                                    style={{
                                      background: i < n ? RAMP[Math.min(RAMP.length - 1, i)] : "#1a1916",
                                      transitionDelay: `${i * 18}ms`,
                                    }}
                                  />
                                ))}
                              </span>
                              <span className="w-7 text-right font-mono text-[0.72rem] tabular-nums text-cream-faint">×{n}</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      ))}
    </div>
  );
}
