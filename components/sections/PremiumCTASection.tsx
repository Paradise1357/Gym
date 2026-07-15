"use client";
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import gymData from "@/data/gym.json";

export function PremiumCTASection() {
  const { gym } = gymData;

  return (
    <section className="relative py-24 overflow-hidden bg-[#0a0a0a]">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[300px] bg-[#F5A623]/10 rounded-full blur-[120px]" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/8 backdrop-blur-md mb-6"
        >
          <Zap className="w-3.5 h-3.5 text-[#F5A623] fill-[#F5A623]" />
          <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-[#F5A623]">
            Limited Time Offer
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[clamp(2.5rem,7vw,5rem)] font-bold leading-none mb-6"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          <span className="text-white">START YOUR </span>
          <span
            style={{
              WebkitTextStroke: "2px #F5A623",
              color: "transparent",
              textShadow: "0 0 40px rgba(245,166,35,0.3)",
            }}
          >
            JOURNEY TODAY
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 text-lg max-w-xl mx-auto mb-10"
        >
          Join {gym.name} and transform your life. First month free — no commitment required.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center gap-3 bg-[#F5A623] text-white px-10 py-4 font-bold tracking-wider text-sm rounded-sm shadow-xl shadow-[#F5A623]/30 hover:bg-[#f0a020] transition-colors"
          >
            CLAIM FREE MONTH
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 border border-white/20 text-white px-10 py-4 font-bold tracking-wider text-sm rounded-sm hover:border-white/40 hover:bg-white/5 transition-all"
          >
            TALK TO US
          </motion.a>
        </motion.div>

        {/* Trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-gray-600 text-xs mt-8 tracking-widest uppercase"
        >
          No contracts · Cancel anytime · 3-day free trial
        </motion.p>
      </div>
    </section>
  );
}
