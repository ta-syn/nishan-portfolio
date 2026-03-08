"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, PERSONAL } from "../../lib/constants";
import { SiFiverr } from "react-icons/si";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // SCROLL & ACTIVE SECTION LISTENER
  useEffect(() => {
    const handleScroll = () => {
      // 1. Update navbar background
      setScrolled(window.scrollY > 55);

      // 2. Update active link based on scroll position
      const sectionIds = NAV_LINKS.map((link) => link.href.replace("#", ""));
      let currentActive = "home";

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the element's top is past a certain threshold (e.g., 200px from top)
          if (rect.top <= 200) {
            currentActive = id;
          }
        }
      }

      // Check if user has scrolled to the very bottom
      if (window.innerHeight + Math.round(window.scrollY) >= document.body.offsetHeight - 50) {
        currentActive = sectionIds[sectionIds.length - 1]; // "contact" or last section
      }

      setActiveSection(currentActive);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Call initially with a small delay to ensure DOM is fully rendered
    const timeoutId = setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  // SMOOTH SCROLL
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <>
      {/* NAVBAR CONTAINER */}
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 2.0, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 w-full z-50 h-[70px] flex items-center transition-all duration-400 ${
          scrolled
            ? "bg-[#080808]/90 backdrop-blur-[28px] saturate-200 border-b border-white/[0.055]"
            : "bg-transparent"
        }`}
      >
        <div className="container h-full flex items-center justify-between">
          
          {/* LOGO */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            aria-label="Go to Home"
            className="flex items-center gap-1 group transition-transform duration-300 hover:scale-105"
          >
            <span className="text-textSub font-body text-base lg:text-lg">[</span>
            <span className="font-heading font-bold text-lg lg:text-xl gradient-text tracking-wider">
              {PERSONAL.shortName}
            </span>
            <span className="text-textSub font-body text-base lg:text-lg">]</span>
          </a>

          {/* DESKTOP LINKS */}
          <nav className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative font-body text-sm transition-colors duration-250 ${
                  activeSection === link.href.replace("#", "")
                    ? "text-primary font-semibold"
                    : "text-textSub hover:text-textMain font-medium"
                }`}
              >
                {link.label}
                {activeSection === link.href.replace("#", "") && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-[2px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* HIRE ME BUTTON (desktop) */}
          <div className="hidden lg:block">
            <motion.a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-[22px] py-[9px] border border-primary/30 text-primary text-sm font-medium rounded-full transition-all duration-300 hover:bg-primary/[0.07] hover:border-primary/60 hover:shadow-[0_0_20px_rgba(0,255,204,0.15)] flex items-center"
            >
              Hire Me &rarr;
            </motion.a>
          </div>

          {/* HAMBURGER (mobile only) */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-[5px] z-[60]"
            aria-label="Toggle Menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="w-[22px] h-[2px] bg-white rounded-full block"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="w-[22px] h-[2px] bg-white rounded-full block"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="w-[22px] h-[2px] bg-white rounded-full block"
            />
          </button>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[70px] left-0 right-0 bottom-0 bg-[#080808]/98 backdrop-blur-[32px] z-[49] overflow-y-auto px-6 py-10 flex flex-col lg:hidden"
          >
            <div className="flex flex-col gap-0 w-full">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07 }}
                  className={`py-[18px] border-b border-white/5 font-heading text-2xl transition-colors ${
                    activeSection === link.href.replace("#", "")
                      ? "text-primary"
                      : "text-textSub hover:text-white"
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="mt-auto pt-8 flex flex-col items-center flex-1 justify-end">
              <div className="flex items-center gap-2 mb-6 w-full justify-center">
                <div className="available-badge-dot" />
                <span className="text-sm font-medium text-white">
                  Open to Fiverr Projects
                </span>
              </div>
              <a
                href={PERSONAL.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fiverr w-full justify-center"
              >
                <SiFiverr size={18} />
                View Fiverr Profile
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
