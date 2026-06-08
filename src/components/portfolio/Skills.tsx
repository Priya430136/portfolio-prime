import { motion } from "motion/react";
import { Section, SectionHeader } from "./Section";

const categories = [
  {
    title: "Frontend",
    skills: [
      { name: "React", level: 95 },
      { name: "JavaScript", level: 92 },
      { name: "Tailwind CSS", level: 95 },
      { name: "HTML / CSS", level: 98 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 85 },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 82 },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "C++", level: 90 },
      { name: "Java", level: 85 },
      { name: "Python", level: 88 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git / GitHub", level: 92 },
      { name: "Postman", level: 88 },
      { name: "VS Code", level: 95 },
    ],
  },
];

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Skills"
        title={<>Tools of the <span className="text-gradient">trade</span></>}
        description="A blend of battle-tested fundamentals and modern frameworks that I use daily to ship great products."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            whileHover={{ y: -4 }}
            className="glass rounded-3xl p-7 hover:shadow-glow transition-shadow"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-semibold">{cat.title}</h3>
              <span className="size-2 rounded-full bg-gradient-brand" />
            </div>
            <div className="space-y-4">
              {cat.skills.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-foreground/90">{s.name}</span>
                    <span className="text-muted-foreground font-mono text-xs">
                      {s.level}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-brand"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}