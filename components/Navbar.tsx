"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Zap, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import gymData from "@/data/gym.json";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Trainers", href: "#trainers" },
  { label: "Pricing", href: "#pricing" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { gym } = gymData;
  const { scrollY } = useScroll();
  let lastY = 0;

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 60);
    setHidden(y > lastY + 10 && y > 300 && !mobileOpen);
    lastY = y;
  });

  // Track active section
  useEffect(() => {
    const sections = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-black/80 backdrop-blur-2xl border-b border-white/5 py-3 shadow-2xl shadow-black/30"
            : "bg-transparent py-6"
        )}
      >
        {/* Top accent line */}
        {scrolled && (
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E50914]/40 to-transparent" />
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
              className="flex items-center gap-2.5 group"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                whileHover={{ rotate: 180, backgroundColor: "#ff1a1a" }}
                transition={{ duration: 0.4 }}
                className="w-8 h-8 bg-[#E50914] rounded-sm flex items-center justify-center shadow-lg shadow-[#E50914]/30"
              >
                <Zap className="w-4.5 h-4.5 text-white fill-white" />
              </motion.div>
              <span
                className="text-[1.6rem] font-bold tracking-[0.15em] text-white"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {gym.name}
              </span>
            </motion.a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className={cn(
                      "relative px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200",
                      isActive ? "text-white" : "text-gray-400 hover:text-white"
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#E50914] rounded-full"
                      />
                    )}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-[#E50914]/60 transition-all duration-300 group-hover:w-full" />
                  </a>
                );
              })}
            </nav>

            {/* CTA + Toggle */}
            <div className="flex items-center gap-3">
              <motion.a
                href="#pricing"
                onClick={(e) => { e.preventDefault(); handleNavClick("#pricing"); }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:inline-flex items-center gap-2 bg-[#E50914] text-white px-5 py-2.5 text-[13px] font-bold tracking-wider rounded-sm hover:bg-[#ff1a1a] transition-colors shadow-lg shadow-[#E50914]/20 group"
              >
                Join Now
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </motion.a>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-white hover:border-[#E50914]/40 hover:text-[#E50914] transition-all"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen ? (
                    <motion.div
                      key="x"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Full-screen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-[#030303] lg:hidden overflow-hidden"
          >
            {/* Background grid */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `linear-gradient(rgba(229,9,20,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(229,9,20,0.5) 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
              }}
            />
            {/* Red glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[#E50914]/10 rounded-full blur-[100px]" />

            <div className="flex flex-col items-center justify-center h-full gap-2 relative z-10">
              <div className="mb-8 flex items-center gap-2.5">
                <div className="w-8 h-8 bg-[#E50914] rounded-sm flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white fill-white" />
                </div>
                <span className="text-2xl font-bold tracking-[0.15em] text-white" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  {gym.name}
                </span>
              </div>

              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 + 0.1 }}
                  className={cn(
                    "text-4xl font-bold transition-colors py-2 px-6 rounded-lg",
                    activeSection === link.href.slice(1)
                      ? "text-[#E50914]"
                      : "text-gray-400 hover:text-white"
                  )}
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href="#pricing"
                onClick={(e) => { e.preventDefault(); handleNavClick("#pricing"); }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.06 + 0.2 }}
                className="mt-6 bg-[#E50914] text-white px-10 py-4 text-lg font-bold tracking-wider rounded-sm shadow-xl shadow-[#E50914]/30"
              >
                JOIN NOW
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
