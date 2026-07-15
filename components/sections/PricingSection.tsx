"use client";
import { motion } from "framer-motion";
import { Check, X, Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import gymData from "@/data/gym.json";

export function PricingSection() {
  const { pricing } = gymData;

  return (
    <section id="pricing" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-[#F5A623]/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Membership Plans"
          title="INVEST IN YOUR"
          titleAccent="BEST SELF"
          subtitle="Flexible plans designed to fit your lifestyle and goals"
        />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14 max-w-5xl mx-auto">
          {pricing.map((plan) => (
            <StaggerItem key={plan.id}>
              <motion.div
                whileHover={{ y: -10, rotateX: 2, rotateY: -2, scale: 1.01, boxShadow: "0 20px 60px rgba(245,166,35,0.2)" }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                className={`relative rounded-[1.7rem] p-8 border flex flex-col h-full overflow-hidden ${
                  plan.highlighted
                    ? "bg-gradient-to-b from-[#F5A623]/10 to-[#F5A623]/5 border-[#F5A623]/50 shadow-2xl shadow-[#F5A623]/20"
                    : "glass border-white/10"
                }`}
              >
                {/* Popular badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 bg-[#F5A623] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-[#F5A623]/30">
                      <Zap className="w-3 h-3 fill-white" /> {plan.badge}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-transparent" />

                {/* Plan name */}
                <div className="mb-6">
                  <h3
                    className="text-2xl font-bold text-white mb-1"
                    style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.1em" }}
                  >
                    {plan.name}
                  </h3>
                  <p className="text-gray-400 text-sm">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-end gap-1">
                    <span className="text-gray-400 text-lg">₹</span>
                    <span
                      className={`text-6xl font-bold leading-none ${plan.highlighted ? "text-[#F5A623]" : "text-white"}`}
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {plan.price}
                    </span>
                    <span className="text-gray-400 text-sm mb-2">/{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature.text} className="flex items-center gap-3">
                      {feature.included ? (
                        <div className="w-5 h-5 rounded-full bg-[#F5A623]/20 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-[#F5A623]" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                          <X className="w-3 h-3 text-gray-600" />
                        </div>
                      )}
                      <span className={`text-sm ${feature.included ? "text-gray-300" : "text-gray-600"}`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`w-full py-3.5 rounded-sm font-semibold text-sm tracking-wide transition-all ${
                    plan.highlighted
                      ? "bg-[#F5A623] text-white hover:bg-[#f0a020] shadow-lg shadow-[#F5A623]/30"
                      : "border border-white/20 text-white hover:border-[#F5A623] hover:text-[#F5A623]"
                  }`}
                >
                  Get Started
                </motion.button>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          All plans include a 3-day free trial. No contracts. Cancel anytime.
        </motion.p>
      </div>
    </section>
  );
}
