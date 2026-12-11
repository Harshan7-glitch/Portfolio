import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, FileText, Medal, Pause, Play } from "lucide-react";
import { certificateFilters, certificates, type CertificateFilter } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Certificates() {
  const [paused, setPaused] = useState(false);
  const [activeFilter, setActiveFilter] = useState<CertificateFilter>("All");

  const galleryItems = certificates.filter((c) => Boolean(c.previewImage));
  const filtered =
    activeFilter === "All" ? certificates : certificates.filter((c) => c.category === activeFilter);

  return (
    <section id="certificates" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-36">
      <SectionHeader
        eyebrow="Certificates Vault"
        title={
          <>
            Training, events &amp; <span className="italic">credentials</span>
          </>
        }
        subtitle="Certificates from my AI/ML internship, IIT Madras, Cisco, MathWorks, Scaler, Profential Event Coordination, and inter-college hackathons."
      />

      {/* Visual Marquee Gallery matching reference site */}
      <div
        role="region"
        aria-label="Certificate gallery"
        data-paused={paused ? "true" : "false"}
        className="certificate-gallery glass-strong mb-10 rounded-3xl py-4 sm:py-5"
        style={{ "--certificate-gallery-duration": "120s" } as React.CSSProperties}
      >
        <div className="mb-3 flex items-center justify-between gap-3 px-4 sm:px-5">
          <h3 className="text-xl text-gradient-ocean">
            Certificate gallery ({galleryItems.length} documents)
          </h3>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume certificate scrolling" : "Pause certificate scrolling"}
            className="glass hidden size-10 place-items-center rounded-full text-ocean hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[color:var(--ocean)] motion-safe:inline-grid"
          >
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
        </div>

        <div className="certificate-gallery-viewport">
          <div className="certificate-gallery-track">
            {[0, 1].map((copyIdx) => (
              <ul
                key={copyIdx}
                aria-hidden={copyIdx === 1 ? "true" : undefined}
                className="certificate-gallery-set flex shrink-0 gap-4 pr-4"
              >
                {galleryItems.map((cert) => (
                  <li
                    key={`${copyIdx}-${cert.id}`}
                    className="w-[clamp(13.5rem,62vw,19rem)] shrink-0"
                  >
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={copyIdx === 1 ? -1 : undefined}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/15 bg-black/25 transition-colors hover:border-[color:var(--ocean)]/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--ocean)]"
                    >
                      <div className="aspect-[4/3] bg-black/20 p-3">
                        <img
                          src={cert.previewImage}
                          alt={copyIdx === 0 ? cert.title : ""}
                          className="size-full object-contain"
                          draggable={false}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div className="flex-1 border-t border-white/10 px-3.5 py-3">
                        <p className="text-sm font-medium leading-snug text-foreground group-hover:text-ocean">
                          {cert.title}
                        </p>
                        <p className="mt-1 text-xs leading-snug text-muted-foreground">
                          {cert.issuer}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="mb-8 flex flex-wrap gap-2">
        {certificateFilters.map((filter) => {
          const count =
            filter === "All"
              ? certificates.length
              : certificates.filter((c) => c.category === filter).length;
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-1.5 text-xs transition ${
                active
                  ? "bg-gradient-ocean font-medium text-[color:var(--ink)] shadow-ocean-glow"
                  : "glass text-muted-foreground hover:text-ocean"
              }`}
            >
              {filter} ({count})
            </button>
          );
        })}
      </div>

      {/* Filterable Cards Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((cert, idx) => {
          const isExternal = cert.url.startsWith("http");
          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 6) * 0.04 }}
              className="glass-strong group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[color:var(--ocean)]/[0.06] to-transparent" />
              <div className="pointer-events-none absolute -inset-px rounded-2xl border border-[color:var(--ocean)]/20 opacity-0 transition group-hover:opacity-100" />

              <div>
                <div className="flex items-center justify-between gap-2">
                  {isExternal ? (
                    <Award className="h-5 w-5 text-ocean" />
                  ) : (
                    <Medal className="h-5 w-5 text-ocean" />
                  )}
                  <span className="rounded-full border border-[color:var(--ocean)]/25 bg-white/[0.03] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-ocean">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-medium leading-snug text-foreground">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {cert.issuer} · {cert.date}
                </p>
              </div>

              <div className="relative mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-wider text-ocean">
                  {cert.category}
                </span>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-ocean"
                >
                  {isExternal ? (
                    <>
                      Verify <ExternalLink className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      View PDF <FileText className="h-3.5 w-3.5" />
                    </>
                  )}
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
