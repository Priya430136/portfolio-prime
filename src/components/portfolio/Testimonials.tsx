import { motion } from "motion/react";
import { Section, SectionHeader } from "./Section";
import { Quote } from "lucide-react";

const items = [
  {
    quote: "Alex ships at a pace that's hard to believe — and the quality somehow keeps going up. A rare combination.",
    name: "Priya Shah",
    role: "Engineering Manager, Vertex Labs",
  },
  {
    quote: "One of the most thoughtful engineers I've worked with. He sweats the details others skip, and users feel it.",
    name: "Marcus Lee",
    role: "Product Lead, Nimbus Cloud",
  },
  {
    quote: "Took a vague brief and turned it into a polished product in two weeks. Strong design instincts, strong code.",
    name: "Dr. Anika Rao",
    role: "Research Mentor",
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeader
        eyebrow="Kind words"
        title={<>What others <span className="text-gradient">say</span></>}
      />
      <div className="grid md:grid-cols-3 gap-5">
        {items.map((t, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="glass rounded-2xl p-7 hover:shadow-glow transition-shadow flex flex-col"
          >
            <Quote className="text-brand-pink mb-4" size={22} />
            <blockquote className="text-foreground/90 leading-relaxed flex-1">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-6 pt-5 border-t border-white/10">
              <div className="font-display font-semibold">{t.name}</div>
              <div className="text-sm text-muted-foreground">{t.role}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}