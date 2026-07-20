import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

const socials = [
  { icon: Mail, label: "hello@harshan.dev", href: "mailto:hello@harshan.dev" },
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Twitter, label: "Twitter / X", href: "#" },
];

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-40">
      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-xs uppercase tracking-[0.3em] text-[color:var(--glow-cyan)]"
        >
          Contact
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl"
        >
          Let's build something <br />
          <span className="text-aurora">that shouldn't exist yet.</span>
        </motion.h2>

        <motion.a
          href="mailto:hello@harshan.dev"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-[var(--gradient-aurora)] px-8 py-4 text-base font-medium text-background shadow-[var(--shadow-glow-cyan)] transition-transform hover:scale-105"
        >
          <Mail className="h-4 w-4" />
          hello@harshan.dev
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-3"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-muted-foreground backdrop-blur transition hover:border-white/30 hover:text-foreground"
            >
              <s.icon className="h-4 w-4 transition-colors group-hover:text-[color:var(--glow-cyan)]" />
              {s.label}
            </a>
          ))}
        </motion.div>

        <div className="mt-24 border-t border-white/10 pt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Harshan. Built with three.js, love, and late nights.
        </div>
      </div>
    </section>
  );
}
