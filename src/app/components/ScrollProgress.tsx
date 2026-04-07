"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      className="fixed left-0 top-0 bottom-0 w-px bg-[#C4874A]/50 z-[9990] origin-top"
      style={{ scaleY }}
    />
  );
}
