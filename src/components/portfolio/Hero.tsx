import { motion } from "motion/react";
import { ArrowRight, Download, Github, Linkedin, Sparkles } from "lucide-react";
import { SiReact, SiTypescript, SiNodedotjs, SiPython, SiPostgresql, SiTailwindcss } from "react-icons/si";

const floatingIcons = [
  { Icon: SiReact, x: "8%", y: "20%", delay: 0, color: "#61DAFB" },
  { Icon: SiTypescript, x: "85%", y: "18%", delay: 0.4, color: "#3178C6" },
  { Icon: SiNodedotjs, x: "12%", y: "78%", delay: 0.8, color: "#83CD29" },
  { Icon: SiPython, x: "88%", y: "72%", delay: 1.2, color: "#FFD43B" },
  { Icon: SiPostgresql, x: "78%", y: "45%", delay: 1.6, color: "#4169E1" },
  { Icon: SiTailwindcss, x: "5%", y: "50%", delay: 2.0, color: "#38BDF8" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-dvh flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute size-1 rounded-full bg-white/40"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 31) % 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.7, 0.1],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 4 + (i % 5),
              repeat: Infinity,
              delay: (i % 10) * 0.3,
            }}
          />
        ))}
      </div>

      {/* Floating tech icons */}
      {floatingIcons.map(({ Icon, x, y, delay, color }, i) => (
        <motion.div
          key={i}
          className="absolute hidden md:block"
          style={{ left: x, top: y, color }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={{ delay, duration: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay }}
            className="glass rounded-2xl p-4 shadow-glow"
          >
            <Icon size={28} />
          </motion.div>
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs mb-8"
        >
          <Sparkles size={14} className="text-brand-pink" />
          <span className="text-muted-foreground">Available for new opportunities</span>
          <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-7xl md:text-8xl font-bold leading-[1.05] tracking-tight"
        >
          Hi, I'm{" "}
            <span className="text-gradient animate-gradient bg-gradient-brand bg-clip-text">
              Priya
            </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 text-xl sm:text-2xl md:text-3xl font-display text-muted-foreground"
        >
          Full-Stack Developer · Problem Solver
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground/80"
        >
          Building modern web applications with React, Node.js, and PostgreSQL while
          continuously expanding my expertise in software development and problem solving.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-brand text-white font-medium shadow-glow hover:shadow-glow-pink hover:scale-105 transition-all"
          >
            View Projects
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass-strong text-foreground font-medium hover:bg-white/10 transition-colors"
          >
            <Download size={18} />
            Download Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 flex justify-center gap-3"
        >
          {[Github, Linkedin].map((Icon, i) => (
            <a
              key={i}
              href={i === 0 ? "https://github.com/Priya430136" : "https://linkedin.com/in/priya-sehrawat-310a18289"}
              className="size-11 grid place-items-center rounded-full glass hover:scale-110 hover:shadow-glow transition-all text-muted-foreground hover:text-foreground"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-1 h-2 rounded-full bg-white/60"
          />
        </div>
      </motion.div>
    </section>
  );
}