"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import gymData from "@/data/gym.json";

export function GallerySection() {
  const { gallery } = gymData;
  const [lightbox, setLightbox] = useState<null | number>(null);

  const openLightbox = (id: number) => setLightbox(id);
  const closeLightbox = () => setLightbox(null);

  const navigateLightbox = (dir: 1 | -1) => {
    if (lightbox === null) return;
    const currentIndex = gallery.findIndex((g) => g.id === lightbox);
    const nextIndex = (currentIndex + dir + gallery.length) % gallery.length;
    setLightbox(gallery[nextIndex].id);
  };

  const activeItem = lightbox !== null ? gallery.find((g) => g.id === lightbox) : null;

  // Span class mapping for masonry-like grid
  const spanClass: Record<string, string> = {
    large: "col-span-2 row-span-2",
    medium: "col-span-2 row-span-1",
    small: "col-span-1 row-span-1",
  };

  return (
    <section id="gallery" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Gallery"
          title="THE MUSCLE HOUSE"
          titleAccent="EXPERIENCE"
          subtitle="A glimpse into the world-class environment where champions are forged"
        />

        {/* Masonry Grid */}
        <MotionWrapper className="mt-14">
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4">
            {gallery.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => openLightbox(item.id)}
                className={`relative rounded-[1.2rem] overflow-hidden cursor-pointer group border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.18)] ${spanClass[item.span]}`}
              >
                <Image
                  src={item.image}
                  alt={item.category}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-[#F5A623]/90 flex items-center justify-center">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white text-xs font-semibold tracking-widest uppercase bg-black/50 px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>
                {/* Category tag */}
                <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-bold text-white bg-[#F5A623] px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </MotionWrapper>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F5A623] transition-colors z-10"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
              className="absolute left-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F5A623] transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Image */}
            <motion.div
              key={lightbox}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl max-h-[80vh] w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={activeItem.image}
                alt={activeItem.category}
                fill
                className="object-contain"
                sizes="100vw"
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
                <span className="text-xs font-bold text-white bg-[#F5A623] px-3 py-1.5 rounded-full">
                  {activeItem.category}
                </span>
              </div>
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
              className="absolute right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F5A623] transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 mt-8">
              {gallery.map((item) => (
                <button
                  key={item.id}
                  onClick={(e) => { e.stopPropagation(); setLightbox(item.id); }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    item.id === lightbox ? "bg-[#F5A623] w-4" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
