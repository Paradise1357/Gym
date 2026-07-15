"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import { useCounter } from "@/hooks/useCounter";
import { FloatingGeometry } from "@/components/ui/FloatingGeometry";
import gymData from "@/data/gym.json";

function StatCounter({ value, label, suffix }: { value: string; label: string; suffix: string }) {
  const numVal = parseInt(value.replace(/\D/g, ""));
  const { count, ref } = useCounter(numVal, 2000);
  return (
    <div ref={ref} className="text-center group">
      <div
        className="text-3xl md:text-4xl font-bold text-white group-hover:text-[#F5A623] transition-colors duration-300"
        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
      >
        <span className="text-[#F5A623]">{count}</span>
        <span className="text-white/80">{suffix}</span>
      </div>
      <div className="text-[10px] text-gray-500 mt-1 tracking-[0.25em] uppercase font-medium">{label}</div>
    </div>
  );
}

export function HeroSection() {
  const { hero, gym } = gymData;
  const containerRef = useRef<HTMLElement>(null);

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Static Background */}
      <div className="absolute inset-0">
        <Image
          src={hero.backgroundImage}
          alt="Gym background"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-transparent" />
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 70% 60% at 20% 50%, rgba(245,166,35,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Ambient orbs - reduced to 2, slower, GPU only */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -right-32 w-[400px] h-[400px] bg-[#F5A623] rounded-full blur-[120px]"
          style={{ willChange: "opacity" }}
        />
        <motion.div
          animate={{ opacity: [0.05, 0.12, 0.05] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-[#F5A623] rounded-full blur-[120px]"
          style={{ willChange: "opacity" }}
        />
      </div>

      {/* Floating geometry */}
      <FloatingGeometry />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-36">
        <div className="max-w-5xl">
          {/* Premium badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-3 mb-8"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/8 backdrop-blur-md">
              <motion.span
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-[#F5A623] rounded-full"
                style={{ willChange: "transform, opacity" }}
              />
              <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-[#F5A623]">
                {gym.tagline}
              </span>
            </div>
            <div className="h-px w-16 bg-gradient-to-r from-[#F5A623]/60 to-transparent" />
            <span className="text-xs text-gray-500 tracking-widest">EST. {gymData.gym.founded}</span>
          </motion.div>

          {/* Hero heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="leading-none mb-8"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-[clamp(4rem,12vw,11rem)] text-white tracking-tight leading-none">
              {hero.heading}
            </span>
            <span
              className="block text-[clamp(4rem,12vw,11rem)] tracking-tight leading-none"
              style={{
                WebkitTextStroke: "2px #F5A623",
                color: "transparent",
                textShadow: "0 0 60px rgba(245,166,35,0.4)",
              }}
            >
              {hero.headingAccent}
            </span>
          </motion.h1>

          {/* Sub content row */}
          <div className="flex flex-col lg:flex-row lg:items-end gap-10 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="max-w-md"
            >
              <p className="text-gray-300/80 text-lg leading-relaxed mb-8">
                {hero.subheading}
              </p>

              <div className="flex flex-wrap gap-4">
                <motion.a
                  href="#pricing"
                  onClick={(e) => { e.preventDefault(); document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="group relative inline-flex items-center gap-3 bg-[#F5A623] text-white px-8 py-4 font-bold tracking-wider text-sm overflow-hidden rounded-sm"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "200%" }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10">JOIN NOW</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                </motion.a>

                <motion.a
                  href="#programs"
                  onClick={(e) => { e.preventDefault(); document.querySelector("#programs")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="group inline-flex items-center gap-3 border border-white/20 text-white px-8 py-4 font-bold tracking-wider text-sm rounded-sm hover:border-white/40 hover:bg-white/5 transition-all"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <div className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[#F5A623] group-hover:bg-[#F5A623]/10 transition-all">
                    <Play className="w-3 h-3 fill-white ml-0.5" />
                  </div>
                  FREE TRIAL
                </motion.a>
              </div>
            </motion.div>

            {/* Stats cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-4"
            >
              {hero.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass rounded-xl p-4 border border-white/8 backdrop-blur-xl cursor-default"
                >
                  <StatCounter value={stat.value} label={stat.label} suffix={stat.suffix} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-pointer z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        onClick={scrollToAbout}
      >
        <span className="text-[10px] tracking-[0.4em] uppercase text-gray-500">Discover</span>
        <div className="relative w-5 h-8 border border-white/20 rounded-full flex justify-center overflow-hidden">
          <motion.div
            animate={{ y: [0, 14, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1.5 bg-[#F5A623] rounded-full mt-1.5"
            style={{ willChange: "transform, opacity" }}
          />
        </div>
        <ChevronDown className="w-4 h-4 text-gray-600" />
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
    </section>
  );
}