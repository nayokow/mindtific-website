import { motion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-[64px] md:top-[80px] left-0 right-0 h-[3px] bg-gradient-to-r from-[#152A6E] via-[#7CB98B] to-[#E8846B] origin-left z-50"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
