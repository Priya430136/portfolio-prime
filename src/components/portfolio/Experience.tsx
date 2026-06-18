import { motion } from "motion/react";
import { Section, SectionHeader } from "./Section";
import { Briefcase, GraduationCap, Award, Users, ExternalLink } from "lucide-react";
import internshipLetter from "@/assets/internship_letter.asset.json";
import internship2 from "@/assets/internship_2.jpg.asset.json";
import uxClub from "@/assets/ux_club.asset.json";
import matrixClub from "@/assets/matrix_club.asset.json";

const items = [
  {
    icon: Briefcase,
    period: "2026 · Summer",
    title: "Infrastructure Intern",
    org: "Maruti Suzuki India Limited",
    description:
      "Studied data center infrastructure management concepts and built an infrastructure control prototype supporting visibility, monitoring, and asset tracking.",
    href: internship2.url,
  },
  {
    icon: Briefcase,
    period: "2025 · Summer",
    title: "Web Development Intern",
    org: "Maruti Suzuki India Limited",
    description:
      "Developed an internal web application using ASP.NET Web Forms and Oracle PL/SQL, automating data management and improving workflow efficiency.",
    href: internshipLetter.url,
  },
  {
    icon: Users,
    period: "2024-2025",
    title: "Core Member, Matrix -The Multimedia Club",
    org: "VIT Bhopal University",
    description:
      "Designed digital content and promotional materials for club events while contributing to the creative and branding initiatives of the multimedia club.",
    href: matrixClub.url,
  },
  {
    icon: Users,
    period: "2024-2025",
    title: "Core Member, UX Club",
    org: "VIT Bhopal University",
    description:
      "Collaborated with the event management team to organize club activities, support student engagement initiatives, and contribute to the growth of the UX community on campus.",
    href: uxClub.url,
  },
  {
    icon: GraduationCap,
    period: "2023 – 2027",
    title: "B.Tech, Computer Science",
    org: "VIT Bhopal University",
    description: "Coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Software Engineering.",
    href: "#",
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
                    <a
                      href={it.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:bg-white/10 hover:text-foreground ${left ? "md:ml-auto" : ""}`}
                    >
                      <ExternalLink size={12} />
                      View details
                    </a>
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