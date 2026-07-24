"use client";

import React from "react";
import Image from "next/image";
import { GlowCard } from "./ui/GlowCard";
import { CustomIcon } from "./ui/CustomIcon";
import { motion } from "framer-motion";

export default function About() {
  const tools = [
    { name: "Premiere Pro", icon: "premiere" },
    { name: "After Effects", icon: "after effects" },
    { name: "Photoshop", icon: "photoshop" },
    { name: "Illustrator", icon: "illustrator" },
    { name: "CapCut", icon: "capcut" },
    { name: "DaVinci Resolve", icon: "davinci" },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden dot-pattern">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-tech text-neon-green text-xs font-semibold uppercase tracking-widest block mb-3">
              // WHO I AM
            </span>
            <h2 className="font-poster font-extrabold text-4xl sm:text-5xl md:text-6xl uppercase tracking-tighter text-white">
              ABOUT <span className="text-stroke-neon">ME</span>
            </h2>
          </div>
          <div className="h-[2px] bg-white/5 flex-1 hidden md:block mx-8 mb-4" />
          <span className="font-tech text-zinc-500 text-xs sm:text-sm uppercase tracking-wider">
            [ EST. 2021 ]
          </span>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column - Image Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 w-full flex justify-center"
          >
            <div className="relative group w-full max-w-[400px] aspect-[4/5] rounded-2xl overflow-hidden border border-neon-green/20 p-2 bg-black/40">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
              {/* Glowing effect around image */}
              <div className="absolute -inset-1 rounded-2xl bg-neon-green/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              
              <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/5">
                <Image
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80"
                  alt="Nuel Portrait"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, 400px"
                />
              </div>

              {/* Absolute label badge */}
              <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between items-center bg-[#0a0a0a]/85 backdrop-blur-md border border-white/10 px-4 py-3 rounded-xl">
                <div>
                  <h4 className="font-tech font-bold text-sm text-white">NUEL</h4>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Lead Creative</p>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-neon-green/10 border border-neon-green/30 text-neon-green text-[10px] uppercase font-bold tracking-wider">
                  Available
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Bio & Tech & Background */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            {/* Bio paragraph */}
            <div className="space-y-6">
              <p className="text-zinc-300 text-base md:text-lg leading-relaxed font-light">
                Hey, I'm <span className="text-white font-semibold">Nuel</span> — a video editor and graphic designer with a passion for turning ideas into visuals that actually connect. I've spent years cutting YouTube content, building social media campaigns, and designing brand visuals for creators and small businesses.
              </p>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
                Whether it's a fast-paced edit for a YouTube channel or a clean poster for a brand launch, I bring the same attention to detail and storytelling instinct to every project.
              </p>
            </div>

            {/* Tools / Software icons */}
            <div>
              <h3 className="font-tech text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4 font-semibold">
                // TOOL STACK
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0f0f0f]/90 border border-white/5 hover:border-neon-green/20 hover:bg-black/40 transition-colors group cursor-default"
                  >
                    <CustomIcon name={tool.icon} className="w-6 h-6 text-zinc-400 group-hover:text-neon-green transition-colors" />
                    <span className="font-tech text-xs font-medium text-zinc-400 group-hover:text-white transition-colors">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Background card (Phone card style) */}
            <GlowCard className="p-6 md:p-8 flex gap-5 items-start bg-gradient-to-br from-[#0f0f0f]/90 to-[#070707]/90 border-neon-green/10">
              <div className="w-10 h-10 rounded-xl bg-neon-green/5 border border-neon-green/20 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-neon-green" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="space-y-2">
                <h4 className="font-tech font-bold text-sm text-white uppercase tracking-wider">
                  Experience & Background
                </h4>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-light">
                  Self-taught creative, 5+ years freelancing across YouTube, social media, and branding projects for clients in multiple countries.
                </p>
              </div>
            </GlowCard>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
