import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Achievements } from "@/components/portfolio/Achievements";
import { Profiles } from "@/components/portfolio/Profiles";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { BackToTop, Cursor, ScrollProgress } from "@/components/portfolio/Chrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Priya · Full-Stack Developer" },
      { name: "description", content: "Portfolio of Priya — full-stack developer building modern web applications with React, Node.js, and PostgreSQL." },
      { property: "og:title", content: "Priya · Full-Stack Developer" },
      { property: "og:description", content: "Portfolio of Priya — full-stack developer building modern web applications." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Profiles />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
