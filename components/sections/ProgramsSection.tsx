"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Clock, BarChart2, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import gymData from "@/data/gym.json";

export function ProgramsSection() {
  const { programs } = gymData;

  return (
    <section id="programs" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-[#E50914]/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Our Programs"
          title="TRAIN LIKE A"
          titleAccent="CHAMPION"
          subtitle="World-class programs designed to push your limits and deliver real results"
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-14">
          {programs.map((program) => (
            <StaggerItem key={program.id}>
              <motion.div
                whileHover={{ y: -8, scale: 1.01, rotateX: 3, rotateY: -2 }}
                transition={{ duration: 0.3, type: "spring", stiffness: 180, damping: 18 }}
                className="group relative rounded-[1.6rem] overflow-hidden border border-white/10 bg-[#111] cursor-pointer h-full flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
                  {/* Category badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#E50914] text-white text-xs font-semibold rounded-sm tracking-wide">
                    {program.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-white mb-2">{program.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                    {program.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 mb-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {program.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <BarChart2 className="w-3.5 h-3.5" /> {program.level}
                    </span>
                  </div>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-2 text-[#E50914] text-sm font-semibold group/btn"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </motion.button>
                </div>

                {/* Hover border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-[#E50914] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
