import { lazy, Suspense, useEffect, useState } from "react";
import { skillCategories, type GalaxyNode } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const SkillsGalaxy = lazy(() =>
  import("./SkillsGalaxy").then((m) => ({ default: m.SkillsGalaxy })),
);

const galaxyFilters: Array<GalaxyNode["group"] | "All"> = [
  "All",
  "AI & ML",
  "Development",
  "Simulation",
  "Leadership",
];

export function Skills() {
  const [mounted, setMounted] = useState(false);
  const [activeGroup, setActiveGroup] = useState<GalaxyNode["group"] | "All">("All");

  useEffect(() => setMounted(true), []);

  return (
    <section id="skills" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-36">
      <SectionHeader
        eyebrow="Skills Galaxy"
        title={
          <>
            Tools &amp; skills <span className="italic">from projects &amp; events</span>
          </>
        }
        subtitle="Explore the interactive 3D galaxy or browse every technical, simulation, and leadership skill below."
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {galaxyFilters.map((filter) => {
          const active = activeGroup === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveGroup(filter)}
              className={`rounded-full px-4 py-1.5 text-xs transition ${
                active
                  ? "bg-gradient-ocean font-medium text-[color:var(--ink)] shadow-ocean-glow"
                  : "glass text-muted-foreground hover:text-ocean"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="glass-strong overflow-hidden rounded-3xl">
        {mounted ? (
          <Suspense fallback={<div className="h-[460px] w-full bg-aurora md:h-[540px]" />}>
            <SkillsGalaxy activeGroup={activeGroup} />
          </Suspense>
        ) : (
          <div className="h-[460px] w-full bg-aurora md:h-[540px]" />
        )}
      </div>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        {skillCategories.map((group) => (
          <div key={group.category} className="glass rounded-xl p-4">
            <dt className="text-sm font-medium text-ocean">{group.category}</dt>
            <dd className="mt-1 text-sm text-muted-foreground">{group.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
