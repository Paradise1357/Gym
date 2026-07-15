"use client";
import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorGlow() {
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const rafRef = useRef<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 28, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 28, mass: 0.5 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
        if (!visible) setVisible(true);

        const target = e.target as HTMLElement;
        setIsHovering(
          target.tagName === "A" ||
          target.tagName === "BUTTON" ||
          !!target.closest("a") ||
          !!target.closest("button")
        );
      });
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [mouseX, mouseY, visible]);

  // Only show on non-touch devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      {/* Glow aura - single element, no trailing */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-screen"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
          willChange: "transform",
        }}
      >
        <motion.div
          animate={{
            width: isHovering ? 70 : 40,
            height: isHovering ? 70 : 40,
            backgroundColor: isHovering ? "rgba(255,255,255,0.15)" : "rgba(245,166,35,0.18)",
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="rounded-full blur-[10px]"
        />
        <motion.div
          animate={{
            width: isHovering ? 12 : 6,
            height: isHovering ? 12 : 6,
            backgroundColor: isHovering ? "#fff" : "#F5A623",
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        />
      </motion.div>
    </>
  );
}