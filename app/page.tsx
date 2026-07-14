import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { TrainersSection } from "@/components/sections/TrainersSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TransformationSection } from "@/components/sections/TransformationSection";
import { BMICalculator } from "@/components/sections/BMICalculator";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { PremiumCTASection } from "@/components/sections/PremiumCTASection";
import { Marquee } from "@/components/ui/Marquee";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <TrainersSection />
      <PricingSection />
      <TransformationSection />
      <BMICalculator />
      <ScheduleSection />
      <TestimonialsSection />
      <Marquee />
      <GallerySection />
      <FAQSection />
      <PremiumCTASection />
      <ContactSection />
    </>
  );
}
