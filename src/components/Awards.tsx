import { motion } from "framer-motion";
import { ExternalLink, Trophy } from "lucide-react";
import { awards } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Awards() {
  return (
    <section id="awards" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-36">
      <SectionHeader
        eyebrow="Recognition Hall"
        title={
          <>
            Awards &amp; <span className="italic">recognition</span>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {awards.map((award, idx) => (
          <motion.div
            key={award.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            className={`glass-strong overflow-hidden rounded-2xl ${
              award.fullWidth ? "md:col-span-2 lg:col-span-3" : ""
            }`}
          >
            {award.previewImage && (
              <a
                href={award.url}
                target="_blank"
                rel="noreferrer"
                className="group relative block h-60 border-b border-white/10 bg-black/25 p-3 outline-offset-[-3px] focus-visible:outline-2 focus-visible:outline-[color:var(--ocean)] sm:h-68"
              >
                <img
                  src={award.previewImage}
                  alt={award.title}
                  className="h-full w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute right-3 bottom-3 rounded-full bg-background/90 p-2 text-ocean transition group-hover:bg-background">
                  <ExternalLink className="size-4" />
                </span>
              </a>
            )}

            <div className="flex items-start gap-4 p-5 sm:p-6">
              <div className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-ocean text-[color:var(--ink)]">
                <Trophy className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[10px] uppercase tracking-[0.17em] text-ocean">
                    {award.badge}
                  </span>
                  <span className="text-xs text-muted-foreground">· {award.year}</span>
                </div>
                <h3 className="mt-1 text-lg text-foreground">{award.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{award.detail}</p>
                <a
                  href={award.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm text-ocean hover:underline"
                >
                  {award.cta}
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
