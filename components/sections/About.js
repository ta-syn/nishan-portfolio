"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { FiMapPin, FiCode, FiDownload, FiGithub } from "react-icons/fi";
import {
  SiNextdotjs,
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiGit,
  SiGithub,
  SiVercel,
  SiFigma,
  SiVscodium,
  SiNpm,
} from "react-icons/si";
import { PERSONAL, SKILLS_DATA } from "../../lib/constants";

const IconMap = {
  SiNextdotjs,
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiGit,
  SiGithub,
  SiVercel,
  SiFigma,
  SiVscodium,
  SiNpm,
};

export default function About() {
  const rightColumnVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background detail */}
      <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full border border-primary/[0.04] flex items-center justify-center pointer-events-none z-0">
        <div className="w-[400px] h-[400px] rounded-full border border-primary/[0.04]" />
      </div>

      <div className="container relative z-10">
        <div className="section-header">
          <span className="section-label">WHO I AM</span>
          <h2>
            About <span className="gradient-text">{PERSONAL.name}</span>
          </h2>
          <p>
            Passionate developer crafting premium web experiences from {PERSONAL.location}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-[56px] lg:gap-[80px] items-center">
          
          {/* === LEFT COLUMN — IMAGE === */}
          <motion.div
            className="col-span-1 lg:col-span-2 relative max-w-[300px] lg:max-w-[340px] mx-auto lg:mx-0 w-full"
            aria-label={`Profile image of ${PERSONAL.name}`}
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Gradient border wrapper */}
            <div className="relative p-[2.5px] rounded-[28px] overflow-hidden">
              {/* Spinning Gradient */}
              <div
                className="absolute inset-0 z-0 animate-spin-slow"
                style={{
                  background:
                    "conic-gradient(from 0deg, #00FFCC, #7B61FF, #1DBF73, #00FFCC)",
                }}
              />
              
              {/* Inner container */}
              <div className="relative z-10 bg-surface2 rounded-[26px] overflow-hidden aspect-[3/4] flex items-center justify-center">
                {/* Gradient placeholder */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(160deg, #1C1C1C 0%, #0F0F0F 100%)",
                  }}
                >
                  <span className="font-heading font-bold text-[96px] gradient-text">
                    N
                  </span>
                </div>

                {/* OVERLAY on image */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(8,8,8,0.6) 0%, transparent 60%)",
                  }}
                />

                {/* LOCATION BADGE */}
                <div className="absolute bottom-4 left-4 glass inline-flex items-center gap-2 px-[14px] py-2 rounded-xl">
                  <FiMapPin className="text-primary text-[14px]" />
                  <span className="text-xs text-white font-medium">
                    {PERSONAL.location} {PERSONAL.locationFlag}
                  </span>
                </div>
              </div>
            </div>

            {/* FLOATING BADGES */}
            <div className="absolute top-[-12px] right-[-20px] bg-fiverr/[0.12] border border-fiverr/[0.3] text-fiverr text-xs font-medium px-3 py-2 rounded-[10px] animate-float z-20 hidden md:block">
              ⚡ Available Now
            </div>

            <div className="absolute bottom-[-12px] left-[-20px] bg-[#F7DF1E]/[0.1] border border-[#F7DF1E]/[0.25] text-[#F7DF1E] text-xs font-medium px-3 py-2 rounded-[10px] animate-float-delayed z-20 hidden md:block">
              5.0 ★ Fiverr
            </div>
          </motion.div>

          {/* === RIGHT COLUMN — CONTENT === */}
          <motion.div
            className="col-span-1 lg:col-span-3 flex flex-col"
            variants={rightColumnVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {/* Greeting line */}
            <motion.div variants={childVariants} className="text-textSub text-base font-medium mb-[6px]">
              Hello, I'm
            </motion.div>

            {/* Name heading */}
            <motion.h3 variants={childVariants} className="font-heading text-5xl md:text-6xl text-white font-bold leading-none">
              {PERSONAL.name}
            </motion.h3>

            {/* Role pill */}
            <motion.div variants={childVariants} className="mt-3 inline-flex items-center gap-2 bg-primary/[0.07] border border-primary/[0.2] text-primary px-4 py-1.5 rounded-full text-sm font-medium w-max">
              <FiCode size={16} />
              {PERSONAL.title}
            </motion.div>

            {/* BIO */}
            <motion.div variants={childVariants} className="mt-6">
              <p className="text-textMid text-base leading-[1.8]">
                {PERSONAL.bio1}
              </p>
              <p className="text-textSub text-sm leading-[1.8] mt-3">
                {PERSONAL.bio2}
              </p>
            </motion.div>

            {/* STATS ROW */}
            <motion.div variants={childVariants} className="mt-9 flex flex-row rounded-2xl overflow-hidden border border-white/[0.06] bg-surface3">
              <div 
                className="flex-1 p-3 sm:p-5 md:p-6 border-r border-white/[0.06] flex flex-col justify-center text-center sm:text-left"
                style={{ borderTop: "2px solid rgba(0,255,204,0.15)" }}
              >
                <div className="font-heading text-2xl sm:text-4xl text-primary font-bold">
                  <CountUp end={20} duration={3} enableScrollSpy scrollSpyOnce />+
                </div>
                <div className="text-[10px] sm:text-xs text-textSub mt-1 uppercase tracking-wider">
                  Projects
                </div>
              </div>
              <div 
                className="flex-1 p-3 sm:p-5 md:p-6 border-r border-white/[0.06] flex flex-col justify-center text-center sm:text-left"
                style={{ borderTop: "2px solid rgba(123,97,255,0.15)" }}
              >
                <div className="font-heading text-2xl sm:text-4xl text-primary font-bold">
                  <CountUp end={15} duration={3} enableScrollSpy scrollSpyOnce />+
                </div>
                <div className="text-[10px] sm:text-xs text-textSub mt-1 uppercase tracking-wider">
                  Clients
                </div>
              </div>
              <div 
                className="flex-1 p-3 sm:p-5 md:p-6 flex flex-col justify-center text-center sm:text-left"
                style={{ borderTop: "2px solid rgba(247,223,30,0.15)" }}
              >
                <div className="font-heading text-2xl sm:text-4xl text-primary font-bold">
                  <CountUp end={5.0} decimals={1} duration={3} enableScrollSpy scrollSpyOnce /> ★
                </div>
                <div className="text-[10px] sm:text-xs text-textSub mt-1 uppercase tracking-wider">
                  Rating
                </div>
              </div>
            </motion.div>

            {/* TECH MARQUEE */}
            <motion.div variants={childVariants} className="mt-9">
              <span className="section-label">TECH I USE</span>
              <div className="relative overflow-hidden w-full">
                <div
                  className="absolute left-0 top-0 bottom-0 w-[60px] z-10 pointer-events-none"
                  style={{ background: "linear-gradient(to right, #080808, transparent)" }}
                />
                <div
                  className="absolute right-0 top-0 bottom-0 w-[60px] z-10 pointer-events-none"
                  style={{ background: "linear-gradient(to left, #080808, transparent)" }}
                />

                <div className="flex gap-[28px] w-max animate-marquee items-center py-2">
                  {[...SKILLS_DATA.techCards, ...SKILLS_DATA.techCards].map((item, i) => {
                    const Icon = IconMap[item.iconName];
                    return (
                      <div key={i} className="flex items-center gap-[8px] shrink-0 group">
                        {Icon && <Icon color={item.color} size={18} />}
                        <span className="text-sm text-textSub group-hover:text-primary transition-colors cursor-default">
                          {item.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* BUTTONS */}
            <motion.div variants={childVariants} className="mt-9 flex gap-[14px] flex-col sm:flex-row w-full sm:w-auto">
              <motion.button
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary flex items-center justify-center w-full sm:w-auto"
                aria-label="Download Curriculum Vitae"
              >
                Download CV <FiDownload className="ml-2" />
              </motion.button>
              <motion.a
                href={PERSONAL.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-outline flex items-center justify-center w-full sm:w-auto"
                aria-label="Visit Github Profile"
              >
                <FiGithub className="mr-2" /> GitHub Profile
              </motion.a>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
