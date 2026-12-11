import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Award, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Hero() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typed, setTyped] = useState(profile.heroPhrases[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = profile.heroPhrases[phraseIdx];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (typed.length < current.length) {
            setTyped(current.slice(0, typed.length + 1));
          } else {
            setTimeout(() => setDeleting(true), 1400);
          }
        } else {
          if (typed.length > 0) {
            setTyped(current.slice(0, typed.length - 1));
          } else {
            setDeleting(false);
            setPhraseIdx((i) => (i + 1) % profile.heroPhrases.length);
          }
        }
      },
      deleting ? 32 : 62,
    );
    return () => clearTimeout(timeout);
  }, [typed, deleting, phraseIdx]);

  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 opacity-90">
        <div className="h-full w-full bg-aurora" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_55%,oklch(0.09_0.005_60/0.85),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--background)_92%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.28em] text-ocean"
        >
          <span className="h-1.5 w-1.5 animate-twinkle rounded-full bg-[color:var(--ocean)]" />
          {profile.statusBadge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="text-gradient-ocean text-[clamp(3rem,9.5vw,7.5rem)] leading-[0.95]"
        >
          {profile.name}
        </motion.h1>

        <div className="mt-6 flex min-h-[2.5rem] items-center justify-center text-lg text-foreground/85 md:text-2xl">
          <span className="mr-3 font-display italic text-muted-foreground">I’m</span>
          <span className="font-medium text-ocean">
            {typed}
            <span className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.12em] animate-pulse bg-[color:var(--ocean)]" />
          </span>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-8 max-w-xl text-sm text-muted-foreground md:text-base"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-ocean px-6 py-3 text-sm font-medium text-[color:var(--ink)] shadow-ocean-glow transition hover:scale-[1.04]"
          >
            View projects
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a
            href="#certificates"
            className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm text-foreground transition hover:bg-white/[0.06]"
          >
            <Award className="h-4 w-4 text-ocean" />
            Certificates (24)
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--ocean)]/30 px-6 py-3 text-sm text-foreground transition hover:bg-white/[0.04]"
          >
            <Mail className="h-4 w-4" />
            Contact me
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
      >
        <div className="flex flex-col items-center gap-2">
          <span>Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-[color:var(--ocean)] to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
