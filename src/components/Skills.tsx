import { motion } from "framer-motion";

const groups = [
  {
    title: "Craft",
    items: ["React", "TypeScript", "Three.js / R3F", "GLSL Shaders", "Framer Motion", "Tailwind"],
  },
  {
    title: "Platform",
    items: ["Next.js", "TanStack", "Node.js", "Postgres", "Supabase", "Cloudflare"],
  },
  {
    title: "Design",
    items: ["Figma", "Design systems", "Motion design", "Blender", "Prototyping", "Type"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[color:var(--glow-violet)]">
            Toolkit
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-tight md:text-6xl">
            The <span className="text-aurora">instruments</span> I play.
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {groups.map((g, gi) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              className="glass rounded-3xl p-8"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[var(--gradient-aurora)] shadow-[var(--shadow-glow-cyan)]" />
                <h3 className="font-display text-lg tracking-wide text-foreground">{g.title}</h3>
              </div>
              <ul className="space-y-3">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-center justify-between border-b border-white/5 pb-3 text-sm text-muted-foreground last:border-0 last:pb-0"
                  >
                    <span>{it}</span>
                    <span className="font-mono text-[10px] uppercase text-white/30">
                      {String(Math.floor(70 + Math.random() * 30))}%
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
