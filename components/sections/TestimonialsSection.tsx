"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import gymData from "@/data/gym.json";

export function TestimonialsSection() {
  const { testimonials } = gymData;
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const navigate = useCallback(
    (dir: 1 | -1) => {
      setDirection(dir);
      setCurrent((prev) => (prev + dir + testimonials.length) % testimonials.length);
    },
    [testimonials.length]
  );

  useEffect(() => {
    const timer = setInterval(() => navigate(1), 5000);
    return () => clearInterval(timer);
  }, [navigate]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.95,
    }),
  };

  const active = testimonials[current];

  return (
    <section id="testimonials" className="section-padding bg-[#0a0a0a] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#F5A623]/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Testimonials"
          title="WHAT OUR"
          titleAccent="MEMBERS SAY"
          subtitle="Real stories from real people who transformed their lives at MUSCLE HOUSE"
        />

        <div className="mt-14 max-w-4xl mx-auto">
          {/* Main testimonial */}
          <MotionWrapper>
            <div className="relative glass rounded-[2rem] p-8 md:p-12 border border-white/10 overflow-hidden min-h-[320px]">
              {/* Red accent top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#F5A623] to-transparent" />

              {/* Quote icon */}
              <Quote className="absolute top-8 right-8 w-16 h-16 text-[#F5A623]/10" />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: active.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-[#F5A623] fill-[#F5A623]"
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <blockquote className="text-white text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
                    &ldquo;{active.text}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#F5A623]/40 flex-shrink-0">
                      <Image
                        src={active.image}
                        alt={active.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-white">{active.name}</div>
                      <div className="text-sm text-gray-400">{active.role}</div>
                      <div className="text-xs text-[#F5A623] mt-0.5">{active.duration}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </MotionWrapper>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? "w-8 h-2 bg-[#F5A623]"
                      : "w-2 h-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrow buttons */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate(-1)}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#F5A623] hover:text-[#F5A623] transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate(1)}
                className="w-10 h-10 rounded-full bg-[#F5A623] flex items-center justify-center text-white hover:bg-[#f0a020] transition-colors"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Thumbnail strip */}
          <div className="flex justify-center gap-4 mt-8">
            {testimonials.map((t, i) => (
              <motion.button
                key={t.id}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-300 flex-shrink-0 ${
                  i === current
                    ? "border-[#F5A623] opacity-100 scale-110"
                    : "border-transparent opacity-40 hover:opacity-70"
                }`}
              >
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
