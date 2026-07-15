"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Dumbbell, Users, Clock, Shield, Zap, Trophy,
  Target, Star, Award
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem, MotionWrapper } from "@/components/ui/MotionWrapper";
import gymData from "@/data/gym.json";

const iconMap: Record<string, React.ElementType> = {
  Dumbbell, Users, Clock, Shield, Zap, Trophy, Target, Star, Award,
};

export function AboutSection() {
  const { about } = gymData;

  return (
    <section id="about" className="section-padding bg-[#0a0a0a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#F5A623]/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image */}
          <MotionWrapper direction="left">
            <div className="relative">
              <div className="relative h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src={about.image}
                  alt="About MUSCLE HOUSE"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 glass rounded-2xl p-6 border border-white/10"
              >
                <div className="text-4xl font-bold text-[#F5A623]" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  {gymData.gym.founded}
                </div>
                <div className="text-xs text-gray-400 tracking-widest uppercase mt-1">Est. Year</div>
              </motion.div>
              {/* Red accent line */}
              <div className="absolute -left-4 top-8 bottom-8 w-1 bg-gradient-to-b from-transparent via-[#F5A623] to-transparent rounded-full" />
            </div>
          </MotionWrapper>

          {/* Content */}
          <MotionWrapper direction="right">
            <div>
              <SectionHeader
                badge="About Us"
                title={about.heading.split(" ")[0]}
                titleAccent={about.heading.split(" ").slice(1).join(" ")}
                subtitle={about.subheading}
                centered={false}
              />
              <p className="text-gray-400 leading-relaxed mt-6 mb-6">
                {about.description}
              </p>
              <div className="glass rounded-xl p-5 border border-[#F5A623]/20 bg-[#F5A623]/5">
                <p className="text-sm text-gray-300 leading-relaxed italic">
                  &ldquo;{about.mission}&rdquo;
                </p>
              </div>
            </div>
          </MotionWrapper>
        </div>

        {/* Features Grid */}
        <SectionHeader
          badge="Why Choose Us"
          title="THE MUSCLE HOUSE"
          titleAccent="DIFFERENCE"
          subtitle="Everything you need to achieve extraordinary results"
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {about.features.map((feature) => {
            const Icon = iconMap[feature.icon] || Dumbbell;
            return (
              <StaggerItem key={feature.title}>
                <motion.div
                  whileHover={{ y: -5, borderColor: "rgba(245,166,35,0.4)" }}
                  className="glass rounded-xl p-6 border border-white/10 group cursor-default h-full"
                >
                  <div className="w-12 h-12 bg-[#F5A623]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#F5A623]/20 transition-colors">
                    <Icon className="w-6 h-6 text-[#F5A623]" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
