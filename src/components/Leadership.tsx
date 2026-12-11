import { motion } from "framer-motion";
import { Award, ExternalLink, FileText, Users } from "lucide-react";
import { eventSkills, leadershipCredential } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Leadership() {
  return (
    <section id="leadership" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-36">
      <SectionHeader
        eyebrow="Leadership & Events"
        title={
          <>
            Leadership &amp; skills <span className="italic">from real events</span>
          </>
        }
        subtitle="Hands-on leadership validated through Profential Event Coordination certification, paired with practical skills built across hackathons, symposiums, management meets, and industry visits."
      />

      {/* Spotlight Card: Event Coordination Certificate from Profential */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="glass-strong relative mb-10 overflow-hidden rounded-3xl p-8"
      >
        <div className="shimmer-ocean absolute inset-x-0 -top-px h-px" />
        <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[color:var(--ocean)]/10 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[color:var(--ocean)]/30 bg-[color:var(--ocean)]/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-ocean">
              <Users className="h-3.5 w-3.5" />
              {leadershipCredential.role} · Verified Leadership
            </div>
            <h3 className="text-3xl text-gradient-ocean md:text-4xl">
              {leadershipCredential.title}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {leadershipCredential.issuer}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/85 md:text-base">
              {leadershipCredential.summary}
            </p>
            <div className="mt-6">
              <a
                href={leadershipCredential.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-ocean px-5 py-2.5 text-xs font-medium text-[color:var(--ink)] shadow-ocean-glow transition hover:scale-[1.03]"
              >
                <Award className="h-3.5 w-3.5" />
                Verify Certificate on Profential
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {leadershipCredential.skills.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-2.5 rounded-xl border border-[color:var(--ocean)]/20 bg-white/[0.03] px-4 py-3 text-xs font-medium text-foreground/90"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--ocean)]" />
                {skill}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Skills Learned from Participated Events */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {eventSkills.map((item, idx) => (
          <motion.article
            key={item.event}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
            className="glass group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-ocean">
                <span>{item.organizer}</span>
                <span className="font-mono text-muted-foreground">{item.date}</span>
              </div>
              <h3 className="mt-2 text-2xl leading-snug text-gradient-ocean">{item.event}</h3>
              <p className="mt-1.5 text-xs text-muted-foreground">{item.roleOrFocus}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.skillsLearned.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[color:var(--ocean)]/20 bg-white/[0.03] px-2.5 py-1 text-[10px] uppercase tracking-wider text-foreground/85"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-3">
              <a
                href={item.certificateUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-ocean hover:underline"
              >
                <FileText className="h-3.5 w-3.5" />
                View Event Certificate
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
