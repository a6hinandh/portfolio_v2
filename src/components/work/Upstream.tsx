import { Reveal } from "@/components/motion";
import type { OpenSourceProject } from "@/lib/content";
import { Arrow } from "@/components/Arrow";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2026-10" → "Oct 2026"; a bare year stays as it is. */
const month = (d: string) => {
  const [y, m] = d.split("-");
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
};

/**
 * Contributions to other people's projects: one block per project, then each
 * merged change as a row that opens its pull request.
 */
export function Upstream({ projects }: { projects: OpenSourceProject[] }) {
  return (
    <div className="grid gap-14">
      {projects.map((p) => (
        <div key={p.href}>
          <Reveal className="grid gap-x-6 gap-y-3 border-b border-cream/10 pb-6 md:grid-cols-[6rem_minmax(0,1fr)_14rem] md:items-end">
            <span className="index-label text-ember-500">{p.changes.length} merged</span>
            <div>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex items-baseline gap-3 font-display text-[1.6rem] font-semibold tracking-tight text-cream"
              >
                <span className="u-draw">{p.name}</span>
                <Arrow dir="out" className="self-center text-[1.1rem] text-ember-500 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
              <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-relaxed text-cream-dim">{p.about}</p>
            </div>
            <span className="index-label text-cream-faint md:text-right">github.com/{p.org}</span>
          </Reveal>
          <ul>
            {p.changes.map((c, i) => (
              <Reveal key={c.href} as="li" delay={i * 0.05}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group/row grid gap-x-6 gap-y-2 border-b border-cream/5 py-6 md:grid-cols-[6rem_minmax(0,1fr)_14rem]"
                >
                  <span className="index-label text-cream-faint transition-colors group-hover/row:text-ember-500">PR {c.ref}</span>
                  <div>
                    <p className="font-display text-[1.1rem] font-semibold tracking-tight text-cream">{c.title}</p>
                    {c.line ? <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-relaxed text-cream-dim">{c.line}</p> : null}
                  </div>
                  <span className="index-label text-cream-faint transition-colors group-hover/row:text-cream md:text-right">
                    Merged · {month(c.date)} <Arrow dir="out" className="ml-1 text-ember-500 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
