import type { ProjectCard } from "@/lib/content";

/**
 * A featured build as a small, text-only plate: what it is, what it was built
 * with, and where to read more. All six carry the same weight.
 */
export function FeaturedCard({ entry }: { entry: ProjectCard }) {
  // A write-up gets its own page; otherwise the card goes straight to the build.
  const href = entry.hasPage ? `/work/${entry.slug}` : (entry.live ?? entry.repo);
  const external = !entry.hasPage;
  const cta = entry.hasPage ? "Read the build" : entry.live ? "Live" : "Source";

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group/card plate relative flex h-full flex-col overflow-hidden rounded-lg p-5 md:p-6"
    >
      {/* Heat rising from the bottom edge on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-0 transition-opacity duration-700 group-hover/card:opacity-100 group-focus-visible/card:opacity-100"
        style={{ background: "linear-gradient(0deg, rgba(244,87,13,0.16), transparent)" }}
      />

      <div className="relative flex flex-wrap items-center gap-2">
        <span className="index-label text-ember-500">{entry.code}</span>
        <span className="index-label text-cream-faint">
          {entry.type} · {entry.year}
        </span>
      </div>

      <h3 className="font-stamp relative mt-5 text-[1.75rem] leading-[0.95] text-cream transition-colors duration-300 group-hover/card:text-white-hot">
        {entry.title}
      </h3>
      <p className="relative mt-3 text-[0.925rem] leading-relaxed text-cream-dim">{entry.summary}</p>

      <div className="relative mt-auto pt-6">
        {entry.hallmark ? (
          <span className="index-label mb-4 inline-block rounded-sm border border-ember-600/50 px-2 py-0.5 text-ember-300">{entry.hallmark}</span>
        ) : null}
        <p className="font-mono text-[0.72rem] leading-relaxed text-cream-faint">{entry.stack.slice(0, 5).join(" · ")}</p>
        <span className="index-label mt-3 flex items-center gap-2 text-cream-dim transition-colors group-hover/card:text-ember-400">
          {cta}
          <span aria-hidden className="transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5">
            ↗
          </span>
        </span>
      </div>
    </a>
  );
}
