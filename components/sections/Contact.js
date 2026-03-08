"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMail,
  FiGithub,
  FiArrowRight,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
  FiChevronDown,
  FiSend,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SiFiverr } from "react-icons/si";
import { PERSONAL, EMAILJS } from "../../lib/constants";

export default function Contact() {
  const [submitStatus, setSubmitStatus] = useState(null); // null, "loading", "success", "error"

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm();

  const messageLength = watch("message", "")?.length || 0;

  const onSubmit = async (data) => {
    setSubmitStatus("loading");
    
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.service, // Map service to subject
          message: data.message,
          to_name: PERSONAL.name,
        },
        EMAILJS.publicKey
      );
      
      setSubmitStatus("success");
      reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(null), 4000);
    }
  };

  const contactCards = [
    {
      id: "email",
      label: "Email",
      value: PERSONAL.email,
      icon: FiMail,
      color: "#00FFCC", // primary
      href: `mailto:${PERSONAL.email}`,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: PERSONAL.whatsapp,
      icon: FaWhatsapp,
      color: "#25D366", // whatsapp green
      href: `https://wa.me/${PERSONAL.whatsapp.replace(/[^0-9]/g, "")}`,
    },
    {
      id: "fiverr",
      label: "Fiverr",
      value: "Hire on Fiverr",
      icon: SiFiverr,
      color: "#1DBF73", // fiverr
      href: PERSONAL.fiverrUrl,
    },
    {
      id: "github",
      label: "GitHub",
      value: "View Github",
      icon: FiGithub,
      color: "#FFFFFF", // white
      href: PERSONAL.githubUrl,
    },
  ];

  return (
    <section id="contact" className="section-padding container relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none z-0 dot-grid-bg" />

      {/* SECTION HEADER */}
      <div className="section-header relative z-10">
        <span className="section-label">LET'S CONNECT</span>
        <h2>
          Start a <span className="gradient-text">Project</span>
        </h2>
        <p>Have an idea? {PERSONAL.name} will turn it into reality.</p>
      </div>

      {/* TWO COLUMNS */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-[64px] relative z-10">
        
        {/* === LEFT — CONTACT INFO === */}
        <div className="col-span-1 lg:col-span-2 flex flex-col">
          <h3 className="font-heading text-3xl text-white font-bold leading-tight">
            Get in touch
          </h3>
          <p className="text-textSub text-sm leading-[1.8] mt-[12px]">
            Drop a message and {PERSONAL.name} will respond within 2 hours. Based in {PERSONAL.location}.
          </p>

          {/* CONTACT CARDS */}
          <div className="mt-[36px] flex flex-col gap-[14px]">
            {contactCards.map((card) => (
              <motion.a
                key={card.id}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 4 }}
                className="card-base p-[16px_20px] rounded-[16px] flex items-center gap-[16px] cursor-pointer group transition-colors hover:border-white/[0.15]"
              >
                {/* Left icon box */}
                <div 
                  className="w-[48px] h-[48px] shrink-0 rounded-[12px] flex items-center justify-center transition-colors"
                  style={{
                    backgroundColor: `${card.color}14`, // ~8% opacity
                    border: `1px solid ${card.color}26`, // ~15% opacity
                  }}
                >
                  <card.icon size={20} color={card.color} />
                </div>
                
                {/* Right content */}
                <div className="flex flex-col">
                  <span className="text-xs text-textSub uppercase tracking-wider mb-[2px] font-medium">
                    {card.label}
                  </span>
                  <span className="text-sm text-white font-medium group-hover:text-primary transition-colors">
                    {card.value}
                  </span>
                </div>

                {/* Right arrow */}
                <FiArrowRight className="text-textSub ml-auto group-hover:text-primary transition-colors" size={16} />
              </motion.a>
            ))}
          </div>

          {/* RESPONSE INFO */}
          <div className="mt-[24px] glass p-[16px_20px] rounded-[16px] flex items-center gap-[12px]">
            <FiClock className="text-primary shrink-0" size={20} />
            <div className="flex flex-col">
              <span className="text-xs text-textSub font-medium">Average response time</span>
              <span className="text-sm text-white font-medium">Under 2 hours ⚡</span>
            </div>
          </div>

          {/* SOCIALS */}
          <div className="mt-[32px] hidden lg:block">
             {/* Hiding social dots on mobile simply because info looks crowded, but can be visible if preferred */}
             <div className="text-xs text-textSub mb-[12px] font-medium">Follow my work</div>
             <div className="flex gap-[10px]">
                {[FiGithub, FiMail].map((Icon, i) => (
                  <a key={i} href={i === 0 ? PERSONAL.githubUrl : `mailto:${PERSONAL.email}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 glass rounded-full flex items-center justify-center text-textSub hover:text-primary hover:border-primary/30 transition-all">
                    <Icon size={18} />
                  </a>
                ))}
             </div>
          </div>
        </div>

        {/* === RIGHT — CONTACT FORM === */}
        <div className="col-span-1 lg:col-span-3 pb-8">
          <div className="card-base p-[24px] md:p-[40px] rounded-[28px] relative overflow-hidden h-full min-h-[500px] flex flex-col">
            
            {/* Top accent bar */}
            <div 
              className="absolute top-0 left-0 right-0 h-[3px]"
              style={{ background: "linear-gradient(90deg, #00FFCC, #7B61FF, #1DBF73)" }}
            />

            <AnimatePresence mode="wait">
              {submitStatus === "success" ? (
                /* SUCCESS STATE */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center text-center flex-1 py-[40px]"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
                    className="w-[80px] h-[80px] rounded-full flex items-center justify-center mb-5"
                    style={{ background: "rgba(29,191,115,0.1)", border: "1px solid rgba(29,191,115,0.25)" }}
                  >
                    <FiCheckCircle size={48} color="var(--fiverr)" />
                  </motion.div>
                  
                  <h3 className="font-heading text-3xl text-white font-bold mb-2">Message Sent! 🎉</h3>
                  <p className="text-textSub text-sm leading-[1.6] max-w-sm">
                    {PERSONAL.name} will reply within 2 hours. Check your inbox!
                  </p>
                  
                  <button 
                    onClick={() => { setSubmitStatus(null); reset(); }}
                    className="btn-outline mt-[28px]"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                /* NORMAL FORM STATE */
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col flex-1"
                  aria-label="Contact form"
                >
                  {/* ROW 1: Name & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px] mb-[16px]">
                    
                    {/* Name */}
                    <div className="relative flex flex-col gap-[6px]">
                      <label htmlFor="name" className="text-xs text-textSub uppercase tracking-wide font-medium">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        className={`w-full p-[14px_16px] bg-white/[0.03] border rounded-[12px] text-textMain text-sm font-body outline-none placeholder:text-textSub/50 focus:bg-white/[0.04] transition-all duration-200 ${
                          errors.name 
                            ? "border-red-500/50 shadow-[0_0_0_3px_rgba(239,68,68,0.07)]" 
                            : "border-white/[0.08] focus:border-primary/[0.45] focus:shadow-[0_0_0_3px_rgba(0,255,204,0.07)]"
                        }`}
                        {...register("name", { required: "Name is required", minLength: { value: 2, message: "Name is too short" } })}
                      />
                      {errors.name && (
                        <div className="text-xs text-red-400 mt-1 flex items-center gap-1 absolute -bottom-[18px]">
                          <FiAlertCircle size={12} /> {errors.name.message}
                        </div>
                      )}
                    </div>

                    {/* Email */}
                    <div className="relative flex flex-col gap-[6px]">
                      <label htmlFor="email" className="text-xs text-textSub uppercase tracking-wide font-medium">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        className={`w-full p-[14px_16px] bg-white/[0.03] border rounded-[12px] text-textMain text-sm font-body outline-none placeholder:text-textSub/50 focus:bg-white/[0.04] transition-all duration-200 ${
                          errors.email 
                            ? "border-red-500/50 shadow-[0_0_0_3px_rgba(239,68,68,0.07)]" 
                            : "border-white/[0.08] focus:border-primary/[0.45] focus:shadow-[0_0_0_3px_rgba(0,255,204,0.07)]"
                        }`}
                        {...register("email", { 
                          required: "Email is required", 
                          pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address" } 
                        })}
                      />
                      {errors.email && (
                        <div className="text-xs text-red-400 mt-1 flex items-center gap-1 absolute -bottom-[18px]">
                          <FiAlertCircle size={12} /> {errors.email.message}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* ROW 2: Service Select */}
                  <div className="relative flex flex-col gap-[6px] mb-[16px] mt-2 md:mt-0">
                    <label htmlFor="service" className="text-xs text-textSub uppercase tracking-wide font-medium">
                      Service Needed
                    </label>
                    <div className="relative w-full">
                      <select
                        id="service"
                        className={`w-full p-[14px_16px] bg-white/[0.03] border rounded-[12px] text-textMain text-sm font-body outline-none appearance-none focus:bg-white/[0.04] transition-all duration-200 ${
                          errors.service 
                            ? "border-red-500/50 shadow-[0_0_0_3px_rgba(239,68,68,0.07)]" 
                            : "border-white/[0.08] focus:border-primary/[0.45] focus:shadow-[0_0_0_3px_rgba(0,255,204,0.07)]"
                        }`}
                        {...register("service", { required: "Please select a service" })}
                        defaultValue=""
                      >
                        <option value="" disabled className="text-dark bg-surface2">Select a service...</option>
                        <option value="Landing Page" className="text-dark bg-white">Landing Page</option>
                        <option value="React Components" className="text-dark bg-white">React Components</option>
                        <option value="Full Website" className="text-dark bg-white">Full Next.js Website</option>
                        <option value="Bug Fix / Optimization" className="text-dark bg-white">Bug Fix & Optimization</option>
                        <option value="Other" className="text-dark bg-white">Other</option>
                      </select>
                      <FiChevronDown className="absolute right-[16px] top-1/2 -translate-y-1/2 text-textSub pointer-events-none" size={16} />
                    </div>
                    {errors.service && (
                      <div className="text-xs text-red-400 mt-1 flex items-center gap-1 absolute -bottom-[18px]">
                        <FiAlertCircle size={12} /> {errors.service.message}
                      </div>
                    )}
                  </div>

                  {/* ROW 3: Message */}
                  <div className="relative flex flex-col gap-[6px] mt-2 md:mt-0 flex-1">
                    <div className="flex justify-between items-center pr-1">
                      <label htmlFor="message" className="text-xs text-textSub uppercase tracking-wide font-medium">
                        Message
                      </label>
                      <span className="text-xs text-textSub font-mono">
                        {messageLength}/500
                      </span>
                    </div>
                    <textarea
                      id="message"
                      placeholder="Tell me about your project..."
                      maxLength={500}
                      className={`w-full p-[14px_16px] bg-white/[0.03] border rounded-[12px] text-textMain text-sm font-body outline-none placeholder:text-textSub/50 focus:bg-white/[0.04] transition-all duration-200 min-h-[140px] max-h-[300px] resize-y flex-1 ${
                        errors.message 
                          ? "border-red-500/50 shadow-[0_0_0_3px_rgba(239,68,68,0.07)]" 
                          : "border-white/[0.08] focus:border-primary/[0.45] focus:shadow-[0_0_0_3px_rgba(0,255,204,0.07)]"
                      }`}
                      {...register("message", { 
                        required: "Message is required",
                        minLength: { value: 20, message: "Please provide more details (min 20 chars)" }
                      })}
                    />
                    {errors.message && (
                      <div className="text-xs text-red-400 mt-1 flex items-center gap-1 absolute -bottom-[18px]">
                        <FiAlertCircle size={12} /> {errors.message.message}
                      </div>
                    )}
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    disabled={submitStatus === "loading"}
                    className={`w-full mt-[28px] h-[52px] rounded-[14px] font-heading font-semibold text-sm flex items-center justify-center transition-all duration-300 ${
                      submitStatus === "loading"
                        ? "bg-white/[0.1] text-textMain cursor-not-allowed opacity-70"
                        : submitStatus === "error"
                        ? "bg-red-500 hover:bg-red-600 text-white shadow-[0_4px_24px_rgba(239,68,68,0.3)]"
                        : "text-dark hover:scale-[1.01] hover:brightness-110 shadow-[0_4px_24px_rgba(0,255,204,0.2)]"
                    }`}
                    style={
                      !submitStatus || submitStatus === "success"
                        ? { background: "linear-gradient(135deg, var(--primary), var(--purple))" }
                        : {}
                    }
                  >
                    {submitStatus === "loading" ? (
                      <div className="flex items-center gap-[10px]">
                        <div className="w-5 h-5 rounded-full border-2 border-textSub border-t-textMain animate-spin" />
                        <span>Sending...</span>
                      </div>
                    ) : submitStatus === "error" ? (
                      <div className="flex items-center gap-2">
                        <FiAlertCircle size={18} />
                        Failed — Try WhatsApp instead
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        Send Message <FiSend size={16} />
                      </div>
                    )}
                  </button>
                  
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
