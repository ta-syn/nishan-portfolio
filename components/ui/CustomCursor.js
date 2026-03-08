"use client";

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [isTouch, setIsTouch] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  // Use refs for positions to avoid dependency cycles in requestAnimationFrame
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafId = useRef(null);

  useEffect(() => {
    // Check for touch device
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
      return;
    }
    
    // Initial centering hack to hide cursor until move
    if (dotRef.current && ringRef.current) {
       dotRef.current.style.opacity = '0';
       ringRef.current.style.opacity = '0';
    }

    const onMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.opacity = '1';
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%) scale(${isHovering ? 2.5 : 1})`;
      }
      
      if (ringRef.current && ringPos.current.x === -100) {
         ringRef.current.style.opacity = '1';
         ringPos.current.x = e.clientX;
         ringPos.current.y = e.clientY;
      }
    };

    const render = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.1;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.1;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`;
      }

      rafId.current = requestAnimationFrame(render);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = () => {
      setIsHovering(false);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    
    rafId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [isHovering]);

  if (isTouch) return null;

  return (
    <>
      {/* DOT */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-[10px] h-[10px] bg-primary rounded-full pointer-events-none z-[9998] mix-blend-difference will-change-transform transition-all duration-200 ease-out"
        style={{
          transform: `translate(-100px, -100px) translate(-50%, -50%) scale(1)`,
          background: isHovering ? "white" : "#00FFCC",
          opacity: isHovering ? 0.25 : 1,
        }}
      />
      {/* RING */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-[40px] h-[40px] rounded-full pointer-events-none z-[9998] bg-transparent will-change-transform transition-all duration-200 ease-out"
        style={{
          transform: `translate(-100px, -100px) translate(-50%, -50%) scale(1)`,
          border: isHovering ? "1.5px solid var(--primary)" : "1.5px solid rgba(0,255,204,0.45)",
        }}
      />
    </>
  );
}
