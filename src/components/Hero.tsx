"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden tech-grid pt-20"
    >
      {/* Background Orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-[350px] h-[350px] glow-orb animate-float-slow"
        style={{ background: "radial-gradient(circle, rgba(57,255,20,0.15) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] glow-orb animate-float-medium"
        style={{ background: "radial-gradient(circle, rgba(74,222,128,0.12) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 text-center relative flex flex-col items-center">
        {/* Decorative Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neon-green/20 bg-neon-green/5 text-neon-green text-xs font-semibold uppercase tracking-widest mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
          Creative Studio
        </motion.div>

        {/* Oversized Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-poster font-extrabold text-[15vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw] leading-none uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-zinc-600 select-none cursor-default"
        >
          NUEL<br className="sm:hidden" /><span className="text-stroke-neon hover:text-stroke-neon transition-all">VISUALS</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-tech text-neon-green text-[10px] xs:text-xs sm:text-base md:text-lg lg:text-xl font-medium tracking-[0.12em] sm:tracking-[0.25em] uppercase mt-6 mb-4 px-2"
        >
          Video Editor & Graphic Designer
        </motion.p>

        {/* Secondary description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-zinc-400 text-xs sm:text-base max-w-xs sm:max-w-lg mb-10 leading-relaxed font-light px-4"
        >
          "Turning raw footage and blank canvases into stories people remember."
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-xs sm:max-w-none px-4"
        >
          <button
            onClick={() => handleScroll("work")}
            className="w-full sm:w-auto px-8 py-4 bg-neon-green text-black font-semibold uppercase tracking-wider rounded-xl hover:shadow-[0_0_25px_rgba(57,255,20,0.5)] hover:bg-neon-green/90 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer text-sm sm:text-base"
          >
            View My Work
            <svg
              className="w-4 h-4 transform group-hover:translate-y-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 13l-7 7-7-7m14-6l-7 7-7-7" />
            </svg>
          </button>
          <button
            onClick={() => handleScroll("contact")}
            className="w-full sm:w-auto px-8 py-4 bg-transparent text-white font-semibold uppercase tracking-wider rounded-xl border border-white/10 hover:border-neon-green/30 hover:bg-white/5 transition-all duration-300 cursor-pointer text-sm sm:text-base"
          >
            Get In Touch
          </button>
        </motion.div>
      </div>

      {/* Decorative Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
    </section>
  );
}
