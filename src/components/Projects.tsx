import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Github } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-36">
      <SectionHeader
        eyebrow="Project Universe"
        title={
          <>
            Selected <span className="italic">projects</span>
          </>
        }
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, idx) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: (idx % 2) * 0.08 }}
            className="glass group relative flex flex-col justify-between overflow-hidden rounded-3xl p-8"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_circle_at_50%_0%,oklch(0.78_0.13_215/0.14),transparent_60%)] opacity-0 transition group-hover:opacity-100" />

            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.24em] text-ocean">
                  {project.category}
                </span>
              </div>
              <h3 className="text-3xl text-gradient-ocean">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[color:var(--ocean)]/20 bg-white/[0.03] px-2.5 py-1 text-[10px] uppercase tracking-wider text-foreground/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mt-6 flex flex-wrap gap-4 border-t border-white/10 pt-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-ocean hover:underline"
                >
                  Live demo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-ocean hover:underline"
                >
                  <Github className="h-3.5 w-3.5" />
                  View repository
                </a>
              )}
              {project.certificateUrl && (
                <a
                  href={project.certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-ocean hover:underline"
                >
                  <FileText className="h-3.5 w-3.5" />
                  View certificate
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
