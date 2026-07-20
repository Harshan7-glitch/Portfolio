import { motion } from "framer-motion";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2 w-[min(92%,880px)]"
    >
      <nav className="glass flex items-center justify-between rounded-full px-5 py-3">
        <a href="#top" className="flex items-center gap-2 font-display font-semibold tracking-tight">
          <span className="relative flex h-6 w-6 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-[var(--gradient-aurora)] blur-sm opacity-80" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-foreground" />
          </span>
          <span className="text-gradient">Harshan</span>
        </a>
        <ul className="hidden gap-7 text-sm text-muted-foreground md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-full bg-foreground/10 px-4 py-1.5 text-xs font-medium text-foreground ring-1 ring-white/10 transition hover:bg-foreground/20"
        >
          Let's talk
        </a>
      </nav>
    </motion.header>
  );
}
