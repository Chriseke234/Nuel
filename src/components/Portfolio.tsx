"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GlowCard } from "./ui/GlowCard";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: string;
  title: string;
  category: "Video Editing" | "Graphic Design";
  description: string;
  image: string;
  embedUrl?: string;
}

const projects: Project[] = [
  {
    id: "v1",
    title: "Cinematic Travel Edit",
    category: "Video Editing",
    description: "High-energy pacing, color grading, and sound design for a travel content creator.",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop&q=80",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "d1",
    title: "Cyberpunk Poster Design",
    category: "Graphic Design",
    description: "Bold layout, neon typography, and futuristic assets designed for a local concert.",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "v2",
    title: "Commercial Product Promo",
    category: "Video Editing",
    description: "Commercial ad cut with motion graphics and dynamic typography for a smartwatch brand.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=80",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "d2",
    title: "EcoBrand Identity Package",
    category: "Graphic Design",
    description: "Complete visual identity design including logo, typography, color palette, and assets.",
    image: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "v3",
    title: "YouTube Channel Intro & Content",
    category: "Video Editing",
    description: "Slick, engaging video edit optimized for retention and click-through rates.",
    image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=800&auto=format&fit=crop&q=80",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "d3",
    title: "Modern Tech Branding",
    category: "Graphic Design",
    description: "Abstract visual systems, social templates, and logo designs for a tech startup.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&auto=format&fit=crop&q=80"
  }
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<"All Work" | "Video Editing" | "Graphic Design">("All Work");
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const filteredProjects = projects.filter((project) => {
    if (activeTab === "All Work") return true;
    return project.category === activeTab;
  });

  return (
    <section id="work" className="relative py-24 md:py-32 overflow-hidden bg-black/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-tech text-neon-green text-xs font-semibold uppercase tracking-widest block mb-3">
              // PORTFOLIO
            </span>
            <h2 className="font-poster font-extrabold text-4xl sm:text-5xl md:text-6xl uppercase tracking-tighter text-white">
              MY <span className="text-stroke-neon">WORK</span>
            </h2>
          </div>
          
          {/* Tabs Filter */}
          <div className="flex flex-wrap gap-2 bg-[#0f0f0f] border border-white/5 p-1.5 rounded-xl">
            {(["All Work", "Video Editing", "Graphic Design"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setPlayingVideoId(null);
                }}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === tab
                    ? "bg-neon-green text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                <GlowCard className="p-0 overflow-hidden flex flex-col h-full bg-[#0a0a0a]/95 hover:border-neon-green/30">
                  {/* Media Content */}
                  <div className="relative aspect-video w-full bg-zinc-950 overflow-hidden group">
                    {project.category === "Video Editing" && project.embedUrl ? (
                      playingVideoId === project.id ? (
                        <iframe
                          className="absolute inset-0 w-full h-full border-0"
                          src={`${project.embedUrl}?autoplay=1`}
                          title={project.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <div className="relative w-full h-full cursor-pointer" onClick={() => setPlayingVideoId(project.id)}>
                          {/* Image Cover */}
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* Play Button Overlay */}
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/60 transition-colors">
                            <div className="w-14 h-14 rounded-full bg-neon-green/10 border border-neon-green/30 text-neon-green flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_#39FF14] group-hover:scale-110 group-hover:bg-neon-green group-hover:text-black transition-all duration-300">
                              <svg className="w-6 h-6 fill-current ml-1" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      )
                    ) : (
                      // Graphic Design Image
                      <div className="relative w-full h-full overflow-hidden">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="px-4 py-2 rounded-lg border border-neon-green text-neon-green font-semibold uppercase tracking-widest text-xs shadow-[0_0_15px_rgba(57,255,20,0.2)] bg-black/80">
                            View Design
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Metadata Content */}
                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div className="space-y-2">
                      <span className="font-tech text-[10px] text-neon-green uppercase tracking-widest font-bold">
                        {project.category}
                      </span>
                      <h3 className="font-tech font-bold text-lg text-white group-hover:text-neon-green transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    
                    <div className="pt-2 border-t border-white/5 flex justify-between items-center text-xs text-zinc-500 font-tech">
                      <span>[ CLICK FOR DETAILS ]</span>
                      <span className="text-zinc-400 font-semibold group-hover:text-neon-green transition-colors">→</span>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
