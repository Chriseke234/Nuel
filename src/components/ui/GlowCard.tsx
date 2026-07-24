import React from "react";

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  borderHoverColor?: string;
}

export function GlowCard({
  children,
  className = "",
  glowColor = "shadow-[0_0_25px_rgba(57,255,20,0.06)]",
  borderHoverColor = "hover:border-neon-green/40",
  ...props
}: GlowCardProps) {
  return (
    <div
      className={`group relative rounded-2xl bg-[#0f0f0f]/90 border border-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${glowColor} ${borderHoverColor} ${className}`}
      {...props}
    >
      {/* Background soft glow accent */}
      <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-neon-green/0 to-neon-green/0 opacity-0 transition-opacity duration-300 group-hover:from-neon-green/3 group-hover:to-transparent group-hover:opacity-100" />
      {children}
    </div>
  );
}
