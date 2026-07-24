"use client";

import React from "react";
import { CustomIcon } from "./ui/CustomIcon";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-white/5 bg-[#070707] py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
        
        {/* Brand Logo & Tagline */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <CustomIcon name="logo" className="w-6 h-6 text-neon-green" />
            <span className="font-poster font-black tracking-wider text-lg text-white">
              NUELVISUALS
            </span>
          </div>
          <p className="text-zinc-500 text-xs font-tech uppercase tracking-widest">
            Video Editing & Graphic Design
          </p>
        </div>

        {/* Copyright */}
        <div className="text-zinc-600 text-xs font-tech text-center md:text-left">
          &copy; {new Date().getFullYear()} NUELVISUALS. All rights reserved.
        </div>

        {/* Back-to-top Button */}
        <button
          onClick={handleScrollToTop}
          className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#0f0f0f] border border-white/5 text-zinc-400 hover:text-neon-green hover:border-neon-green/30 hover:shadow-[0_0_15px_rgba(57,255,20,0.2)] transition-all cursor-pointer"
          aria-label="Back to top"
        >
          <CustomIcon name="arrow-up" className="w-5 h-5" />
        </button>

      </div>
    </footer>
  );
}
