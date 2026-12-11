import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#academics", label: "Academics" },
  { href: "#leadership", label: "Leadership" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certificates", label: "Certificates" },
  { href: "#awards", label: "Awards" },
  { href: "#timeline", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <nav
          className={`flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
            scrolled ? "glass-strong" : "border border-transparent"
          }`}
        >
          <a
            href="#top"
            className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-ocean"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-ocean font-display text-sm text-[color:var(--ink)]">
              {profile.initial}
            </span>
            <span className="hidden sm:inline">{profile.name}</span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3 py-1.5 text-xs text-muted-foreground transition hover:bg-white/5 hover:text-ocean"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="rounded-full bg-gradient-ocean px-4 py-2 text-xs font-medium text-[color:var(--ink)] shadow-ocean-glow transition hover:scale-[1.03]"
          >
            Let&apos;s talk
          </a>
        </nav>
      </div>
    </header>
  );
}
