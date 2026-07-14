"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import gymData from "@/data/gym.json";

// Map class names to colors
const classColors: Record<string, string> = {
  "Weight Training": "bg-red-500/20 text-red-400 border-red-500/30",
  "Cardio Blast": "bg-orange-500/20 text-orange-400 border-orange-500/30",
  CrossFit: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  "Power Yoga": "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Zumba: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  Functional: "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

const dayKeys = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;

export function ScheduleSection() {
  const { schedule } = gymData;
  const [activeDay, setActiveDay] = useState(0);

  return (
    <section id="schedule" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-[#E50914]/4 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Weekly Schedule"
          title="CLASS"
          titleAccent="TIMETABLE"
          subtitle="Plan your week with our comprehensive class schedule"
        />

        {/* Desktop: full table */}
        <MotionWrapper className="mt-14 hidden lg:block">
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full">
              <thead>
                <tr className="bg-white/5">
                  <th className="py-4 px-5 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-28">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Time
                    </div>
                  </th>
                  {schedule.days.map((day) => (
                    <th
                      key={day}
                      className="py-4 px-3 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider"
                    >
                      {day.slice(0, 3)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {schedule.classes.map((row, i) => (
                  <tr
                    key={row.time}
                    className={`border-t border-white/5 ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}
                  >
                    <td className="py-3 px-5 text-sm font-medium text-gray-400">{row.time}</td>
                    {dayKeys.map((day) => {
                      const cls = row[day];
                      const colorClass = cls ? classColors[cls] || "bg-white/10 text-gray-300 border-white/20" : "";
                      return (
                        <td key={day} className="py-3 px-2 text-center">
                          {cls ? (
                            <span
                              className={`inline-block text-xs font-medium px-2.5 py-1.5 rounded-md border ${colorClass} whitespace-nowrap`}
                            >
                              {cls}
                            </span>
                          ) : (
                            <span className="text-gray-700 text-xs">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </MotionWrapper>

        {/* Mobile: day tabs */}
        <div className="mt-14 lg:hidden">
          {/* Day selector */}
          <div className="flex overflow-x-auto gap-2 pb-2 mb-6 scrollbar-none">
            {schedule.days.map((day, i) => (
              <button
                key={day}
                onClick={() => setActiveDay(i)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeDay === i
                    ? "bg-[#E50914] text-white"
                    : "bg-white/5 text-gray-400 hover:text-white"
                }`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>

          {/* Classes for selected day */}
          <motion.div
            key={activeDay}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            {schedule.classes.map((row) => {
              const dayKey = dayKeys[activeDay];
              const cls = row[dayKey];
              if (!cls) return null;
              const colorClass = classColors[cls] || "bg-white/10 text-gray-300 border-white/20";
              return (
                <div
                  key={row.time}
                  className="glass rounded-xl p-4 border border-white/10 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-400 font-medium">{row.time}</span>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-md border ${colorClass}`}>
                    {cls}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Legend */}
        <MotionWrapper className="mt-8 flex flex-wrap justify-center gap-3">
          {Object.entries(classColors).map(([name, color]) => (
            <div key={name} className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-sm border ${color}`} />
              <span className="text-xs text-gray-500">{name}</span>
            </div>
          ))}
        </MotionWrapper>
      </div>
    </section>
  );
}
