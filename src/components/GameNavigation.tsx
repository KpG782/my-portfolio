"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Zap, Award, Gamepad2, Network, Star, Mail, Menu, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Zone {
  id: string;
  name: string;
  Icon: LucideIcon;
  color: string;
}

export function GameNavigation() {
  const [activeZone, setActiveZone] = useState("education");
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const zones: Zone[] = [
    { id: "education", name: "Education", Icon: GraduationCap, color: "from-blue-500 to-cyan-500" },
    { id: "skills", name: "Skills", Icon: Zap, color: "from-purple-500 to-pink-500" },
    { id: "certifications", name: "Certifications", Icon: Award, color: "from-yellow-500 to-orange-500" },
    { id: "projects", name: "Projects", Icon: Gamepad2, color: "from-green-500 to-emerald-500" },
    { id: "network", name: "Network", Icon: Network, color: "from-indigo-500 to-purple-500" },
    { id: "contact", name: "Contact", Icon: Mail, color: "from-violet-500 to-purple-500" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = zones.map(z => document.getElementById(z.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveZone(zones[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveZone(id);
    }
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 bg-gray-900 dark:bg-gray-950 border-b border-green-500/30 dark:border-green-400/30 shadow-lg font-mono"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-2">
          {/* Terminal Prompt Style Logo */}
          <motion.div
            className="flex items-center gap-2 cursor-pointer text-sm"
            whileHover={{ scale: 1.02 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span className="text-green-500 dark:text-green-400">jessan@portfolio</span>
            <span className="text-gray-500 dark:text-gray-400">:</span>
            <span className="text-blue-400 dark:text-blue-300">~</span>
            <span className="text-gray-500 dark:text-gray-400">$</span>
            <span className="text-gray-400 dark:text-gray-500 hidden sm:inline ml-2">cd /sections/</span>
          </motion.div>

          {/* Directory Navigation - Linux Style */}
          <div className="hidden lg:flex items-center gap-0.5 text-xs">
            {zones.map((zone, index) => (
              <motion.button
                key={zone.id}
                onClick={() => scrollToSection(zone.id)}
                onMouseEnter={() => setHoveredZone(zone.id)}
                onMouseLeave={() => setHoveredZone(null)}
                className={`relative px-2 py-1.5 transition-all flex items-center gap-1 border-r border-gray-700 dark:border-gray-600 last:border-r-0 ${
                  activeZone === zone.id
                    ? "bg-green-500/20 dark:bg-green-400/20 text-green-400 dark:text-green-300"
                    : "text-gray-400 dark:text-gray-500 hover:text-green-400 dark:hover:text-green-300 hover:bg-gray-800 dark:hover:bg-gray-900"
                }`}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
              >
                <zone.Icon className="w-3 h-3" />
                <span className="hidden xl:inline">{zone.name}</span>
                
                {/* Tooltip */}
                {hoveredZone === zone.id && (
                  <motion.div
                    className="absolute top-full mt-1 left-1/2 -translate-x-1/2 bg-gray-800 dark:bg-gray-900 border border-green-500/50 dark:border-green-400/50 text-green-400 dark:text-green-300 px-2 py-1 text-xs whitespace-nowrap xl:hidden"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {zone.name}
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-green-400 dark:text-green-300 p-1 border border-green-500/50 dark:border-green-400/50 hover:bg-green-500/10 dark:hover:bg-green-400/10"
            whileTap={{ scale: 0.9 }}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>

        {/* Mobile Menu - Terminal Style */}
        {mobileMenuOpen && (
          <motion.div
            className="lg:hidden py-3 border-t border-green-500/30 dark:border-green-400/30"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="grid grid-cols-2 gap-1 text-xs">
              {zones.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => {
                    scrollToSection(zone.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 border transition-all ${
                    activeZone === zone.id
                      ? "bg-green-500/20 dark:bg-green-400/20 text-green-400 dark:text-green-300 border-green-500 dark:border-green-400"
                      : "text-gray-400 dark:text-gray-500 hover:text-green-400 dark:hover:text-green-300 border-gray-700 dark:border-gray-600 hover:border-green-500/50 dark:hover:border-green-400/50"
                  }`}
                >
                  <zone.Icon className="w-3 h-3" />
                  <span>{zone.name}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
