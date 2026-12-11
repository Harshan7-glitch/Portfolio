import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { aboutPillars, profile } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function About() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = profile.portraitSlides;

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % slides.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[slideIdx];

  return (
    <section id="about" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-36">
      <div className="mb-14 grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <SectionHeader
            eyebrow="About"
            title={
              <>
                The person behind <em className="not-italic text-foreground/80">the code</em>
              </>
            }
            subtitle={profile.aboutIntro}
          />
          <p className="-mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Outside engineering and hackathons, I stay disciplined as an enthusiastic athlete —
            bringing the same focus, endurance, and team energy into software development and
            student leadership.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mx-auto w-full max-w-[300px] sm:max-w-[330px]"
        >
          <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_50%_30%,oklch(78%_0.13_215/0.25),transparent_70%)] blur-2xl" />
          <div className="glass-strong relative overflow-hidden rounded-3xl p-2.5 shadow-ocean-glow">
            <div className="shimmer-ocean absolute inset-x-0 -top-px h-px" />
            <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-black/40">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="h-full w-full object-cover object-top"
                  decoding="async"
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setSlideIdx((i) => (i - 1 + slides.length) % slides.length)}
                aria-label="Previous photo"
                className="absolute top-1/2 left-2.5 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-foreground opacity-0 backdrop-blur transition hover:bg-black/80 hover:text-ocean group-hover:opacity-100 focus-visible:opacity-100"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSlideIdx((i) => (i + 1) % slides.length)}
                aria-label="Next photo"
                className="absolute top-1/2 right-2.5 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-foreground opacity-0 backdrop-blur transition hover:bg-black/80 hover:text-ocean group-hover:opacity-100 focus-visible:opacity-100"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-ocean">
                <span>{profile.name}</span>
                <div className="flex items-center gap-1.5">
                  {slides.map((s, idx) => (
                    <button
                      key={s.src}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === slideIdx
                          ? "w-4 bg-[color:var(--ocean)]"
                          : "w-1.5 bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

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
            <div className="shimmer-ocean absolute inset-x-0 -top-px h-px" />
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-ocean text-[color:var(--ink)]">
              <Sparkles className="h-4 w-4" />
            </div>
            <h3 className="text-2xl text-gradient-ocean">{pillar.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{pillar.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
