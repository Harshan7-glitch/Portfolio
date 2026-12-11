import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { aboutPillars, profile } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function About() {
  return (
    <section id="about" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-36">
      <SectionHeader
        eyebrow="About"
        title={
          <>
            The person behind <em className="not-italic text-foreground/80">the code</em>
          </>
        }
        subtitle={profile.aboutIntro}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {aboutPillars.map((pillar, i) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            className="glass group relative overflow-hidden rounded-2xl p-6"
          >
            <div className="shimmer-gold absolute inset-x-0 -top-px h-px" />
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-gold text-[color:var(--ink)]">
              <Sparkles className="h-4 w-4" />
            </div>
            <h3 className="text-2xl text-gradient-gold">{pillar.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{pillar.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
