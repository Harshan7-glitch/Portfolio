import { motion } from "framer-motion";
import { academicHighlights, profile } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Academics() {
  return (
    <section id="academics" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-36">
      <SectionHeader
        eyebrow="Education"
        title={
          <>
            B.E. Computer Science and Engineering{" "}
            <span className="italic">(Artificial Intelligence and Machine Learning)</span>
          </>
        }
        subtitle={`${profile.institution}, Avadi, Chennai`}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {academicHighlights.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            className="glass-strong group relative overflow-hidden rounded-2xl p-6"
          >
            <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-[color:var(--ocean)]/10 blur-2xl transition group-hover:bg-[color:var(--ocean)]/25" />
            <div className="font-display text-4xl text-gradient-ocean md:text-5xl">
              {item.value}
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {item.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
