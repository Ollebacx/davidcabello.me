"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function SideNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  // On home: wait for preloader (~2.7s). Everywhere else: appear immediately.
  const delayLogo = isHome ? 1.9 : 0.1;
  const delayLinks = isHome ? 2.0 : 0.2;

  return (
    <>
      {/* DC — fixed top center, ancla de home */}
      <motion.a
        href="/"
        className="fixed z-50 text-white/70 hover:text-white transition-colors duration-300"
        style={{ top: "1.4rem", left: "50%", transform: "translateX(-50%)", mixBlendMode: "difference", padding: "12px 20px" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: delayLogo }}
        aria-label="Inicio"
      >
        <span style={{ fontFamily: "var(--font-ibm-plex-mono)", fontSize: "11px", letterSpacing: "0.15em" }}>DAVV</span>
      </motion.a>

      {/* MAKES + — fixed left, vertically centered — desktop only */}
      <motion.a
        href="#proyectos"
        className="hidden md:block fixed z-50 text-[10px] uppercase font-mono tracking-[0.45em] text-white/55 hover:text-white transition-colors duration-300"
        style={{
          left: "1.1rem",
          top: "50%",
          writingMode: "vertical-rl",
          transform: "translateY(-50%) rotate(180deg)",
          mixBlendMode: "difference",
          padding: "20px 14px",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: delayLinks }}
        data-cursor=""
      >
        MAKES +
      </motion.a>

      {/* + INFO — fixed right, vertically centered — desktop only */}
      <motion.a
        href="/info"
        className="hidden md:block fixed z-50 text-[10px] uppercase font-mono tracking-[0.45em] text-white/55 hover:text-white transition-colors duration-300"
        style={{
          right: "1.1rem",
          top: "50%",
          writingMode: "vertical-rl",
          transform: "translateY(-50%)",
          mixBlendMode: "difference",
          padding: "20px 14px",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: delayLinks }}
        data-cursor=""
      >
        + INFO
      </motion.a>

      {/* Mobile bottom bar — hidden on desktop */}
      <motion.div
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-between items-center px-8 pb-7 pt-4"
        style={{ mixBlendMode: "difference" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: delayLinks }}
      >
        <a
          href="#proyectos"
          className="text-[10px] uppercase font-mono tracking-[0.45em] text-white/55 active:text-white transition-colors duration-200"
        >
          MAKES +
        </a>
        <a
          href="/info"
          className="text-[10px] uppercase font-mono tracking-[0.45em] text-white/55 active:text-white transition-colors duration-200"
        >
          + INFO
        </a>
      </motion.div>
    </>
  );
}
