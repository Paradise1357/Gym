"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        return prev + Math.random() * 18 + 4;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Animated radial burst */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{ scale: [0.8, 1.6, 0.8], opacity: [0.15, 0.03, 0.15] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-[600px] h-[600px] rounded-full bg-[#F5A623] blur-[120px]"
            />
          </div>

          {/* Grid lines */}
          <div className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(rgba(245,166,35,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.04) 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            {/* Icon ring */}
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 rounded-full border-2 border-dashed border-[#F5A623]/30"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-16 h-16 rounded-full overflow-hidden shadow-2xl shadow-[#F5A623]/40"
                >
                  <Image src="/logo.png" alt="Muscle House Fitness Club" width={64} height={64} className="w-full h-full object-cover" />
                </motion.div>
              </div>
            </div>

            {/* Name */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 60 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
                className="text-5xl font-bold tracking-[0.3em] text-white"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                MUSCLE HOUSE
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xs tracking-[0.4em] text-gray-500 uppercase"
            >
              Fitness Club
            </motion.p>

            {/* Progress bar */}
            <div className="w-48 h-px bg-white/10 relative overflow-hidden mt-4">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#F5A623] to-[#f0a020]"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            <motion.span
              className="text-xs text-gray-600 tabular-nums"
              key={Math.floor(progress)}
            >
              {Math.min(Math.floor(progress), 100)}%
            </motion.span>
          </motion.div>

          {/* Corner accents */}
          <div className="absolute top-6 left-6 w-8 h-8 border-l-2 border-t-2 border-[#F5A623]/40" />
          <div className="absolute top-6 right-6 w-8 h-8 border-r-2 border-t-2 border-[#F5A623]/40" />
          <div className="absolute bottom-6 left-6 w-8 h-8 border-l-2 border-b-2 border-[#F5A623]/40" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-r-2 border-b-2 border-[#F5A623]/40" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
