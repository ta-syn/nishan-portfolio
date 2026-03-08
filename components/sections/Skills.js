"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { SKILLS_DATA } from "../../lib/constants";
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
  SiTypescript,
  SiNodedotjs,
} from "react-icons/si";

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

export default function Skills() {
  const [ref, inView] = useInView({
    threshold: 0.25,
    triggerOnce: true,
  });

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "radial-gradient(ellipse 800px 600px at 50% 100%, rgba(0,255,204,0.03), transparent)"
        }}
      />

      <div className="container relative z-10">
        {/* SECTION HEADER */}
        <div className="section-header">
          <span className="section-label">EXPERTISE</span>
          <h2>
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p>The tools I use to craft exceptional experiences</p>
        </div>

        {/* TWO COLUMNS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[72px] items-start">
          
          {/* === LEFT — SKILL BARS === */}
          <div ref={ref} className="w-full">
            <h3 className="section-label mb-[32px]">Proficiency</h3>
            
            <div className="flex flex-col gap-[28px]">
              {SKILLS_DATA.skillBars.map((skill, index) => (
                <div key={skill.name} className="w-full">
                  {/* Top row */}
                  <div className="flex justify-between items-center mb-[10px]">
                    <span className="text-sm text-white font-medium">{skill.name}</span>
                    <div 
                      className="font-mono text-sm font-semibold"
                      style={{ color: skill.color }}
                    >
                      {inView ? (
                        <CountUp
                          end={skill.value}
                          duration={2.5}
                          suffix="%"
                          delay={0.2}
                        />
                      ) : (
                        "0%"
                      )}
                    </div>
                  </div>

                  {/* Track container */}
                  <div className="h-[5px] w-full bg-white/[0.05] rounded-full relative overflow-visible">
                    {/* Fill */}
                    <motion.div
                      className="absolute left-0 top-0 h-full rounded-full flex items-center justify-end"
                      style={{
                        background: `linear-gradient(to right, ${skill.color}40, ${skill.color})`,
                      }}
                      initial={{ width: "0%" }}
                      animate={inView ? { width: `${skill.value}%` } : { width: "0%" }}
                      transition={{
                        duration: 1.3,
                        delay: index * 0.13,
                        ease: [0.33, 1, 0.68, 1],
                      }}
                    >
                      {/* Glowing tip effect */}
                      <motion.div
                        className="w-[8px] h-[8px] rounded-full absolute -right-[4px]"
                        style={{
                          background: skill.color,
                          boxShadow: `0 0 10px ${skill.color}, 0 0 20px ${skill.color}`,
                        }}
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ delay: (index * 0.13) + 0.5, duration: 0.5 }}
                      />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* === RIGHT — TECH CARDS === */}
          <div className="w-full">
            <h3 className="section-label mb-[32px]">Technologies</h3>
            
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {SKILLS_DATA.techCards.map((tech, index) => {
                const Icon = IconMap[tech.iconName];
                
                return (
                  <motion.div
                    key={tech.name}
                    className="card-base p-[16px_12px] flex flex-col items-center gap-[8px] text-center rounded-[16px] relative overflow-hidden cursor-default group"
                    initial={{ opacity: 0, y: 24, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.045, duration: 0.4 }}
                    whileHover={{ y: -5, scale: 1.05 }}
                  >
                    {/* Background accent on hover */}
                    <div 
                      className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, ${tech.color}15, transparent 70%)`
                      }}
                    />
                    
                    <div className="relative z-10 text-[28px]" style={{ color: tech.color }}>
                      {Icon && <Icon />}
                    </div>
                    <span className="relative z-10 text-xs text-textSub group-hover:text-textMain transition-colors font-medium">
                      {tech.name}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* CURRENTLY LEARNING */}
            <div className="mt-[48px] w-full text-center">
              <h3 className="section-label mb-[24px]">LEVELING UP 🔥</h3>
              
              <div className="inline-flex justify-center gap-[16px] flex-wrap">
                
                {/* TypeScript Card */}
                <motion.div
                  className="card-base w-[120px] h-[100px] flex flex-col items-center justify-center gap-[8px] text-center rounded-[16px] relative overflow-hidden cursor-default group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  <div className="absolute top-[-8px] right-[-8px] bg-[#FFA500]/[0.1] border border-[#FFA500]/[0.25] text-[#FFA500] text-[10px] px-2 py-1 rounded-full whitespace-nowrap z-20 font-medium">
                    In Progress
                  </div>
                  
                  <div 
                    className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at center, #3178C615, transparent 70%)`
                    }}
                  />
                  <div className="relative z-10 text-[28px]" style={{ color: "#3178C6" }}>
                    <SiTypescript />
                  </div>
                  <span className="relative z-10 text-xs text-textSub group-hover:text-textMain font-medium transition-colors">
                    TypeScript
                  </span>
                </motion.div>

                {/* Node.js Card */}
                <motion.div
                  className="card-base w-[120px] h-[100px] flex flex-col items-center justify-center gap-[8px] text-center rounded-[16px] relative overflow-hidden cursor-default group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  <div className="absolute top-[-8px] right-[-8px] bg-[#FFA500]/[0.1] border border-[#FFA500]/[0.25] text-[#FFA500] text-[10px] px-2 py-1 rounded-full whitespace-nowrap z-20 font-medium">
                    In Progress
                  </div>
                  
                  <div 
                    className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at center, #33993315, transparent 70%)`
                    }}
                  />
                  <div className="relative z-10 text-[28px]" style={{ color: "#339933" }}>
                    <SiNodedotjs />
                  </div>
                  <span className="relative z-10 text-xs text-textSub group-hover:text-textMain font-medium transition-colors">
                    Node.js
                  </span>
                </motion.div>

              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
