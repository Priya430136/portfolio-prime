import { motion } from "motion/react";
import { Section, SectionHeader } from "./Section";
import { Github, Linkedin, Code2, ArrowUpRight } from "lucide-react";

const colors = [
  "bg-white/[0.03]",
  "bg-brand-purple/30",
  "bg-brand-purple/50",
  "bg-brand-pink/70",
  "bg-brand-pink",
];

function seed(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}
const contributions = Array.from({ length: 26 * 7 }, (_, i) => {
  const r = seed(i);
  return Math.floor(r * colors.length);
});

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
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
              GitHub contributions
            </div>
            <div className="font-display text-xl font-semibold mt-1">
              1,284 commits this year
            </div>
          </div>
          <a
            href="https://github.com/Priya430136"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-brand-pink hover:underline"
          >
            @Priya430136
          </a>
        </div>
        <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto">
          {contributions.map((c, i) => (
            <div
              key={i}
              className={`size-3 rounded-sm ${colors[c]}`}
            />
          ))}
        </div>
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