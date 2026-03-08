"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiMonitor, FiCode, FiZap, FiTool, FiCheck, FiArrowRight, FiMessageSquare } from "react-icons/fi";
import { SiFiverr } from "react-icons/si";
import { SERVICES, PERSONAL } from "../../lib/constants";

const IconMap = {
  FiMonitor,
  FiCode,
  FiZap,
  FiTool,
};

const ServiceCard = ({ service, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const Icon = IconMap[service.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full h-auto lg:h-[440px] perspective-1200"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      {/* DESKTOP FLIP CARD */}
      <div
        className="hidden lg:block w-full h-full relative preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={isFlipped ? { transform: "rotateY(180deg)" } : {}}
      >
        {/* FRONT FACE */}
        <div
          className="absolute inset-0 backface-hidden card-base flex flex-col items-start p-[40px_36px] rounded-[24px]"
          style={{ borderTop: `3px solid ${service.color}` }}
        >
          <div
            className="w-[64px] h-[64px] rounded-[18px] flex items-center justify-center shrink-0"
            style={{
              backgroundColor: `${service.color}15`,
              border: `1px solid ${service.color}33`,
            }}
          >
            {Icon && <Icon size={28} color={service.color} />}
          </div>

          <h3 className="font-heading text-2xl text-white font-semibold mt-[20px] leading-tight">
            {service.title}
          </h3>

          <p className="text-textSub text-sm mt-[10px] leading-[1.7]">
            {service.shortDesc}
          </p>

          <div className="flex-grow w-full" />

          <div className="w-full mt-auto pt-[24px] border-t border-white/[0.06] flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-xs text-textSub mb-[2px]">Starting from</span>
              <span className="font-heading text-3xl font-bold" style={{ color: service.color }}>
                {service.price}
              </span>
            </div>

            <div
              className="text-xs px-3 py-1.5 rounded-full font-medium"
              style={{
                backgroundColor: `${service.color}14`,
                border: `1px solid ${service.color}2E`,
                color: service.color
              }}
            >
              ⚡ {service.delivery} day delivery
            </div>
          </div>

          <div className="w-full text-center mt-[20px] opacity-30 flex items-center justify-center gap-1">
            <span className="text-xs text-textSub">Hover to see details</span>
            <FiArrowRight className="text-textSub" size={12} />
          </div>
        </div>

        {/* BACK FACE */}
        <div
          className="absolute inset-0 backface-hidden card-base flex flex-col items-start p-[36px] rounded-[24px]"
          style={{
            borderTop: `3px solid ${service.color}`,
            background: "linear-gradient(150deg, #141414, #1C1C1C)",
            transform: "rotateY(180deg)"
          }}
        >
          <h3 className="font-heading text-xl text-white font-semibold mb-[12px]">
            {service.title}
          </h3>

          <p className="text-textSub text-sm leading-[1.7]">
            {service.fullDesc}
          </p>

          <div className="text-xs text-textSub uppercase tracking-wider mt-[20px] mb-[12px] font-medium">
            Includes:
          </div>

          <div className="flex flex-col gap-[10px] w-full">
            {service.features.map((feature, idx) => (
              <div key={idx} className="flex gap-[10px] items-start">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-[2px]"
                  style={{ backgroundColor: service.color }}
                >
                  <FiCheck size={14} color="#080808" className="font-bold" />
                </div>
                <span className="text-sm text-textMain leading-[1.5]">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          <div className="flex-grow w-full" />

          <motion.button
            onClick={() => window.open(PERSONAL.fiverrUrl, "_blank")}
            whileHover={{ scale: 1.02, boxShadow: "0 8px 24px rgba(29,191,115,0.4)" }}
            whileTap={{ scale: 0.98 }}
            className="w-full mt-auto p-[15px] rounded-[14px] flex items-center justify-center gap-2 text-white font-semibold text-sm transition-all"
            style={{
              background: "linear-gradient(135deg, #1DBF73, #17a864)",
              boxShadow: "0 4px 20px rgba(29,191,115,0.3)"
            }}
          >
            <SiFiverr size={18} />
            Order on Fiverr — from {service.price}
          </motion.button>
        </div>
      </div>

      {/* MOBILE COMBINED CARD */}
      <div
        className="lg:hidden card-base flex flex-col items-start relative p-[32px_24px] rounded-[24px]"
        style={{ borderTop: `3px solid ${service.color}` }}
      >
        <div
          className="w-[56px] h-[56px] rounded-[16px] flex items-center justify-center shrink-0 mb-[16px]"
          style={{
            backgroundColor: `${service.color}15`,
            border: `1px solid ${service.color}33`,
          }}
        >
          {Icon && <Icon size={24} color={service.color} />}
        </div>

        <h3 className="font-heading text-2xl text-white font-semibold leading-tight mb-[8px]">
          {service.title}
        </h3>
        <p className="text-textSub text-sm leading-[1.7] mb-[24px]">
          {service.shortDesc}
        </p>

        <div className="w-full h-[1px] bg-white/[0.06] mb-[24px]" />

        <div className="text-xs text-textSub uppercase tracking-wider mb-[16px] font-medium">
          Includes:
        </div>

        <div className="flex flex-col gap-[12px] w-full mb-[32px]">
          {service.features.map((feature, idx) => (
            <div key={idx} className="flex gap-[12px] items-start">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-[2px]"
                style={{ backgroundColor: service.color }}
              >
                <FiCheck size={14} color="#080808" className="font-bold" />
              </div>
              <span className="text-sm text-textMain leading-[1.5]">
                {feature}
              </span>
            </div>
          ))}
        </div>

        <div className="w-full pt-[24px] border-t border-white/[0.06] flex justify-between items-center mb-[24px]">
          <div className="flex flex-col">
            <span className="text-xs text-textSub mb-[2px]">Starting from</span>
            <span className="font-heading text-2xl md:text-3xl font-bold" style={{ color: service.color }}>
              {service.price}
            </span>
          </div>

          <div
            className="text-[10px] md:text-xs px-3 py-1.5 rounded-full font-medium"
            style={{
              backgroundColor: `${service.color}14`,
              border: `1px solid ${service.color}2E`,
              color: service.color
            }}
          >
            ⚡ {service.delivery} day
          </div>
        </div>

        <button
          onClick={() => window.open(PERSONAL.fiverrUrl, "_blank")}
          className="w-full p-[15px] rounded-[14px] flex items-center justify-center gap-2 text-white font-semibold text-sm transition-all"
          style={{
            background: "linear-gradient(135deg, #1DBF73, #17a864)",
            boxShadow: "0 4px 20px rgba(29,191,115,0.3)"
          }}
        >
          <SiFiverr size={18} />
          Order on Fiverr
        </button>
      </div>
    </motion.div>
  );
};

export default function Services() {
  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contact = document.getElementById("contact");
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="section-padding container relative overflow-hidden">
      {/* SECTION HEADER */}
      <div className="section-header">
        <span className="section-label">WHAT I OFFER</span>
        <h2>
          <span className="gradient-text">Services</span>
        </h2>
        <p className="mb-0">
          Specialized frontend development for businesses who want standout web presence
        </p>

        {/* AVAILABLE BADGE */}
        <div className="mt-[24px] inline-flex items-center gap-[10px] border border-fiverr/[0.22] bg-fiverr/[0.04] px-[22px] py-[9px] rounded-full mx-auto">
          <div className="available-badge-dot" />
          <span className="text-fiverr text-sm font-medium">
            {PERSONAL.name} is Open to Work — Available Now
          </span>
        </div>
      </div>

      {/* SERVICES GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
        {SERVICES.map((service, index) => (
          <ServiceCard key={service.title} service={service} index={index} />
        ))}
      </div>

      {/* BOTTOM FIVERR BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 40, boxShadow: "0 0 0 1px rgba(29,191,115,0.18)" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-[80px] card-base rounded-[28px] p-[40px_24px] md:p-[56px_64px] relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(29,191,115,0.07), rgba(0,255,204,0.04))",
        }}
        animate={{
          boxShadow: [
            "0 0 0 1px rgba(29,191,115,0.18)",
            "0 0 0 2px rgba(29,191,115,0.4)",
            "0 0 0 1px rgba(29,191,115,0.18)"
          ]
        }}
        transition={{
          y: { duration: 0.7 },
          opacity: { duration: 0.7 },
          boxShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        {/* Decorative Text */}
        <div className="font-heading font-bold text-[120px] text-fiverr/[0.04] absolute right-[40px] top-1/2 -translate-y-1/2 pointer-events-none select-none hidden md:block leading-none">
          5.0 ★
        </div>

        <div className="flex flex-col lg:flex-row gap-[40px] lg:gap-0 justify-between items-center relative z-10 w-full">

          {/* Left Content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left flex-1">
            <h3 className="font-heading text-3xl md:text-4xl text-white font-bold leading-[1.1]">
              Ready to work together?
            </h3>
            <p className="text-textSub text-base mt-[12px]">
              Fast delivery · Clean code · 5-star results
            </p>

            {/* Stats Row */}
            <div className="flex items-center gap-[12px] md:gap-[24px] mt-[16px] flex-wrap justify-center lg:justify-start">
              <div className="flex items-center gap-[6px] text-xs text-textSub font-medium">
                <span className="w-[4px] h-[4px] bg-primary rounded-full" />
                20+ Projects
              </div>
              <div className="flex items-center gap-[6px] text-xs text-textSub font-medium">
                <span className="w-[4px] h-[4px] bg-[#F7DF1E] rounded-full" />
                5.0 Rating
              </div>
              <div className="flex items-center gap-[6px] text-xs text-textSub font-medium">
                <span className="w-[4px] h-[4px] bg-fiverr rounded-full" />
                2 Days Avg Delivery
              </div>
            </div>
          </div>

          {/* Right Buttons */}
          <div className="flex flex-col gap-[12px] shrink-0 w-full sm:w-[260px]">
            <a
              href={PERSONAL.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-fiverr w-full justify-center py-[16px]"
            >
              <SiFiverr size={18} />
              View Fiverr Profile
            </a>

            <button
              onClick={handleScrollToContact}
              className="btn-outline w-full justify-center py-[16px] bg-surface2 hover:bg-surface3"
            >
              <FiMessageSquare className="mr-2" /> Let's Chat
            </button>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
