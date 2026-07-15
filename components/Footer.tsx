"use client";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Send,
  AtSign,
  Share2,
  Link,
  Play,
} from "lucide-react";
import { useState } from "react";
import gymData from "@/data/gym.json";

const { gym } = gymData;

const footerLinks = {
  "Quick Links": [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Trainers", href: "#trainers" },
    { label: "Gallery", href: "#gallery" },
  ],
  Programs: [
    { label: "Weight Training", href: "#programs" },
    { label: "CrossFit", href: "#programs" },
    { label: "Power Yoga", href: "#programs" },
    { label: "Cardio Blast", href: "#programs" },
    { label: "Personal Training", href: "#programs" },
  ],
};

const socialLinks = [
  { icon: AtSign, href: gym.social.instagram, label: "Instagram" },
  { icon: Share2, href: gym.social.facebook, label: "Facebook" },
  { icon: Link, href: gym.social.twitter, label: "Twitter" },
  { icon: Play, href: gym.social.youtube, label: "YouTube" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 relative overflow-hidden">
      {/* Top red line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[#F5A623] to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#F5A623]/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-[#F5A623] rounded-sm flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-white" />
              </div>
              <span
                className="text-2xl font-bold tracking-widest text-white"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {gym.name}
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              {gym.description}
            </p>

            {/* Contact info */}
            <div className="space-y-3 mb-6">
              <a
                href={`tel:${gym.phone}`}
                className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors text-sm group"
              >
                <Phone className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                {gym.phone}
              </a>
              <a
                href={`mailto:${gym.email}`}
                className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors text-sm"
              >
                <Mail className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                {gym.email}
              </a>
              <div className="flex items-start gap-3 text-gray-500 text-sm">
                <MapPin className="w-4 h-4 text-[#F5A623] flex-shrink-0 mt-0.5" />
                {gym.address}
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, backgroundColor: "#F5A623" }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
                {heading}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                      className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors group"
                    >
                      <ArrowRight className="w-3 h-3 text-[#F5A623] opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Newsletter
            </h3>
            <p className="text-gray-500 text-sm mb-5 leading-relaxed">
              Get the latest fitness tips, class updates, and exclusive member offers.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm"
              >
                ✓ Thanks for subscribing! Welcome to the Muscle House family!
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#F5A623]/50 focus:ring-1 focus:ring-[#F5A623]/30 transition-all text-sm"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 bg-[#F5A623] text-white py-3 rounded-lg font-semibold text-sm hover:bg-[#f0a020] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Subscribe
                </motion.button>
              </form>
            )}

            {/* Hours */}
            <div className="mt-6 p-4 rounded-lg bg-white/3 border border-white/5">
              <h4 className="text-white text-xs font-semibold uppercase tracking-wider mb-3">
                Opening Hours
              </h4>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Mon – Fri</span>
                  <span className="text-gray-300">{gym.hours.weekdays}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Saturday</span>
                  <span className="text-gray-300">{gym.hours.saturday}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Sunday</span>
                  <span className="text-gray-300">{gym.hours.sunday}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} {gym.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-600">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
