"use client";
import { useScroll, motion, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #E50914, #ff4444, #E50914)",
        boxShadow: "0 0 10px rgba(229,9,20,0.8), 0 0 20px rgba(229,9,20,0.4)",
      }}
    />
  );
}
