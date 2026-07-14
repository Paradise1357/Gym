"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, RefreshCw } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { calculateBMI, getBMICategory } from "@/lib/utils";

export function BMICalculator() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [result, setResult] = useState<null | { bmi: number; category: string; color: string; description: string }>(null);

  const handleCalculate = () => {
    let weightKg = parseFloat(weight);
    let heightCm: number;

    if (unit === "imperial") {
      weightKg = parseFloat(weight) * 0.453592;
      heightCm = (parseFloat(heightFt) * 12 + parseFloat(heightIn || "0")) * 2.54;
    } else {
      heightCm = parseFloat(height);
    }

    if (!weightKg || !heightCm || isNaN(weightKg) || isNaN(heightCm)) return;

    const bmi = calculateBMI(weightKg, heightCm);
    const category = getBMICategory(bmi);
    setResult({ bmi: Math.round(bmi * 10) / 10, ...category });
  };

  const handleReset = () => {
    setWeight(""); setHeight(""); setHeightFt(""); setHeightIn(""); setResult(null);
  };

  const getBMIPercent = (bmi: number) => Math.min(Math.max(((bmi - 10) / 30) * 100, 0), 100);

  return (
    <section id="bmi" className="section-padding bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#E50914]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Health Check"
          title="BMI"
          titleAccent="CALCULATOR"
          subtitle="Calculate your Body Mass Index and get personalized fitness recommendations"
        />

        <div className="mt-14 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Calculator Form */}
            <MotionWrapper direction="left">
              <div className="glass rounded-2xl p-8 border border-white/10">
                {/* Unit Toggle */}
                <div className="flex items-center gap-0 p-1 bg-white/5 rounded-lg mb-6 w-fit">
                  {(["metric", "imperial"] as const).map((u) => (
                    <button
                      key={u}
                      onClick={() => { setUnit(u); handleReset(); }}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all capitalize ${
                        unit === u
                          ? "bg-[#E50914] text-white shadow-lg"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>

                {/* Inputs */}
                <div className="space-y-5">
                  {/* Weight */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Weight ({unit === "metric" ? "kg" : "lbs"})
                    </label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder={unit === "metric" ? "e.g. 70" : "e.g. 154"}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#E50914]/50 focus:ring-1 focus:ring-[#E50914]/30 transition-all"
                    />
                  </div>

                  {/* Height */}
                  {unit === "metric" ? (
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Height (cm)
                      </label>
                      <input
                        type="number"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder="e.g. 175"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#E50914]/50 focus:ring-1 focus:ring-[#E50914]/30 transition-all"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Height (ft / in)
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="number"
                          value={heightFt}
                          onChange={(e) => setHeightFt(e.target.value)}
                          placeholder="ft"
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#E50914]/50 focus:ring-1 focus:ring-[#E50914]/30 transition-all"
                        />
                        <input
                          type="number"
                          value={heightIn}
                          onChange={(e) => setHeightIn(e.target.value)}
                          placeholder="in"
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#E50914]/50 focus:ring-1 focus:ring-[#E50914]/30 transition-all"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-6">
                  <motion.button
                    onClick={handleCalculate}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#E50914] text-white py-3.5 rounded-lg font-semibold text-sm tracking-wide hover:bg-[#ff1a1a] transition-colors shadow-lg shadow-[#E50914]/20"
                  >
                    <Calculator className="w-4 h-4" />
                    Calculate BMI
                  </motion.button>
                  <motion.button
                    onClick={handleReset}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-4 py-3.5 border border-white/10 text-gray-400 rounded-lg hover:border-white/20 hover:text-white transition-all"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </MotionWrapper>

            {/* Result Panel */}
            <MotionWrapper direction="right">
              <div className="glass rounded-2xl p-8 border border-white/10 flex flex-col justify-between h-full min-h-[320px]">
                <AnimatePresence mode="wait">
                  {result ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="flex flex-col h-full"
                    >
                      <h3 className="text-gray-400 text-sm font-medium mb-2">Your BMI Score</h3>
                      <div
                        className="text-7xl font-bold mb-2"
                        style={{ color: result.color, fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {result.bmi}
                      </div>
                      <div
                        className="text-xl font-bold mb-4"
                        style={{ color: result.color }}
                      >
                        {result.category}
                      </div>

                      {/* BMI Bar */}
                      <div className="mb-4">
                        <div className="h-3 rounded-full bg-white/10 relative overflow-hidden">
                          <div
                            className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000"
                            style={{
                              width: `${getBMIPercent(result.bmi)}%`,
                              background: `linear-gradient(90deg, #3b82f6, #22c55e, #f59e0b, #E50914)`,
                            }}
                          />
                          <motion.div
                            initial={{ left: "0%" }}
                            animate={{ left: `${getBMIPercent(result.bmi)}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white shadow-lg border-2"
                            style={{ borderColor: result.color }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-gray-600 mt-1">
                          <span>Underweight</span>
                          <span>Normal</span>
                          <span>Overweight</span>
                          <span>Obese</span>
                        </div>
                      </div>

                      <p className="text-gray-400 text-sm leading-relaxed mb-6">{result.description}</p>

                      <motion.a
                        href="#pricing"
                        onClick={(e) => {
                          e.preventDefault();
                          document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center justify-center gap-2 border border-[#E50914]/40 text-[#E50914] py-3 rounded-lg font-semibold text-sm hover:bg-[#E50914]/10 transition-all mt-auto"
                      >
                        Get a Personalized Plan
                      </motion.a>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center h-full text-center py-8"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#E50914]/10 flex items-center justify-center mb-4">
                        <Calculator className="w-8 h-8 text-[#E50914]/50" />
                      </div>
                      <p className="text-gray-500 text-sm">
                        Enter your details and calculate your BMI to see personalized insights.
                      </p>

                      {/* Scale Reference */}
                      <div className="w-full mt-8 space-y-2">
                        {[
                          { label: "Underweight", range: "< 18.5", color: "#3b82f6" },
                          { label: "Normal Weight", range: "18.5 – 24.9", color: "#22c55e" },
                          { label: "Overweight", range: "25 – 29.9", color: "#f59e0b" },
                          { label: "Obese", range: "≥ 30", color: "#E50914" },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                              <span className="text-gray-400">{item.label}</span>
                            </div>
                            <span className="text-gray-600">{item.range}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}
