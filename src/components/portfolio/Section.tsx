import { motion } from "motion/react";
import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs mb-5">
        <span className="size-1.5 rounded-full bg-gradient-brand" />
        <span className="text-muted-foreground font-mono uppercase tracking-widest">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl mx-auto text-muted-foreground text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative py-24 sm:py-32 px-6 mx-auto max-w-7xl ${className}`}
    >
      {children}
    </section>
  );
}