import { motion } from "motion/react";
import { ButtonHTMLAttributes } from "react";

interface MindtificButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

export function MindtificButton({ 
  variant = "primary", 
  children, 
  className = "",
  ...props 
}: MindtificButtonProps) {
  const baseStyles = "px-8 py-3 rounded uppercase text-sm tracking-wider transition-all";
  
  const variantStyles = {
    primary: "bg-[#00D1FF] text-black hover:shadow-[0_0_30px_rgba(0,209,255,0.5)]",
    secondary: "border border-[#00D1FF] text-[#00D1FF] bg-transparent hover:bg-[#00D1FF]/10",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
