"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import gymData from "@/data/gym.json";

export function FAQSection() {
  const { faqs } = gymData;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="section-padding bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#F5A623]/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="FAQ"
          title="FREQUENTLY ASKED"
          titleAccent="QUESTIONS"
          subtitle="Everything you need to know about MUSCLE HOUSE"
        />

        <div className="mt-14 max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <MotionWrapper key={i} delay={i * 0.05}>
              <div
                className={`glass rounded-xl border transition-all duration-300 overflow-hidden ${
                  openIndex === i
                    ? "border-[#F5A623]/40 bg-[#F5A623]/5"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between p-6 text-left group"
                  aria-expanded={openIndex === i}
                >
                  <span
                    className={`font-semibold text-base transition-colors ${
                      openIndex === i ? "text-white" : "text-gray-300 group-hover:text-white"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 0 : 0 }}
                    className={`flex-shrink-0 ml-4 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                      openIndex === i ? "bg-[#F5A623] text-white" : "bg-white/10 text-gray-400"
                    }`}
                  >
                    {openIndex === i ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                      <div className="px-6 pb-6">
                        <div className="h-px bg-white/10 mb-4" />
                        <p className="text-gray-400 leading-relaxed text-sm">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </MotionWrapper>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm mb-4">
            Still have questions? We&apos;re here to help.
          </p>
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 border border-[#F5A623]/40 text-[#F5A623] px-6 py-3 rounded-sm font-semibold text-sm hover:bg-[#F5A623]/10 transition-all"
          >
            Contact Us
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
