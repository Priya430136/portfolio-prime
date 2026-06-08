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

const contributions = Array.from({ length: 7 * 26 }).map((_, i) => {
  const seed = (i * 37 + 11) % 100;
  const level = seed < 50 ? 0 : seed < 70 ? 1 : seed < 85 ? 2 : seed < 95 ? 3 : 4;
  return level;
});

const colors = ["rgba(255,255,255,0.04)", "rgba(99,102,241,0.25)", "rgba(99,102,241,0.5)", "rgba(139,92,246,0.7)", "rgba(236,72,153,0.9)"];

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
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
              GitHub contributions
            </div>
            <div className="font-display text-xl font-semibold mt-1">
              1,284 commits in the last year
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
            less
            {colors.map((c, i) => (
              <span key={i} className="size-3 rounded-sm" style={{ background: c }} />
            ))}
            more
          </div>
        </div>
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: "repeat(26, minmax(0, 1fr))" }}
        >
          {contributions.map((lvl, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: (i % 30) * 0.01 }}
              className="aspect-square rounded-[3px]"
              style={{ background: colors[lvl] }}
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