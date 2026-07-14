"use client";
import { motion } from "framer-motion";
import { Dumbbell, Zap, Award, Shield, Star, Trophy } from "lucide-react";

const partners = [
  { name: "Nike Training", icon: Zap },
  { name: "Technogym", icon: Dumbbell },
  { name: "Life Fitness", icon: Award },
  { name: "Precor", icon: Shield },
  { name: "Matrix", icon: Star },
  { name: "Hammer Strength", icon: Trophy },
  { name: "Concept2", icon: Zap },
  { name: "Rogue Fitness", icon: Dumbbell },
  { name: "Eleiko", icon: Award },
  { name: "TRX Systems", icon: Shield },
];

function MarqueeRow({ reverse = false, speed = 25 }: { reverse?: boolean; speed?: number }) {
  const items = [...partners, ...partners];

  return (
    <div className="flex overflow-hidden">
      <motion.div
        className="flex gap-0 flex-shrink-0"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ width: "max-content" }}
      >
        {items.map((partner, i) => {
          const Icon = partner.icon;
          return (
            <div
              key={i}
              className="flex items-center gap-3 px-8 py-4 mx-2 rounded-xl border border-white/5 bg-white/[0.02] hover:border-[#E50914]/20 hover:bg-[#E50914]/5 transition-all duration-300 group flex-shrink-0"
            >
              <Icon className="w-4 h-4 text-[#E50914]/60 group-hover:text-[#E50914] transition-colors" />
              <span className="text-sm font-semibold text-gray-500 group-hover:text-gray-300 tracking-wider uppercase transition-colors whitespace-nowrap">
                {partner.name}
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export function Marquee() {
  return (
    <section className="py-12 bg-[#080808] border-y border-white/5 relative overflow-hidden">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

      <div className="mb-2">
        <MarqueeRow speed={28} />
      </div>
      <MarqueeRow reverse speed={22} />
    </section>
  );
}
