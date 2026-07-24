"use client";

import React, { useState } from "react";
import { GlowCard } from "./ui/GlowCard";
import { CustomIcon } from "./ui/CustomIcon";
import { motion } from "framer-motion";

interface FormState {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    projectType: "Video Editing",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const validate = () => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        newErrors.email = "Please enter a valid email address.";
      }
    }
    if (!form.message.trim()) newErrors.message = "Message is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error for that field
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ type: "loading", message: "Sending your message..." });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({ type: "success", message: data.message });
        setForm({ name: "", email: "", projectType: "Video Editing", message: "" });
      } else {
        setStatus({ type: "error", message: data.error || "Failed to send message." });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message: "An unexpected error occurred. Please try again.",
      });
    }
  };

  const socialLinks = [
    { name: "Instagram", icon: "instagram", handle: "@nuelvisuals", href: "https://instagram.com/nuelvisuals" },
    { name: "YouTube", icon: "youtube", handle: "NuelVisuals", href: "https://youtube.com" },
    { name: "WhatsApp", icon: "whatsapp", handle: "+1 (555) 123-4567", href: "https://wa.me/" },
    { name: "Email", icon: "email", handle: "hello@nuelvisuals.com", href: "mailto:hello@nuelvisuals.com" },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-black/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-tech text-neon-green text-xs font-semibold uppercase tracking-widest block mb-3">
              // LET'S COLLABORATE
            </span>
            <h2 className="font-poster font-extrabold text-4xl sm:text-5xl md:text-6xl uppercase tracking-tighter text-white">
              GET IN <span className="text-stroke-neon">TOUCH</span>
            </h2>
          </div>
          <div className="h-[2px] bg-white/5 flex-1 hidden md:block mx-8 mb-4" />
          <span className="font-tech text-zinc-500 text-xs sm:text-sm uppercase tracking-wider">
            [ CONTACT ]
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column - Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-10"
          >
            <div className="space-y-6">
              <h3 className="font-tech font-bold text-xl uppercase tracking-wider text-white">
                Let's make something epic
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
                Have a video that needs pacing, or a brand that needs a fresh identity? Drop me a message with details about your project and I'll get back to you within 24-48 hours.
              </p>
            </div>

            {/* Social Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#0f0f0f]/90 border border-white/5 hover:border-neon-green/20 hover:bg-black/40 hover:shadow-[0_0_15px_rgba(57,255,20,0.05)] transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-neon-green/5 border border-neon-green/10 text-zinc-400 group-hover:text-neon-green group-hover:border-neon-green/20 flex items-center justify-center transition-colors shrink-0">
                    <CustomIcon name={social.icon} className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="font-tech font-bold text-xs text-white uppercase tracking-wider">{social.name}</h4>
                    <p className="text-zinc-500 text-xs truncate group-hover:text-zinc-300 transition-colors">{social.handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <GlowCard className="bg-gradient-to-br from-[#0f0f0f]/95 to-[#070707]/95 border-white/5 p-6 md:p-8 h-full">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-xs uppercase tracking-wider text-zinc-400 font-tech font-semibold">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={`w-full bg-[#0a0a0a] border ${
                      errors.name ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-neon-green/50"
                    } rounded-xl px-4 py-3.5 text-sm text-white placeholder-zinc-750 outline-none transition-colors font-tech`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-400 text-xs font-tech">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs uppercase tracking-wider text-zinc-400 font-tech font-semibold">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`w-full bg-[#0a0a0a] border ${
                      errors.email ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-neon-green/50"
                    } rounded-xl px-4 py-3.5 text-sm text-white placeholder-zinc-750 outline-none transition-colors font-tech`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs font-tech">{errors.email}</p>}
                </div>

                {/* Project Type */}
                <div className="space-y-2">
                  <label htmlFor="projectType" className="block text-xs uppercase tracking-wider text-zinc-400 font-tech font-semibold">
                    Project Type
                  </label>
                  <div className="relative">
                    <select
                      id="projectType"
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/5 focus:border-neon-green/50 rounded-xl px-4 py-3.5 text-sm text-white outline-none transition-colors appearance-none font-tech cursor-pointer"
                    >
                      <option value="Video Editing">Video Editing</option>
                      <option value="Graphic Design">Graphic Design</option>
                      <option value="Both">Both (Video & Graphic Design)</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-xs uppercase tracking-wider text-zinc-400 font-tech font-semibold">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className={`w-full bg-[#0a0a0a] border ${
                      errors.message ? "border-red-500/50 focus:border-red-500" : "border-white/5 focus:border-neon-green/50"
                    } rounded-xl px-4 py-3.5 text-sm text-white placeholder-zinc-750 outline-none transition-colors resize-none font-tech`}
                    placeholder="Tell me about your project..."
                  />
                  {errors.message && <p className="text-red-400 text-xs font-tech">{errors.message}</p>}
                </div>

                {/* Status Messages */}
                {status.type !== "idle" && (
                  <div
                    className={`p-4 rounded-xl border text-sm font-tech ${
                      status.type === "loading"
                        ? "bg-white/5 border-white/10 text-zinc-300"
                        : status.type === "success"
                        ? "bg-neon-green/5 border-neon-green/20 text-neon-green"
                        : "bg-red-500/5 border-red-500/20 text-red-400"
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status.type === "loading"}
                  className="w-full py-4 bg-neon-green text-black font-bold uppercase tracking-wider rounded-xl hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:bg-neon-green/90 disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 cursor-pointer"
                >
                  Send Message
                </button>

              </form>
            </GlowCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
