"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight;
      const innerHeight = window.innerHeight;
      
      if (scrollHeight - innerHeight > 0) {
        const scrolled = (scrollY / (scrollHeight - innerHeight)) * 100;
        setProgress(scrolled);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Execute once initially
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-0.5 pointer-events-none bg-transparent">
      <div 
        className="h-full"
        style={{
          width: `${progress}%`,
          background: "linear-gradient(to right, #00FFCC, #7B61FF)",
        }}
      />
    </div>
  );
}
