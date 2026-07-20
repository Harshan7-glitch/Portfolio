import { motion } from "framer-motion";

const stats = [
  { k: "5+", v: "Years shipping" },
  { k: "40+", v: "Projects launched" },
  { k: "12", v: "Open-source repos" },
  { k: "∞", v: "Cups of coffee" },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1.2fr_1fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[color:var(--glow-magenta)]">
            About
          </p>
          <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            I build <span className="text-aurora">interfaces</span> that feel like{" "}
            <span className="text-gradient">places</span>.
          </h2>
          <div className="mt-6 space-y-4 text-muted-foreground md:text-lg">
            <p>
              I'm Harshan — a developer and interaction designer working at the seam of
              real-time 3D, motion, and product engineering. I love shipping software
              that treats attention like a stage, not a scroll.
            </p>
            <p>
              Currently exploring spatial UI, generative visuals, and the strange new
              grammar of AI-native tools. Available for select freelance and full-time roles.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((s) => (
            <div
              key={s.v}
              className="glass rounded-2xl p-6"
            >
              <div className="font-display text-4xl font-semibold text-aurora">{s.k}</div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                {s.v}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
