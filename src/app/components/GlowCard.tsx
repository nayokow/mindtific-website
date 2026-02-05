import { motion } from "motion/react";
import { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export function GlowCard({ 
  children, 
  className = "",
  glowColor = "#00D1FF"
}: GlowCardProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Glow effect on hover */}
      <motion.div
        className="absolute -inset-1 rounded blur-lg opacity-0 transition-opacity duration-500"
        style={{ backgroundColor: glowColor }}
        whileHover={{ opacity: 0.2 }}
      />
      
      {/* Content */}
      <div className="relative bg-[#111111] border border-white/10 rounded hover:border-[#00D1FF]/50 transition-all">
        {children}
      </div>
    </motion.div>
  );
}
