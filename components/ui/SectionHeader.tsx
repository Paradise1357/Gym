import { MotionWrapper } from "./MotionWrapper";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  titleAccent,
  subtitle,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn(centered && "text-center", className)}>
      {badge && (
        <MotionWrapper delay={0}>
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#E50914] border border-[#E50914]/30 rounded-full mb-4 bg-[#E50914]/5">
            {badge}
          </span>
        </MotionWrapper>
      )}
      <MotionWrapper delay={0.1}>
        <h2
          className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-none"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          {title}{" "}
          {titleAccent && (
            <span className="text-[#E50914]">{titleAccent}</span>
          )}
        </h2>
      </MotionWrapper>
      {subtitle && (
        <MotionWrapper delay={0.2}>
          <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </MotionWrapper>
      )}
    </div>
  );
}
