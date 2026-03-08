"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import { 
  FiChevronLeft, 
  FiChevronRight, 
  FiCheck,
  FiBriefcase,
  FiSmile,
  FiStar,
  FiCalendar
} from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { SiFiverr } from "react-icons/si";
import { TESTIMONIALS, STATS } from "../../lib/constants";

const StatIconMap = {
  FiBriefcase,
  FiSmile,
  FiStar,
  FiCalendar,
};

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef(null);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // AUTO PLAY
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [isPaused]);

  const navigate = useCallback((newDirection) => {
    setIsPaused(true);
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      let nextIndex = prev + newDirection;
      if (nextIndex < 0) nextIndex = TESTIMONIALS.length - 1;
      if (nextIndex >= TESTIMONIALS.length) nextIndex = 0;
      return nextIndex;
    });
    
    // Resume auto-play after interaction
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setIsPaused(false), 8000);
  }, []);

  const goToSlide = (index) => {
    setIsPaused(true);
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setIsPaused(false), 8000);
  };

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? "60%" : "-60%",
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: "0%",
      opacity: 1,
      scale: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? "-60%" : "60%",
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section id="testimonials" className="section-padding container">
      {/* SECTION HEADER */}
      <div className="section-header">
        <span className="section-label">SOCIAL PROOF</span>
        <h2>
          Client <span className="gradient-text">Reviews</span>
        </h2>
        <p>Real feedback from real clients on Fiverr</p>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[16px] mb-[72px]">
        {STATS.map((stat, index) => {
          const Icon = StatIconMap[stat.icon];
          
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="card-base relative overflow-hidden p-[28px_24px] rounded-[24px]"
              style={{ borderTop: `3px solid ${stat.color}` }}
            >
              {/* BG GLOW */}
              <div 
                className="absolute bottom-[-20px] right-[-20px] w-[80px] h-[80px] rounded-full pointer-events-none"
                style={{
                  background: `${stat.color}10`, // ~6% opacity equivalent
                  filter: "blur(30px)",
                }}
              />
              
              {/* ICON */}
              <div 
                className="w-10 h-10 rounded-[10px] flex items-center justify-center"
                style={{ background: `${stat.color}14` }} // ~8% opacity
              >
                {Icon && <Icon size={20} color={stat.color} />}
              </div>

              {/* NUMBER */}
              <div className="mt-[16px] font-heading font-bold text-[clamp(2.5rem,5vw,3.5rem)] leading-none" style={{ color: stat.color }}>
                <CountUp
                  end={stat.value}
                  decimals={stat.value % 1 !== 0 ? 1 : 0}
                  duration={2.5}
                  enableScrollSpy
                  scrollSpyOnce
                />
                {stat.suffix}
              </div>

              {/* LABEL */}
              <div className="text-xs text-textSub mt-[6px] uppercase tracking-[0.1em] font-medium">
                {stat.label}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* TESTIMONIALS SECTION */}
      <div 
        className="relative max-w-[820px] mx-auto"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* PREV/NEXT BUTTONS */}
        <div className="hidden md:block">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate(-1)}
            className="absolute top-1/2 -translate-y-1/2 -left-[24px] lg:-left-[60px] w-12 h-12 rounded-full bg-surface2 border border-white/[0.08] flex flex-shrink-0 items-center justify-center z-10 transition-colors hover:border-primary/[0.35] group"
          >
            <FiChevronLeft className="text-textMain group-hover:text-primary transition-colors" size={20} />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate(1)}
            className="absolute top-1/2 -translate-y-1/2 -right-[24px] lg:-right-[60px] w-12 h-12 rounded-full bg-surface2 border border-white/[0.08] flex flex-shrink-0 items-center justify-center z-10 transition-colors hover:border-primary/[0.35] group"
          >
            <FiChevronRight className="text-textMain group-hover:text-primary transition-colors" size={20} />
          </motion.button>
        </div>

        {/* CAROUSEL CONTAINER */}
        <div className="relative overflow-hidden w-full h-auto min-h-[380px] md:min-h-[340px]">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 280, damping: 28 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.3 }
              }}
              className="absolute w-full card-base rounded-[28px] p-[24px] md:p-[48px_56px] overflow-hidden"
            >
              {/* FIVERR LOGO */}
              <div className="absolute top-6 right-6 md:top-8 md:right-8 opacity-40 text-textSub z-10">
                <SiFiverr size={32} />
              </div>

              {/* DECORATIVE QUOTE */}
              <div 
                className="absolute -top-[10px] right-[20px] md:-top-[20px] md:right-[32px] text-[80px] md:text-[160px] leading-none font-serif pointer-events-none select-none"
                style={{ color: "rgba(0, 255, 204, 0.05)" }}
              >
                ❝
              </div>

              {/* STARS */}
              <div className="flex items-center gap-1">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} color="#F7DF1E" size={16} />
                  ))}
                </div>
                <span className="text-textSub text-sm ml-[8px] font-medium">5.0</span>
              </div>

              {/* REVIEW TEXT */}
              <p className="mt-[20px] font-heading text-[18px] md:text-2xl text-white/[0.9] leading-[1.6] font-normal italic relative z-10">
                <span className="text-primary font-bold">"</span>
                {TESTIMONIALS[currentIndex].text}
                <span className="text-primary font-bold">"</span>
              </p>

              {/* PERSON INFO */}
              <div className="mt-[32px] md:mt-[40px] pt-[24px] md:pt-[28px] border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 relative z-10">
                
                {/* Left */}
                <div className="flex gap-[14px] items-center">
                  <div 
                    className="w-14 h-14 rounded-full flex items-center justify-center font-heading text-xl text-white font-bold shrink-0"
                    style={{ 
                      backgroundColor: TESTIMONIALS[currentIndex].avatarColor,
                      boxShadow: `0 0 0 3px ${TESTIMONIALS[currentIndex].avatarColor}4D` // 30% opacity
                    }}
                  >
                    {TESTIMONIALS[currentIndex].avatar}
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    <div className="text-white font-semibold text-base">
                      {TESTIMONIALS[currentIndex].name}
                    </div>
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="text-xs text-textSub">
                        {TESTIMONIALS[currentIndex].flag} {TESTIMONIALS[currentIndex].country}
                      </span>
                      <div className="bg-fiverr/[0.08] border border-fiverr/[0.2] text-fiverr text-xs px-[10px] py-[4px] rounded-full flex items-center gap-[4px] font-medium whitespace-nowrap">
                        <FiCheck size={12} /> Verified Fiverr Client
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right */}
                <div className="flex flex-col sm:items-end w-full sm:w-auto mt-2 sm:mt-0">
                  <span className="text-xs text-textSub tracking-[0.2em] mb-[4px] font-semibold">
                    FIVERR
                  </span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} color="var(--primary)" size={14} className="mr-[2px]" />
                    ))}
                  </div>
                  <span className="text-xs text-textSub mt-[2px] font-medium">
                    5.0 / 5.0
                  </span>
                </div>
                
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* DOT INDICATORS */}
        <div className="mt-[28px] flex justify-center gap-[8px]">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className="relative rounded-full transition-colors overflow-hidden"
              style={{
                width: currentIndex === index ? "28px" : "7px",
                height: "7px",
                background: currentIndex === index ? "var(--primary)" : "rgba(255,255,255,0.18)",
              }}
              aria-label={`Go to slide ${index + 1}`}
            >
              {currentIndex === index && (
                <motion.div
                  layoutId="testimonial-dot"
                  className="absolute inset-0 bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
