import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/mdx";
import { MaskReveal, Reveal, Seam } from "@/components/motion";
import { MetaGrid } from "@/components/ui";
import { getAchievements, getProject, getWrittenAchievements } from "@/lib/content";
import { Arrow } from "@/components/Arrow";

// Only achievements with a write-up have a page; everything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getWrittenAchievements().map((a) => ({ slug: a.slug }));
  // The static export refuses an empty list.
  return slugs.length ? slugs : [{ slug: "_" }];
}

const find = (slug: string) => getAchievements().find((a) => a.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = find(slug);
  if (!a) return {};
  const title = `${a.title} · ${a.org}`;
  return {
    title,
    description: a.summary,
    openGraph: {
      title,
      description: a.summary,
      type: "article",
      images: a.media.cover ? [a.media.cover] : undefined,
    },
  };
}

export default async function HallmarkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = find(slug);
  if (!a || !a.body) notFound();

  const project = a.project ? getProject(a.project) : undefined;
  const written = getWrittenAchievements();
  const next = written[(written.findIndex((w) => w.slug === slug) + 1) % written.length];
  const photos = [a.media.cover, ...a.media.gallery].filter((src): src is string => Boolean(src));

  const meta = [
    { label: "Result", value: a.title },
    { label: "When", value: a.period },
    a.place && { label: "Where", value: a.place },
    a.team && { label: "Team", value: a.team },
  ].filter(Boolean) as { label: string; value: React.ReactNode }[];

  // Product captures: phones (screen-*) in a row, wide screenshots (shot-*) one per row.
  // With no event photo to lead with, they take the lead spot instead of following the story.
  const productBlock = (lead: boolean) =>
    a.screens.length || a.shots.length ? (
      <div className={lead ? "rail space-y-4" : "rail mt-16 space-y-4 md:mt-24"}>
        {a.product ? <p className="index-label mb-6 text-cream-faint">{a.product}, as built</p> : null}
        {a.screens.length ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {a.screens.map((src, i) => (
              <MaskReveal key={src} delay={(i % 6) * 0.06} className="overflow-hidden rounded-[1.4rem] border border-ink-700 bg-ink-900">
                {/* eslint-disable-next-line @next/next/no-img-element -- fixed phone captures */}
                <img
                  src={src}
                  alt={`${a.product ?? a.org} screen ${i + 1}`}
                  loading="lazy"
                  width={1170}
                  height={2532}
                  className="block h-auto w-full"
                />
              </MaskReveal>
            ))}
          </div>
        ) : null}
        {a.shots.length ? (
          <div className="grid gap-4">
            {a.shots.map((src, i) => (
              <MaskReveal key={src} delay={(i % 2) * 0.08} className="overflow-hidden rounded-md border border-ink-700 bg-ink-900">
                {/* eslint-disable-next-line @next/next/no-img-element -- screenshots come in any shape */}
                <img src={src} alt={`${a.product ?? a.org} screenshot ${i + 1}`} loading="lazy" className="block h-auto w-full" />
              </MaskReveal>
            ))}
          </div>
        ) : null}
      </div>
    ) : null;

  return (
    <article>
      <header className="blueprint relative isolate overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-2/3"
          style={{
            background: "radial-gradient(50% 80% at 18% 0%, rgba(244,87,13,0.14), transparent 70%)",
          }}
        />
        <div className="rail pb-12 pt-32 md:pb-16 md:pt-40">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href="/about" className="group/back index-label tap -my-2 gap-2 text-cream-faint hover:text-cream">
                <Arrow dir="left" className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/back:-translate-x-1" />
                About
              </Link>
              <span aria-hidden className="h-3 w-px bg-ink-600" />
              <span className="index-label text-ember-500">{a.code}</span>
              <span className="index-label rounded-sm border border-ember-600/50 px-2 py-1 text-ember-300">{a.mark}</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-stamp max-w-5xl text-stamp-xl text-cream">{a.org}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream-dim">{a.summary}</p>
          </Reveal>

          <div className="mt-10 max-w-4xl">
            <MetaGrid items={meta} columns={Math.min(4, meta.length) as 2 | 3 | 4} />
          </div>

          {project || a.link || a.live ? (
            <Reveal delay={0.25}>
              <div className="mt-8 flex flex-wrap gap-3">
                {project?.body ? (
                  <Link
                    href={`/work/${project.slug}`}
                    className="group/arrow index-label tap gap-2 rounded-full bg-ember-500 px-5 font-semibold text-ink-950 hover:bg-ember-400"
                  >
                    The build: {project.title} <Arrow className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/arrow:translate-x-1 group-focus-visible/arrow:translate-x-1" />
                  </Link>
                ) : null}
                {a.live ? (
                  <a
                    href={a.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/arrow index-label tap gap-2 rounded-full bg-ember-500 px-5 font-semibold text-ink-950 hover:bg-ember-400"
                  >
                    {a.product ? `Open ${a.product}` : "Live"} <Arrow dir="out" className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5 group-focus-visible/arrow:translate-x-0.5 group-focus-visible/arrow:-translate-y-0.5" />
                  </a>
                ) : null}
                {a.link ? (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/arrow index-label tap gap-2 rounded-full border border-ink-600 px-5 text-cream hover:border-cream-faint"
                  >
                    Event <Arrow dir="out" className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5 group-focus-visible/arrow:translate-x-0.5 group-focus-visible/arrow:-translate-y-0.5" />
                  </a>
                ) : null}
              </div>
            </Reveal>
          ) : null}
        </div>
      </header>

      {/* Lead photo, or the product screens when there's no photo ------- */}
      {!photos.length ? productBlock(true) : null}
      {photos[0] ? (
        <div className="rail">
          <MaskReveal className="overflow-hidden rounded-md bg-ink-900">
            {/* eslint-disable-next-line @next/next/no-img-element -- event photos come in any shape */}
            <img src={photos[0]} alt={`${a.org}, photo 1`} className="block max-h-[80vh] w-full object-cover" />
          </MaskReveal>
        </div>
      ) : null}

      {/* The story -------------------------------------------------------- */}
      <div className="rail mt-16 md:mt-24">
        <div className="mx-auto max-w-3xl">
          <MDXRemote
            source={a.body}
            components={mdxComponents}
            options={{
              mdxOptions: {
                format: "md",
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug],
              },
            }}
          />
        </div>
      </div>

      {photos.length ? productBlock(false) : null}

      {/* The rest of the photos ------------------------------------------ */}
      {photos.length > 1 ? (
        <div className="rail mt-16 grid items-center gap-4 md:mt-24 md:grid-cols-2">
          {photos.slice(1).map((src, i) => (
            <MaskReveal key={src} delay={(i % 2) * 0.08} className="overflow-hidden rounded-md bg-ink-900">
              {/* eslint-disable-next-line @next/next/no-img-element -- event photos come in any shape */}
              <img src={src} alt={`${a.org}, photo ${i + 2}`} loading="lazy" className="block w-full" />
            </MaskReveal>
          ))}
        </div>
      ) : null}

      {/* Next hallmark ---------------------------------------------------- */}
      {next && next.slug !== a.slug ? (
        <div className="rail mt-24 md:mt-32">
          <Seam />
          <Link
            href={`/hallmarks/${next.slug}`}
            className="group/next mt-12 flex flex-col gap-3 rounded-md bg-ink-900 p-6 transition-colors hover:bg-ink-850 md:p-10"
          >
            <span className="index-label text-ember-500">Next hallmark</span>
            <span className="font-stamp text-stamp-md text-cream transition-colors group-hover/next:text-white-hot">{next.org}</span>
            <span className="max-w-xl text-cream-dim">{next.summary}</span>
          </Link>
        </div>
      ) : null}

      <div className="pb-24 md:pb-32" />
    </article>
  );
}
