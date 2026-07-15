"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Link, Share2, AtSign } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import gymData from "@/data/gym.json";

export function TrainersSection() {
  const { trainers } = gymData;

  return (
    <section id="trainers" className="section-padding bg-[#0a0a0a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Our Trainers"
          title="MEET THE"
          titleAccent="EXPERTS"
          subtitle="World-class certified trainers dedicated to your transformation"
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {trainers.map((trainer) => (
            <StaggerItem key={trainer.id}>
              <motion.div
                whileHover={{ y: -8, scale: 1.01, rotateX: 2, rotateY: -2 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                className="group relative rounded-[1.6rem] overflow-hidden border border-white/10 bg-[#111] cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
              >
                {/* Photo */}
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/20 to-transparent" />

                  {/* Social icons overlay */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40"
                  >
                    {[
                      { icon: AtSign, href: trainer.social.instagram, label: "Instagram" },
                      { icon: Share2, href: trainer.social.twitter, label: "Twitter" },
                      { icon: Link, href: trainer.social.linkedin, label: "LinkedIn" },
                    ].map(({ icon: Icon, href, label }) => (
                      <motion.a
                        key={label}
                        href={href}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-10 h-10 bg-[#F5A623] rounded-full flex items-center justify-center text-white hover:bg-[#f0a020] transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Icon className="w-4 h-4" />
                      </motion.a>
                    ))}
                  </motion.div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white">{trainer.name}</h3>
                  <p className="text-[#F5A623] text-sm font-medium mt-0.5">{trainer.specialty}</p>
                  <p className="text-gray-400 text-xs mt-2 line-clamp-2">{trainer.bio}</p>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                    <span className="text-xs text-gray-500">{trainer.experience} exp.</span>
                    <div className="flex gap-1">
                      {trainer.certifications.map((cert) => (
                        <span key={cert} className="text-xs px-2 py-0.5 bg-[#F5A623]/10 text-[#F5A623] rounded-sm font-medium">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hover border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-[#F5A623] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
