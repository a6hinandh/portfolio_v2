import type { Metadata } from "next";
import { PageHero } from "@/components/forge/PageHero";
import { SectionHead } from "@/components/forge/SectionHead";
import { FeaturedCard } from "@/components/work/FeaturedCard";
import { Armory } from "@/components/work/Armory";
import { Upstream } from "@/components/work/Upstream";
import { Reveal } from "@/components/motion";
import { featuredFirst, getOpenSource, getProjects, toCard } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Every build — AI systems, full-stack products, hackathon builds, and tooling.",
};

export default function WorkPage() {
  const ledger = getProjects().map(toCard);
  const featured = featuredFirst(ledger);
  const hackathons = ledger.filter((e) => e.type === "Hackathon").length;
  const years = Array.from(new Set(ledger.map((e) => e.year))).sort();
  const upstream = getOpenSource();

  return (
    <>
      <PageHero
        code="The armoury"
        title="Work"
        intro={`${ledger.length} builds between ${years[0]} and ${years[years.length - 1]}, ${hackathons} of them made against a hackathon clock.`}
      />

      <section className="section-y">
        <div className="rail">
          <SectionHead code="01 · Best of the batch" title="The" hot="flagships" />
          <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {featured.map((entry, i) => (
              <Reveal key={entry.code} delay={(i % 3) * 0.06}>
                <FeaturedCard entry={entry} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="rail">
          <SectionHead
            code="02 · The rack"
            title="Everything"
            hot="I've built"
            aside="Open any piece to see what it does and what it was built with."
          />
          <Armory entries={ledger} />
        </div>
      </section>

      {upstream.length ? (
        <section className="section-y">
          <div className="rail">
            <SectionHead
              code="03 · Open source"
              title="Merged"
              hot="upstream"
              aside="Fixes I've contributed to other people's projects, each one reviewed and merged by its maintainers."
            />
            <Upstream projects={upstream} />
          </div>
        </section>
      ) : null}
    </>
  );
}
