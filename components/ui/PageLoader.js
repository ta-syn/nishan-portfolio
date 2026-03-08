"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { PERSONAL } from "../../lib/constants";

export default function PageLoader({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed inset-0 bg-[#080808] z-[9999] flex flex-col items-center justify-center"
    >
      <div className="text-[120px] font-heading font-bold gradient-text leading-none">
        {PERSONAL.name.charAt(0)}
      </div>
      <div className="text-textSub tracking-[0.3em] text-sm mt-4 uppercase">
        {PERSONAL.name.toLowerCase()}.dev
      </div>
      
      <div className="w-[200px] h-[2px] bg-white/10 rounded-full mt-8 overflow-hidden relative">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.4, ease: [0.33, 1, 0.68, 1] }}
          className="h-full bg-primary rounded-full absolute left-0 top-0"
        />
      </div>
    </motion.div>
  );
}
