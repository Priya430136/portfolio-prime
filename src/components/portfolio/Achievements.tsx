import { motion } from "motion/react";
import { Section, SectionHeader } from "./Section";
import { Trophy, Medal, Star, Zap, BookOpen, Flag } from "lucide-react";

const items = [
  { icon: Trophy, title: "Winner · CodeStorm Hackathon", desc: "First place out of 200+ teams building an AI campus assistant." },
  { icon: Medal, title: "Top 1% on LeetCode", desc: "500+ problems solved with a 2100+ contest rating." },
  { icon: Star, title: "Google Cloud Certified", desc: "Associate Cloud Engineer certification." },
  { icon: Zap, title: "Smart India Hackathon Finalist", desc: "National finalist in software product track." },
  { icon: BookOpen, title: "Published Research", desc: "Co-authored paper on lightweight transformers (IEEE)." },
  { icon: Flag, title: "Open Source Maintainer", desc: "Maintaining a UI library with 1.2k+ GitHub stars." },
];

export function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeader
        eyebrow="Highlights"
        title={<>Wins worth <span className="text-gradient">celebrating</span></>}
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="glass rounded-2xl p-6 hover:shadow-glow transition-shadow"
          >
            <div className="size-11 rounded-xl bg-gradient-brand grid place-items-center shadow-glow mb-4">
              <it.icon size={18} className="text-white" />
            </div>
            <h3 className="font-display text-lg font-semibold">{it.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}