import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-0.5 origin-left bg-gradient-brand z-[60]"
      style={{ scaleX }}
    />
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 size-12 rounded-full bg-gradient-brand text-white shadow-glow hover:scale-110 transition-transform grid place-items-center"
      aria-label="Back to top"
    >
      <ArrowUp size={18} />
    </motion.button>
  );
}

export function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setHidden(false);
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  if (hidden) return null;
  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[70] size-8 rounded-full border border-primary/60 mix-blend-difference"
        animate={{ x: pos.x - 16, y: pos.y - 16 }}
        transition={{ type: "spring", stiffness: 250, damping: 25, mass: 0.4 }}
      />
      <motion.div
        className="pointer-events-none fixed z-[70] size-2 rounded-full bg-gradient-brand"
        animate={{ x: pos.x - 4, y: pos.y - 4 }}
        transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.2 }}
      />
    </>
  );
}