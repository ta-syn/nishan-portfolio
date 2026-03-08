"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiGithub, 
  FiLinkedin, 
  FiTwitter, 
  FiMail, 
  FiArrowUp,
  FiArrowRight 
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SiFiverr } from "react-icons/si";
import { PERSONAL, NAV_LINKS } from "../../lib/constants";

export default function Footer() {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackTop(window.scrollY > 450);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.getElementById(href.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/[0.055] pt-[80px] pb-[48px] overflow-hidden mt-auto">
      {/* Background orb */}
      <div 
        className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "var(--primary)",
          opacity: 0.02,
          filter: "blur(100px)",
        }}
      />

      <div className="container relative z-10">
        
        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[48px]">
          
          {/* COL 1 — Brand */}
          <div className="col-span-1 flex flex-col items-start">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="flex items-center gap-1 group transition-transform duration-300 hover:scale-105"
            >
              <span className="text-textSub font-body text-lg">[</span>
              <span className="font-heading font-bold text-xl gradient-text tracking-wider">
                {PERSONAL.shortName}
              </span>
              <span className="text-textSub font-body text-lg">]</span>
            </a>

            <p className="text-textSub text-sm leading-[1.7] max-w-[220px] mt-[14px]">
              Building exceptional web experiences, one project at a time.
            </p>

            <div className="mt-[20px] inline-flex items-center gap-[8px]">
              <div className="available-badge-dot" />
              <span className="text-fiverr text-xs font-medium">
                Open to Projects
              </span>
            </div>

            <div className="mt-[24px] flex gap-[10px]">
              <a href={PERSONAL.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="w-9 h-9 glass rounded-full flex items-center justify-center text-textSub hover:text-primary hover:border-primary/30 transition-all">
                <FiGithub size={17} />
              </a>
              <a href={PERSONAL.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="w-9 h-9 glass rounded-full flex items-center justify-center text-textSub hover:text-primary hover:border-primary/30 transition-all">
                <FiLinkedin size={17} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Twitter Profile" className="w-9 h-9 glass rounded-full flex items-center justify-center text-textSub hover:text-primary hover:border-primary/30 transition-all">
                <FiTwitter size={17} />
              </a>
              <a href={PERSONAL.fiverrUrl} target="_blank" rel="noopener noreferrer" aria-label="Fiverr Profile" className="w-9 h-9 glass rounded-full flex items-center justify-center text-textSub hover:text-primary hover:border-primary/30 transition-all">
                <SiFiverr size={17} />
              </a>
            </div>
          </div>

          {/* COL 2 — Navigation */}
          <div className="col-span-1">
            <h4 className="text-xs text-textSub uppercase tracking-wider mb-[20px] font-medium">
              Explore
            </h4>
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block text-sm text-textSub py-[8px] border-b border-white/[0.04] hover:text-primary hover:pl-2 hover:border-l-2 hover:border-l-primary transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* COL 3 — Services */}
          <div className="col-span-1">
            <h4 className="text-xs text-textSub uppercase tracking-wider mb-[20px] font-medium">
              Services
            </h4>
            <div className="flex flex-col">
              {["Landing Page", "React Components", "Next.js Website", "Bug Fixing"].map((service) => (
                <a
                  key={service}
                  href={PERSONAL.fiverrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-textSub py-[8px] border-b border-white/[0.04] hover:text-primary hover:pl-2 hover:border-l-2 hover:border-l-primary transition-all duration-200 flex items-center gap-1 group"
                >
                  {service}
                  <FiArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0" />
                </a>
              ))}
            </div>
          </div>

          {/* COL 4 — Contact */}
          <div className="col-span-1">
            <h4 className="text-xs text-textSub uppercase tracking-wider mb-[20px] font-medium">
              Contact
            </h4>
            <div className="flex flex-col gap-[2px]">
              <a 
                href={`mailto:${PERSONAL.email}`} 
                className="flex items-center gap-[10px] py-[8px] group"
              >
                <FiMail size={16} className="text-primary" />
                <span className="text-sm text-textSub group-hover:text-primary transition-colors">
                  {PERSONAL.email}
                </span>
              </a>
              <a 
                href={`https://wa.me/${PERSONAL.whatsapp.replace(/[^0-9]/g, "")}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-[10px] py-[8px] group"
              >
                <FaWhatsapp size={16} className="text-[#25D366]" />
                <span className="text-sm text-textSub group-hover:text-[#25D366] transition-colors">
                  {PERSONAL.whatsapp}
                </span>
              </a>
              <a 
                href={PERSONAL.fiverrUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-[10px] py-[8px] group"
              >
                <SiFiverr size={16} className="text-fiverr" />
                <span className="text-sm text-textSub group-hover:text-fiverr transition-colors">
                  Hire on Fiverr
                </span>
              </a>
            </div>
          </div>

        </div>

        {/* GLOW LINE DIVIDER */}
        <div className="glow-line w-full mt-[64px]" />

        {/* BOTTOM BAR */}
        <div className="mt-[32px] flex flex-col md:flex-row justify-between items-center gap-[16px] md:gap-0">
          
          {/* Left */}
          <div className="text-xs text-textSub">
            &copy; {new Date().getFullYear()} {PERSONAL.name}. All rights reserved.
          </div>
          
          {/* Center */}
          <div className="flex items-center gap-[12px]">
            <span className="w-[5px] h-[5px] bg-white rounded-full bg-opacity-70" />
            <span className="w-[5px] h-[5px] bg-[#61DAFB] rounded-full" />
            <span className="w-[5px] h-[5px] bg-[#38BDF8] rounded-full" />
            <span className="w-[5px] h-[5px] bg-[#F7DF1E] rounded-full" />
            <span className="text-xs text-textSub">Built with passion in {PERSONAL.locationFlag}</span>
          </div>

          {/* Right */}
          <div className="text-xs text-textSub">
            Next.js & Tailwind CSS
          </div>

        </div>
      </div>

      {/* BACK TO TOP BUTTON */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.15, y: -3 }}
            whileTap={{ scale: 0.92 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 25,
            }}
            onClick={handleScrollToTop}
            title="Back to top"
            aria-label="Back to top"
            className="fixed bottom-[16px] right-[16px] md:bottom-[40px] md:right-[40px] w-12 h-12 rounded-full z-50 flex items-center justify-center text-dark font-bold shadow-glow-primary hover:shadow-glow-lg transition-shadow"
            style={{
              background: "linear-gradient(135deg, var(--primary), #00B89C)",
              boxShadow: "0 0 20px rgba(0,255,204,0.3)"
            }}
          >
            <FiArrowUp size={18} strokeWidth={3} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
