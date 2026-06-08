import { motion } from "motion/react";
import { Section, SectionHeader } from "./Section";
import { Github, Linkedin, Code2, ArrowUpRight } from "lucide-react";

const profiles = [
  {
    name: "GitHub",
    handle: "@Priya430136",
    stat: "1.2k+ stars · 280 repos",
    icon: Github,
    href: "https://github.com/Priya430136",
  },
  {
    name: "LeetCode",
    handle: "Priya430136",
    stat: "500+ solved · Top 1%",
    icon: Code2,
    href: "https://leetcode.com/u/sehrawatpriya430/",
  },
  {
    name: "LinkedIn",
    handle: "in/priya-sehrawat-310a18289",
    stat: "5k+ connections",
    icon: Linkedin,
    href: "https://linkedin.com/in/priya-sehrawat-310a18289",
  },
];

export function Profiles() {
  return (
    <Section id="profiles">
      <SectionHeader
        eyebrow="Around the web"
        title={<>Find me <span className="text-gradient">online</span></>}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-3xl p-8 mb-10"
      >
        <div className="mb-6">
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            GitHub contributions
          </div>
          <div className="font-display text-xl font-semibold mt-1">
            Live activity from @Priya430136
          </div>
        </div>
        <a
          href="https://github.com/Priya430136"
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-xl bg-white/[0.03] p-4 hover:bg-white/[0.06] transition-colors"
        >
          <img
            src="https://ghchart.rshah.org/8b5cf6/Priya430136"
            alt="Priya430136's GitHub contributions"
            loading="lazy"
            className="w-full h-auto"
          />
        </a>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-5">
        {profiles.map((p, i) => (
          <motion.a
            key={p.name}
            href={p.href}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="glass rounded-2xl p-6 group hover:shadow-glow transition-all flex items-start gap-4"
          >
            <div className="size-12 rounded-xl bg-gradient-brand grid place-items-center shadow-glow">
              <p.icon size={20} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-semibold">{p.name}</h3>
                <ArrowUpRight
                  size={16}
                  className="text-muted-foreground group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
                />
              </div>
              <div className="text-sm text-muted-foreground">{p.handle}</div>
              <div className="text-xs font-mono text-brand-pink mt-1">{p.stat}</div>
            </div>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}