import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { timelineItems } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Timeline() {
  return (
    <section id="timeline" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-36">
      <SectionHeader
        eyebrow="Journey"
        title={
          <>
            Education &amp; <span className="italic">experience</span>
          </>
        }
      />

      <div className="relative">
        <div className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-transparent via-[color:var(--ocean)]/40 to-transparent md:left-1/2" />

        <div className="space-y-16">
          {timelineItems.map((item, idx) => {
            const isRight = idx % 2 === 1;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: isRight ? 32 : -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
                className={`relative flex items-start gap-6 md:grid md:grid-cols-2 md:gap-16 ${
                  isRight ? "md:[&>*:first-child]:col-start-2" : ""
                }`}
              >
                <div className="absolute top-4 left-4 h-3 w-3 -translate-x-1/2 rounded-full bg-gradient-ocean shadow-ocean-glow md:left-1/2" />
                <div
                  className={`glass ml-12 rounded-2xl p-6 md:ml-0 ${
                    isRight ? "md:ml-8" : "md:mr-8 md:text-right"
                  }`}
                >
                  <div className="text-[11px] uppercase tracking-[0.24em] text-ocean">
                    {item.date}
                  </div>
                  <h3 className="mt-1 text-2xl text-gradient-ocean">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                  {item.href && item.linkLabel && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-sm text-ocean hover:underline"
                    >
                      {item.linkLabel} <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <div />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
