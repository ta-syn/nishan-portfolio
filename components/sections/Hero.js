"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PERSONAL, ROLES } from "../../lib/constants";
import { FiArrowDown } from "react-icons/fi";
import { SiFiverr } from "react-icons/si";

export default function Hero() {
  const [typeText, setTypeText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // TYPEWRITER EFFECT
  useEffect(() => {
    const roles = ROLES;
    const currentRole = roles[roleIndex];
    if (!currentRole) return;

    const timeout = setTimeout(
      () => {
        if (!isDeleting && typeText === currentRole) {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), 2200);
        } else if (isDeleting && typeText === "") {
          // Move to next role
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
          // Type or delete characters
          const nextText = isDeleting
            ? currentRole.substring(0, typeText.length - 1)
            : currentRole.substring(0, typeText.length + 1);
          setTypeText(nextText);
        }
      },
      isDeleting ? 38 : 75
    );

    return () => clearTimeout(timeout);
  }, [typeText, isDeleting, roleIndex]);

  // SCROLL HANDLER
  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById("projects");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.14 },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 45 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative w-full overflow-hidden min-h-screen">
      {/* LAYER 1 — Noise grain texture overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-[1] opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
      
      {/* LAYER 2 — Dot grid */}
      <div className="absolute inset-0 z-0 dot-grid-bg opacity-50 md:opacity-100" />

      {/* LAYER 3 — Gradient orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Orb 1: Primary Cyan */}
        <div 
          className="absolute rounded-full animate-float blur-0 opacity-60 md:opacity-100 w-[250px] h-[250px] md:w-[500px] md:h-[500px]"
          style={{
            background: "radial-gradient(circle, rgba(0,255,204,0.14), transparent 70%)",
            top: "-100px",
            left: "-50px",
          }}
        />
        
        {/* Orb 2: Purple */}
        <div 
          className="absolute rounded-full animate-float-slow opacity-60 md:opacity-100 w-[300px] h-[300px] md:w-[600px] md:h-[600px]"
          style={{
            background: "radial-gradient(circle, rgba(123,97,255,0.12), transparent 70%)",
            bottom: "-150px",
            right: "-100px",
          }}
        />

        {/* Orb 3: Fiverr Green (Subtle) */}
        <div 
          className="absolute rounded-full animate-float-reverse opacity-60 md:opacity-100 w-[175px] h-[175px] md:w-[350px] md:h-[350px]"
          style={{
            background: "radial-gradient(circle, rgba(29,191,115,0.08), transparent 70%)",
            top: "40%",
            right: "15%",
          }}
        />
      </div>

      {/* LAYER 4 — Bottom fade to dark */}
      <div 
        className="absolute bottom-0 w-full z-[2] pointer-events-none"
        style={{
          height: "220px",
          background: "linear-gradient(to bottom, transparent, #080808)",
        }}
      />

      {/* MAIN CONTENT */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center pt-[100px] md:pt-0 container">
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center max-w-4xl mx-auto"
        >
          {/* AVAILABLE BADGE (child 1) */}
          <motion.div variants={childVariants} className="inline-flex items-center gap-[10px] border border-primary/[0.22] bg-primary/[0.04] px-5 py-[9px] rounded-full mb-7">
            <div className="available-badge-dot" />
            <span className="text-primary text-[13px] font-medium tracking-[0.02em]">
              Available for Freelance · Worldwide
            </span>
          </motion.div>

          {/* NAME (child 2) */}
          <motion.div variants={childVariants} className="w-full relative flex flex-col items-center">
            <h1 className="font-heading font-bold text-white text-[clamp(2.8rem,11vw,8rem)] leading-[0.92] tracking-tight">
              {PERSONAL.name.split("").map((char, index) => (
                <motion.span
                  key={index}
                  className="inline-block"
                  initial={{ opacity: 0, y: 70, rotateX: -40 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    delay: 0.3 + index * 0.04,
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </h1>
            <div className="w-[80px] h-[2px] mx-auto my-4 bg-gradient-to-r from-primary to-purple rounded-full" />
            
            <motion.div variants={childVariants} className="glass inline-flex items-center text-xs text-textSub gap-[6px] px-3 py-1.5 rounded-full mt-[16px] mb-4">
              📍 {PERSONAL.location}
            </motion.div>
          </motion.div>

          {/* TYPEWRITER LINE (child 3) */}
          <motion.div variants={childVariants} className="mb-5 h-8 flex items-center justify-center">
            <span className="text-textMid text-[clamp(1.1rem,3vw,1.5rem)] font-medium">
              I build{" "}
            </span>
            <span className="text-primary font-semibold text-[clamp(1.1rem,3vw,1.5rem)]">
              {typeText}
            </span>
            <span className="text-primary opacity-100 animate-[blink_0.65s_step-end_infinite] font-semibold text-[clamp(1.1rem,3vw,1.5rem)]">
              |
            </span>
          </motion.div>

          {/* TAGLINE (child 4) */}
          <motion.p variants={childVariants} className="text-textSub text-[clamp(0.95rem,2vw,1.1rem)] max-w-[500px] mx-auto leading-[1.75] mb-10">
            Crafting pixel-perfect, lightning-fast websites that clients fall in love with.
          </motion.p>

          {/* CTA BUTTONS (child 5) */}
          <motion.div variants={childVariants} className="flex flex-col md:flex-row gap-[14px] justify-center flex-wrap w-full md:w-auto px-4 md:px-0">
            <motion.a
              href="#projects"
              aria-label="Explore My Work"
              onClick={handleScrollToProjects}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-outline flex items-center justify-center w-full md:w-auto"
            >
              Explore My Work <FiArrowDown className="ml-1" />
            </motion.a>
            <motion.a
              href={PERSONAL.fiverrUrl}
              aria-label="Hire me on Fiverr"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-fiverr flex items-center justify-center w-full md:w-auto"
            >
              <SiFiverr className="mr-1" /> Hire Me on Fiverr
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-[36px] left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-[10px] z-10">
        <span className="text-[9px] tracking-[0.3em] text-textSub">SCROLL</span>
        <svg viewBox="0 0 24 40" width="20" height="34">
          <rect x="0.5" y="0.5" width="23" height="39" rx="10" stroke="#00FFCC" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
          <motion.circle
            cx="12"
            cy="12"
            r="2"
            fill="#00FFCC"
            animate={{ cy: [12, 24, 12] }}
            transition={{
              duration: 1.6,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />
        </svg>
      </div>
    </section>
  );
}
