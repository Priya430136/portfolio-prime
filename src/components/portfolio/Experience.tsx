import { motion } from "motion/react";
import { Section, SectionHeader } from "./Section";
import { Briefcase, GraduationCap, Award, Users } from "lucide-react";

const items = [
  {
    icon: Briefcase,
    period: "2025 · Summer",
    title: "Software Engineering Intern",
    org: "Vertex Labs",
    description:
      "Built a real-time analytics module used by 50k+ users. Migrated legacy services to TypeScript, cutting bug reports 38%.",
  },
  {
    icon: Users,
    period: "2024 · Present",
    title: "Lead, Developer Student Club",
    org: "University of Technology",
    description:
      "Organize hackathons, workshops, and technical talks for 400+ student developers across campus.",
  },
  {
    icon: Briefcase,
    period: "2024 · Winter",
    title: "Full-Stack Intern",
    org: "Nimbus Cloud",
    description:
      "Owned end-to-end delivery of an internal billing dashboard with Next.js, PostgreSQL, and Stripe.",
  },
  {
    icon: Award,
    period: "2023",
    title: "Open Source Contributor",
    org: "GSoC · Hacktoberfest",
    description:
      "Shipped 30+ pull requests across React and Node.js ecosystems; merged 14 in production-grade libraries.",
  },
  {
    icon: GraduationCap,
    period: "2022 – 2026",
    title: "B.Tech, Computer Science",
    org: "University of Technology",
    description: "Coursework: Algorithms, Distributed Systems, Machine Learning, HCI.",
  },
];

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeader
        eyebrow="Experience"
        title={<>The <span className="text-gradient">journey</span> so far</>}
      />

      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent md:-translate-x-1/2" />

        <div className="space-y-12">
          {items.map((it, i) => {
            const left = i % 2 === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex md:items-center gap-6 ${
                  left ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block flex-1" />

                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 size-10 rounded-full bg-gradient-brand grid place-items-center shadow-glow z-10">
                  <it.icon size={16} className="text-white" />
                </div>

                <div className={`ml-16 md:ml-0 flex-1 ${left ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <div className="glass rounded-2xl p-6 hover:shadow-glow transition-shadow">
                    <div className="text-xs font-mono uppercase tracking-widest text-brand-pink">
                      {it.period}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold">{it.title}</h3>
                    <div className="text-sm text-muted-foreground mt-1">{it.org}</div>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {it.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}