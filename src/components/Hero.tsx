import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center px-6 pt-24">
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--glow-cyan)]" />
          Portfolio · 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9 }}
          className="mt-8 font-display text-6xl font-semibold leading-[0.95] tracking-tight md:text-8xl"
        >
          <span className="block text-gradient">Harshan</span>
          <span className="mt-2 block text-aurora">Crafting worlds in code.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8 }}
          className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Developer & designer building immersive interfaces where real-time 3D,
          motion, and typography collide. This site is one of them.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#work"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[var(--gradient-aurora)] px-7 py-3 text-sm font-medium text-background shadow-[var(--shadow-glow-cyan)] transition-transform hover:scale-[1.03]"
          >
            Explore projects
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-medium text-foreground backdrop-blur transition hover:border-white/30 hover:bg-white/10"
          >
            Download résumé
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground"
        >
          <span>Scroll</span>
          <span className="h-10 w-px animate-pulse-glow bg-gradient-to-b from-[color:var(--glow-cyan)] to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
