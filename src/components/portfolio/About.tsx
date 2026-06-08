import { motion } from "motion/react";
import { Section, SectionHeader } from "./Section";
import profile from "@/assets/profile.png";
import { Code2, Brain, Briefcase, Layers } from "lucide-react";

const stats = [
  { icon: Layers, label: "Projects Completed", value: "10+" },
  { icon: Code2, label: "Technologies Learned", value: "20+" },
  { icon: Brain, label: "Problems Solved", value: "100+" },
  { icon: Briefcase, label: "Internships", value: "2" },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeader
        eyebrow="About me"
        title={<>Driven by Technology, <span className="text-gradient">Focused on Impact</span></>}
      />

      <div className="grid lg:grid-cols-5 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-2"
        >
          <div className="relative max-w-sm mx-auto">
            <div className="absolute -inset-4 bg-gradient-brand rounded-3xl blur-2xl opacity-40 animate-glow-pulse" />
            <div className="relative rounded-3xl overflow-hidden glass-strong p-2">
              <img
                src={profile}
                alt="Portrait"
                width={768}
                height={896}
                loading="lazy"
                className="rounded-2xl w-full aspect-[3/4] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 glass-strong rounded-2xl px-4 py-2 font-mono text-xs shadow-glow max-w-[200px]">
              Designed digital content and promotional materials for club events while contributing to the creative and branding initiatives of the multimedia club.
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-3 space-y-6"
        >
          <p className="text-lg text-muted-foreground leading-relaxed">
            I'm a Computer Science Engineering student at VIT Bhopal with a strong interest in
            full-stack development, software engineering, and building impactful digital
            solutions. I enjoy creating modern web applications, exploring new technologies,
            and turning ideas into practical products through clean and efficient code.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Through academic projects and internship experience, I have gained exposure to web
            development, databases, and infrastructure concepts. I'm continuously improving my
            skills in modern technologies while focusing on building scalable applications,
            solving real-world problems, and growing as a software engineer.
          </p>

          <div className="glass rounded-2xl p-5">
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">
              Education
            </div>
            <div className="font-display text-lg font-semibold">
              B.Tech, Computer Science Engineering
            </div>
            <div className="text-sm text-muted-foreground">
              VIT Bhopal University · 2023 – 2027 · CGPA 8.58 / 10
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-6 group hover:shadow-glow transition-shadow"
          >
            <s.icon className="text-brand-pink mb-3 group-hover:scale-110 transition-transform" size={26} />
            <div className="text-3xl font-display font-bold text-gradient">{s.value}</div>
            <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}