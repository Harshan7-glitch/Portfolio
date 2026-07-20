import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MiniOrb } from "./CosmicScene";

const projects = [
  {
    n: "01",
    title: "Nebula OS",
    tagline: "Design system for a spatial computing shell.",
    tags: ["Design system", "R3F", "Motion"],
    hue: "#22d3ee",
  },
  {
    n: "02",
    title: "Helix Analytics",
    tagline: "Realtime data viz platform with GPU-accelerated charts.",
    tags: ["React", "WebGL", "D3"],
    hue: "#a78bfa",
  },
  {
    n: "03",
    title: "Aurora Studio",
    tagline: "Generative art tool for musicians and VJs.",
    tags: ["Three.js", "Audio", "Shaders"],
    hue: "#e879f9",
  },
  {
    n: "04",
    title: "Lattice Commerce",
    tagline: "Headless storefront with immersive product previews.",
    tags: ["Next.js", "R3F", "Stripe"],
    hue: "#22d3ee",
  },
  {
    n: "05",
    title: "Signal Weather",
    tagline: "Interactive weather globe with volumetric clouds.",
    tags: ["Three.js", "GLSL", "APIs"],
    hue: "#38bdf8",
  },
  {
    n: "06",
    title: "Orbit CRM",
    tagline: "Sales platform reimagined as a spatial workspace.",
    tags: ["React", "TypeScript", "3D UI"],
    hue: "#c084fc",
  },
  {
    n: "07",
    title: "Fable Editor",
    tagline: "AI-assisted narrative game engine with a visual scripter.",
    tags: ["Electron", "AI", "Node graph"],
    hue: "#f472b6",
  },
];

export function Projects() {
  return (
    <section id="work" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex items-end justify-between gap-6"
        >
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[color:var(--glow-cyan)]">
              Selected work
            </p>
            <h2 className="font-display text-4xl font-semibold tracking-tight md:text-6xl">
              Seven signals <br />
              <span className="text-aurora">from the frontier.</span>
            </h2>
          </div>
          <span className="hidden text-sm text-muted-foreground md:block">2022 — 2026</span>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.a
              key={p.n}
              href="#"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[color:var(--surface)]/50 p-6 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-white/25 ${
                i === 0 ? "lg:col-span-2 lg:row-span-1" : ""
              }`}
            >
              <div
                className={`relative mb-5 w-full overflow-hidden rounded-2xl bg-black/40 ${
                  i === 0 ? "h-72" : "h-52"
                }`}
              >
                <MiniOrb hue={p.hue} />
                <div
                  className="pointer-events-none absolute inset-0 opacity-70 mix-blend-screen"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${p.hue}30, transparent 60%)`,
                  }}
                />
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="mb-2 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="font-mono">{p.n}</span>
                    <span className="h-px w-6 bg-white/20" />
                    <span className="uppercase tracking-widest">Case study</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>
                </div>
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-foreground transition group-hover:border-[color:var(--glow-cyan)] group-hover:bg-[color:var(--glow-cyan)]/15 group-hover:text-[color:var(--glow-cyan)]">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-wider text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
