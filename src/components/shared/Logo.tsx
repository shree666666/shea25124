import React from "react";

interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 40, className = "" }: LogoProps) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg animate-glow ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Glow ring */}
      <div
        className="absolute inset-0 rounded-xl bg-primary-500/30 blur-md"
        style={{ transform: "scale(1.2)" }}
      />
      {/* U letter */}
      <span
        className="relative font-montserrat font-black text-white z-10 select-none"
        style={{ fontSize: size * 0.52, lineHeight: 1 }}
      >
        U
      </span>
      {/* Tooth accent dot */}
      <div
        className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-white/70"
        style={{ width: size * 0.08, height: size * 0.08 }}
      />
    </div>
  );
}
