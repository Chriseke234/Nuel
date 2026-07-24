"use client";

import React from "react";
import { GlowCard } from "./ui/GlowCard";
import { CustomIcon } from "./ui/CustomIcon";
import { motion } from "framer-motion";

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah M.",
    role: "YouTube Creator",
    quote: "Nuel took my raw clips and turned them into a video that actually kept people watching till the end. Fast turnaround, great communication.",
    rating: 5,
  },
  {
    name: "Devon Runs",
    role: "DevonRuns Fitness",
    quote: "The branding package he designed for us was exactly the vibe we wanted — modern, clean, and on-point for our audience.",
    rating: 5,
  },
  {
    name: "Marisol T.",
    role: "Content Agency Owner",
    quote: "Reliable, creative, and easy to work with. Already booked him for our next three projects.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden dot-pattern">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-tech text-neon-green text-xs font-semibold uppercase tracking-widest block mb-3">
              // REVIEWS
            </span>
            <h2 className="font-poster font-extrabold text-4xl sm:text-5xl md:text-6xl uppercase tracking-tighter text-white">
              CLIENTS <span className="text-stroke-neon">SAY</span>
            </h2>
          </div>
          <div className="h-[2px] bg-white/5 flex-1 hidden md:block mx-8 mb-4" />
          <span className="font-tech text-zinc-500 text-xs sm:text-sm uppercase tracking-wider">
            [ FEEDBACK ]
          </span>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              <GlowCard className="h-full flex flex-col justify-between bg-gradient-to-br from-[#0f0f0f]/90 to-[#070707]/90 border-white/5 hover:border-neon-green/20">
                <div className="space-y-6">
                  {/* Rating Stars */}
                  <div className="flex gap-1 text-neon-green">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <CustomIcon key={i} name="star" className="w-4 h-4" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-zinc-300 text-sm sm:text-base italic leading-relaxed font-light">
                    "{t.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-6 border-t border-white/5 mt-8">
                  <div className="w-10 h-10 rounded-full bg-neon-green/5 border border-neon-green/20 flex items-center justify-center font-tech font-bold text-neon-green text-sm">
                    {t.name.substring(0, 2)}
                  </div>
                  <div>
                    <h4 className="font-tech font-bold text-sm text-white">{t.name}</h4>
                    <p className="text-xs text-zinc-500 font-medium tracking-wide uppercase">{t.role}</p>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
