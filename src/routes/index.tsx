import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";

const CosmicScene = lazy(() =>
  import("@/components/CosmicScene").then((m) => ({ default: m.CosmicScene })),
);


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harshan — Immersive 3D Portfolio" },
      {
        name: "description",
        content:
          "Harshan is a developer and designer building immersive, real-time 3D interfaces. Explore selected work, tools, and case studies.",
      },
      { property: "og:title", content: "Harshan — Immersive 3D Portfolio" },
      {
        property: "og:description",
        content:
          "Immersive portfolio of Harshan — real-time 3D, motion, and product engineering.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="relative min-h-screen text-foreground">
      <div className="fixed inset-0 -z-10 cosmic-bg" aria-hidden />
      {mounted && (
        <Suspense fallback={null}>
          <CosmicScene />
        </Suspense>
      )}
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

