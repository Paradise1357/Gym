"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import gymData from "@/data/gym.json";

export function TransformationSection() {
  const { transformations } = gymData;

  return (
    <section
      id="transformations"
      className="section-padding bg-[#0d0d0d] relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F5A623]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Real Results"
          title="REAL"
          titleAccent="TRANSFORMATIONS"
          subtitle="Witness the power of dedication. Our members' journeys speak louder than words."
        />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
          {transformations.map((item) => (
            <StaggerItem key={item.id}>
              <motion.div
                whileHover={{ y: -6 }}
                className="glass rounded-2xl overflow-hidden border border-white/10 group"
              >
                {/* Before / After images */}
                <div className="grid grid-cols-2 h-56 relative">
                  <div className="relative overflow-hidden">
                    <Image
                      src={item.beforeImage}
                      alt={`${item.name} before`}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <span className="absolute bottom-2 left-2 text-xs font-bold tracking-widest text-white/80 uppercase bg-black/50 px-2 py-0.5 rounded">
                      Before
                    </span>
                  </div>
                  <div className="relative overflow-hidden">
                    <Image
                      src={item.afterImage}
                      alt={`${item.name} after`}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                    <span className="absolute bottom-2 right-2 text-xs font-bold tracking-widest text-white uppercase bg-[#F5A623]/80 px-2 py-0.5 rounded">
                      After
                    </span>
                  </div>
                  {/* Divider */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/30 -translate-x-1/2" />
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border-2 border-[#F5A623] z-10 flex items-center justify-center">
                    <div className="w-2 h-2 bg-[#F5A623] rounded-full" />
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="text-white font-bold text-lg">{item.name}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded">
                          {item.duration}
                        </span>
                        <span className="text-xs font-semibold text-[#F5A623]">
                          -{item.weightLost}
                        </span>
                      </div>
                    </div>
                    <Quote className="w-8 h-8 text-[#F5A623]/30" />
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed italic line-clamp-3">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-4">
            Ready to write your own success story?
          </p>
          <motion.a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-[#F5A623] text-white px-8 py-4 font-semibold tracking-wide rounded-sm hover:bg-[#f0a020] transition-colors shadow-xl shadow-[#F5A623]/30 text-sm"
          >
            Start Your Transformation
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
