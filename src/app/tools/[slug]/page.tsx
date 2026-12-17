import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/forge/PageHero";
import { FeaturedCard } from "@/components/work/FeaturedCard";
import { Reveal } from "@/components/motion";
import { Arrow } from "@/components/Arrow";
import { getProjects, getSkills, getTool, getTools, toCard } from "@/lib/content";

// One page per tool on the wall, listing the builds it went into.
export const dynamicParams = false;

export function generateStaticParams() {
  return getTools().map((t) => ({ slug: t.slug }));
}

const builds = (n: number) => `${n} ${n === 1 ? "build" : "builds"}`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTool(slug);
  if (!t) return {};
  const description = `${t.name} in ${builds(t.projects.length)}: the projects it was used in.`;
  return { title: t.name, description, openGraph: { title: t.name, description } };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  const cards = getProjects()
    .filter((p) => tool.projects.includes(p.slug))
    .map(toCard);
  const n = cards.length;
  const years = Array.from(new Set(cards.map((c) => c.year))).sort();
  const span = years.length > 1 ? `between ${years[0]} and ${years[years.length - 1]}` : `in ${years[0]}`;
  // The rest of its shelf, hottest first, so a visitor can keep browsing.
  const shelf = getSkills()
    .find((g) => g.label === tool.group)!
    .tools.filter((t) => t.slug !== slug)
    .sort((a, b) => b.projects.length - a.projects.length || a.name.localeCompare(b.name));

  return (
    <>
      <PageHero
        code={`The tool wall · ${tool.group}`}
        title={tool.name}
        compact={tool.name.length > 6}
        intro={`Used in ${builds(n)} ${span}.`}
      >
        <Link href="/#tools" className="group/back index-label tap mt-6 gap-2 text-cream-faint hover:text-cream">
          <Arrow dir="left" className="transition-transform duration-300 group-hover/back:-translate-x-1" />
          The tool wall
        </Link>
      </PageHero>

      <section className="pb-20 md:pb-28">
        <div className="rail">
          <div className="grid gap-4 md:grid-cols-2 md:gap-5">
            {cards.map((entry, i) => (
              <Reveal key={entry.slug} delay={(i % 2) * 0.08}>
                <FeaturedCard entry={entry} />
              </Reveal>
            ))}
          </div>

          {shelf.length ? (
            <Reveal className="mt-16 border-t border-cream/10 pt-8">
              <h2 className="index-label mb-4 text-cream-faint">More from {tool.group}</h2>
              <ul className="flex flex-wrap gap-2">
                {shelf.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={`/tools/${t.slug}`}
                      className="tap min-h-10 gap-2 rounded-full border border-ink-700 px-4 text-[0.9rem] text-cream-dim transition-colors hover:border-ember-600/70 hover:text-cream"
                    >
                      {t.name}
                      <span className="font-mono text-[0.72rem] text-cream-faint">×{t.projects.length}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>
      </section>
    </>
  );
}
