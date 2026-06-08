import { motion } from "motion/react";
import { Section, SectionHeader } from "./Section";
import { Award, BadgeCheck, GraduationCap, Trophy, Medal, Star } from "lucide-react";

const items = [
  { icon: BadgeCheck, title: "Certification Title", desc: "Issuing organization · Year — short description of the credential." },
  { icon: Award, title: "Certification Title", desc: "Issuing organization · Year — short description of the credential." },
  { icon: GraduationCap, title: "Course / Specialization", desc: "Platform · Year — key skills covered in this program." },
  { icon: Trophy, title: "Achievement Title", desc: "Recognition or competition result with a brief context line." },
  { icon: Medal, title: "Achievement Title", desc: "Recognition or competition result with a brief context line." },
  { icon: Star, title: "Achievement Title", desc: "Recognition or competition result with a brief context line." },
];

export function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeader
        eyebrow="Credentials"
        title={<>Certifications & <span className="text-gradient">Achievements</span></>}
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