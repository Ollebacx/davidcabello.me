"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const LETTERS = ["D", "A", "V", "V"];

// Sharp cinematic easing curves
const EXPO_OUT  = [0.16, 1,    0.3,  1] as const;
const EXPO_IN   = [0.7,  0,    1,    1] as const;

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone]     = useState(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Tick counter 0 → 100 over 900ms
    let start: number | null = null;
    const DURATION = 900;
    const tick = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / DURATION, 1);
      // ease-out quad feel
      setCount(Math.floor((1 - (1 - p) ** 2) * 100));
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    const t1 = setTimeout(() => setExiting(true), 1400);  // start exit
    const t2 = setTimeout(() => setDone(true),    1950);  // unmount
    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (done) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[10000] bg-[#0C0B09] overflow-hidden"
      animate={exiting ? { y: "-100%" } : { y: 0 }}
      transition={
        exiting
          ? { duration: 0.5, ease: EXPO_IN }
          : { duration: 0 }
      }
    >
      {/* ── LETTERS ─────────────────────────────────────────── */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-end" style={{ gap: "0.04em" }}>
          {LETTERS.map((letter, i) => (
            <div key={i} style={{ overflow: "hidden", lineHeight: 0.9 }}>
              <motion.span
                className="block text-[#EDE8DF] select-none"
                style={{
                  fontFamily:    "var(--font-ibm-plex-mono)",
                  fontSize:      "clamp(2.5rem, 9vw, 8rem)",
                  letterSpacing: "0.06em",
                  lineHeight:    0.9,
                  fontWeight:    400,
                }}
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.65,
                  delay:    0.04 + i * 0.06,
                  ease:     EXPO_OUT,
                }}
              >
                {letter}
              </motion.span>
            </div>
          ))}
        </div>
      </div>

      {/* ── COUNTER — top right ──────────────────────────────── */}
      <motion.div
        className="absolute top-8 right-8 md:top-12 md:right-14"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.5 }}
      >
        <span
          className="font-mono text-[#EDE8DF]/28 tabular-nums"
          style={{ fontSize: "10px", letterSpacing: "0.4em" }}
        >
          {String(count).padStart(3, "0")}
        </span>
      </motion.div>

      {/* ── BOTTOM STRIP ─────────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 w-full">
        {/* Progress rule */}
        <div className="relative h-[1px] bg-[#EDE8DF]/6 overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-[#C4874A]/70"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.1, ease: "easeInOut", delay: 0.05 }}
          />
        </div>

        <div className="flex justify-between px-6 md:px-14 py-8">
          <motion.span
            className="font-mono uppercase text-[#EDE8DF]/25"
            style={{ fontSize: "9px", letterSpacing: "0.5em" }}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4, ease: EXPO_OUT }}
          >
            David Cabello · 2026
          </motion.span>
          <motion.span
            className="font-mono uppercase text-[#EDE8DF]/25"
            style={{ fontSize: "9px", letterSpacing: "0.5em" }}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.4, ease: EXPO_OUT }}
          >
            Ferrol, España
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}
