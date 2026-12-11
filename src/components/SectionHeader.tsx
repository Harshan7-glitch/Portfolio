import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65 }}
      className="mb-14 max-w-3xl"
    >
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[color:var(--ocean)]/20 bg-white/[0.02] px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-ocean">
        <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--ocean)] shadow-ocean-glow" />
        {eyebrow}
      </div>
      <h2 className="text-4xl leading-[1.05] text-gradient-ocean md:text-6xl">{title}</h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">{subtitle}</p>
      )}
    </motion.header>
  );
}
