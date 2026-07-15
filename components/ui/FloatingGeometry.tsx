"use client";
import { motion } from "framer-motion";

interface Shape {
  id: number;
  size: number;
  x: string;
  y: string;
  delay: number;
  duration: number;
  rotate: number;
  opacity: number;
  type: "circle" | "square" | "triangle" | "ring";
}

// Reduced to 5 shapes, removed continuous rotation (GPU-heavy)
const shapes: Shape[] = [
  { id: 1, size: 6, x: "8%", y: "20%", delay: 0, duration: 8, rotate: 45, opacity: 0.15, type: "square" },
  { id: 2, size: 4, x: "88%", y: "15%", delay: 1, duration: 10, rotate: 0, opacity: 0.12, type: "circle" },
  { id: 3, size: 8, x: "15%", y: "65%", delay: 2, duration: 12, rotate: 30, opacity: 0.08, type: "ring" },
  { id: 4, size: 5, x: "55%", y: "10%", delay: 3, duration: 11, rotate: 15, opacity: 0.1, type: "triangle" },
  { id: 5, size: 4, x: "30%", y: "85%", delay: 2.5, duration: 9, rotate: 75, opacity: 0.14, type: "square" },
];

function Shape({ shape }: { shape: Shape }) {
  const px = shape.size * 4;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: shape.x, top: shape.y, willChange: "transform" }}
      animate={{
        y: [0, -16, 0],
        opacity: [shape.opacity, shape.opacity * 1.4, shape.opacity],
      }}
      transition={{
        duration: shape.duration,
        delay: shape.delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {shape.type === "circle" && (
        <div
          className="rounded-full bg-[#F5A623]"
          style={{ width: px, height: px, transform: `rotate(${shape.rotate}deg)` }}
        />
      )}
      {shape.type === "square" && (
        <div
          className="bg-[#F5A623]/60"
          style={{ width: px, height: px, transform: `rotate(${shape.rotate}deg)` }}
        />
      )}
      {shape.type === "ring" && (
        <div
          className="rounded-full border border-[#F5A623]/40"
          style={{ width: px * 2.5, height: px * 2.5, transform: `rotate(${shape.rotate}deg)` }}
        />
      )}
      {shape.type === "triangle" && (
        <div
          style={{
            width: 0,
            height: 0,
            borderLeft: `${px / 2}px solid transparent`,
            borderRight: `${px / 2}px solid transparent`,
            borderBottom: `${px}px solid rgba(245,166,35,0.4)`,
            transform: `rotate(${shape.rotate}deg)`,
          }}
        />
      )}
    </motion.div>
  );
}

export function FloatingGeometry() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {shapes.map((shape) => (
        <Shape key={shape.id} shape={shape} />
      ))}
    </div>
  );
}