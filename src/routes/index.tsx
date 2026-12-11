import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Academics } from "@/components/Academics";
import { Leadership } from "@/components/Leadership";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Certificates } from "@/components/Certificates";
import { Awards } from "@/components/Awards";
import { Timeline } from "@/components/Timeline";
import { Contact } from "@/components/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harshan Gokul D | AI/ML and Software Development" },
      {
        name: "description",
        content:
          "Harshan Gokul D is a Computer Science & Engineering (AI & ML) student in Chennai. Explore his AI/ML internship, projects, leadership credentials, and certificates.",
      },
      { property: "og:title", content: "Harshan Gokul D | AI/ML and Software Development" },
      {
        property: "og:description",
        content:
          "Projects, education, leadership, internship experience, and 24 verified credentials in AI/ML and software development.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative overflow-x-clip">
      <Navbar />
      <Hero />
      <About />
      <Academics />
      <Leadership />
      <Skills />
      <Projects />
      <Certificates />
      <Awards />
      <Timeline />
      <Contact />
    </main>
  );
}
