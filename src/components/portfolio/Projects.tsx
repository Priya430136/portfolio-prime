import { motion } from "motion/react";
import { Section, SectionHeader } from "./Section";
import { ExternalLink, Github } from "lucide-react";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

const projects = [
  {
    title: "Data Analytics Dashboard",
    description:
      "Real-time analytics platform with interactive charts, custom reports, and ML-driven insights. Handles 1M+ events daily.",
    img: p1,
    tags: ["React", "TypeScript", "D3.js", "Node.js"],
    featured: true,
  },
  {
    title: "Movie Recommendation System",
    description:
      "Personalized movie discovery powered by collaborative filtering and content-based ML models.",
    img: p2,
    tags: ["Python", "Flask", "Scikit-learn", "MongoDB"],
  },
  {
    title: "Full Stack Web Application",
    description:
      "End-to-end SaaS platform with auth, payments, and real-time collaboration features.",
    img: p3,
    tags: ["Next.js", "PostgreSQL", "Stripe", "Tailwind"],
  },
  {
    title: "AI-Powered Application",
    description:
      "Conversational AI assistant with retrieval-augmented generation and vector embeddings.",
    img: p4,
    tags: ["OpenAI", "LangChain", "Pinecone", "FastAPI"],
  },
];

function ProjectCard({ p, featured = false }: { p: (typeof projects)[number]; featured?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -6 }}
      className={`group glass rounded-3xl overflow-hidden hover:shadow-glow transition-all ${
        featured ? "lg:col-span-2 lg:row-span-2" : ""
      }`}
    >
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={p.img}
          alt={p.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>
      <div className="p-7">
        <h3 className="font-display text-2xl font-semibold group-hover:text-gradient transition-colors">
          {p.title}
        </h3>
        <p className="mt-3 text-muted-foreground leading-relaxed">{p.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-muted-foreground font-mono"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-6 flex gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-sm hover:bg-white/10 transition-colors"
          >
            <Github size={14} /> Code
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-brand text-white text-sm font-medium shadow-glow hover:scale-105 transition-transform"
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Selected work"
        title={<>Projects I'm <span className="text-gradient">proud of</span></>}
        description="A handful of products I designed, built, and shipped — spanning analytics, AI, and full-stack web."
      />
      <div className="grid lg:grid-cols-3 gap-6 auto-rows-fr">
        <ProjectCard p={projects[0]} featured />
        <ProjectCard p={projects[1]} />
        <ProjectCard p={projects[2]} />
        <ProjectCard p={projects[3]} />
      </div>
    </Section>
  );
}