import { useState, type FormEvent } from "react";
import { Award, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${senderEmail}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section id="contact" className="relative mx-auto w-full max-w-7xl px-6 py-28 md:py-36">
        <SectionHeader
          eyebrow="Contact"
          title={
            <>
              Let’s <span className="italic">get in touch</span>
            </>
          }
          subtitle="I’m open to AI/ML and software development internships, hackathons, and collaborative builds."
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <form onSubmit={handleSubmit} className="glass-strong space-y-4 rounded-3xl p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  Name
                </span>
                <input
                  required
                  autoComplete="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[color:var(--ocean)]/20 bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none focus:border-[color:var(--ocean)]/60"
                />
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  Email
                </span>
                <input
                  required
                  type="email"
                  autoComplete="email"
                  name="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[color:var(--ocean)]/20 bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none focus:border-[color:var(--ocean)]/60"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Message
              </span>
              <textarea
                required
                name="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-2 w-full resize-none rounded-lg border border-[color:var(--ocean)]/20 bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none focus:border-[color:var(--ocean)]/60"
              />
            </label>

            <button
              type="submit"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-ocean px-6 py-3 text-sm font-medium text-[color:var(--ink)] shadow-ocean-glow transition hover:scale-[1.03]"
            >
              Open email draft
              <Send className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
            <p className="text-sm text-muted-foreground">Opens a draft in your email app.</p>
          </form>

          <div className="glass rounded-3xl p-8">
            <div className="text-[11px] uppercase tracking-[0.22em] text-ocean">Direct</div>
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 block break-words font-display text-3xl text-gradient-ocean hover:opacity-90"
            >
              {profile.email}
            </a>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <a
                href={`tel:+91${profile.phone}`}
                className="inline-flex items-center gap-1.5 transition hover:text-ocean"
              >
                <Phone className="h-3.5 w-3.5 text-ocean" />
                {profile.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {profile.location}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-[color:var(--ocean)]/15 bg-white/[0.02] px-4 py-3 text-sm text-foreground transition hover:border-[color:var(--ocean)]/50 hover:bg-white/[0.05]"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/5 text-ocean transition group-hover:bg-gradient-ocean group-hover:text-[color:var(--ink)]">
                  <Github className="h-4 w-4" />
                </span>
                GitHub
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-[color:var(--ocean)]/15 bg-white/[0.02] px-4 py-3 text-sm text-foreground transition hover:border-[color:var(--ocean)]/50 hover:bg-white/[0.05]"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/5 text-ocean transition group-hover:bg-gradient-ocean group-hover:text-[color:var(--ink)]">
                  <Linkedin className="h-4 w-4" />
                </span>
                LinkedIn
              </a>

              <a
                href={profile.profentialUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-[color:var(--ocean)]/15 bg-white/[0.02] px-4 py-3 text-sm text-foreground transition hover:border-[color:var(--ocean)]/50 hover:bg-white/[0.05]"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/5 text-ocean transition group-hover:bg-gradient-ocean group-hover:text-[color:var(--ink)]">
                  <Award className="h-4 w-4" />
                </span>
                Profential Wallet
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-3 rounded-xl border border-[color:var(--ocean)]/15 bg-white/[0.02] px-4 py-3 text-sm text-foreground transition hover:border-[color:var(--ocean)]/50 hover:bg-white/[0.05]"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/5 text-ocean transition group-hover:bg-gradient-ocean group-hover:text-[color:var(--ink)]">
                  <Mail className="h-4 w-4" />
                </span>
                Email
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden border-t border-[color:var(--ocean)]/15 py-16">
        <div className="pointer-events-none absolute inset-0 bg-aurora opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-full bg-gradient-ocean font-display text-xl text-[color:var(--ink)] shadow-ocean-glow">
            {profile.initial}
          </div>
          <p className="mx-auto max-w-xl font-display text-2xl text-gradient-ocean md:text-3xl">
            {profile.tagline}
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.24em] text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </footer>
    </>
  );
}
