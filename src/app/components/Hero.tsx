"use client";

import { useRef, useState } from "react";
import { motion, LayoutGroup, useMotionValue, useSpring, useTransform } from "framer-motion";

// 5 letters, unique IDs so Framer Motion can track each one individually
const LETTERS = [
  { id: "D1", char: "D" },
  { id: "A",  char: "A" },
  { id: "V",  char: "V" },
  { id: "I",  char: "I" },
  { id: "D2", char: "D" },
] as const;
type LetterId = "D1" | "A" | "V" | "I" | "D2";
type Corner   = "tl" | "tr" | "bl" | "br";

// 4 assemblies — same pieces, different construction
const LAYOUTS: Record<Corner, LetterId[]>[] = [
  // Q0 top-left  — D alone top-left, AVID diagonal to bottom-right: maximum tension
  { tl: ["D1"],             tr: [],            bl: [],          br: ["A","V","I","D2"] },
  // Q1 top-right — D anchors tl, AVI fills tr, D drops to bl
  { tl: ["D1"],             tr: ["A","V","I"], bl: ["D2"],      br: []                 },
  // Q2 bottom-left — triangle: D top-left, A top-right, VID bottom-left
  { tl: ["D1"],             tr: ["A"],         bl: ["V","I","D2"], br: []              },
  // Q3 bottom-right — fully distributed (entry state)
  { tl: ["D1","A"],         tr: ["V"],         bl: ["I"],       br: ["D2"]             },
];

// Default photo height ~2 letter heights
const MEDIA_H = "clamp(130px, 33vw, 500px)";

const QUADRANT_MEDIA = [
  // Q0: D1(TL) — AVID(BR). Void: TR. Video 75% of default height
  { src: "/q0-waves.mp4",     type: "video", cls: "top-0 right-0",  filter: "grayscale(30%) brightness(0.9)",  h: "clamp(98px, 25vw, 375px)"  },
  // Q1: void BR. Portrait anchored bottom-right
  { src: "/q1-portrait.jpg",  type: "img",   cls: "bottom-0 right-0", filter: "grayscale(15%) brightness(0.95)", h: MEDIA_H },
] as const;


// Corner anchor positions — containers are absolute, width = content
const CORNER_CSS: Record<Corner, string> = {
  tl: "top-0 left-0",
  tr: "top-0 right-0",
  bl: "bottom-0 left-0",
  br: "bottom-0 right-0",
};

// Initial clip reveal — each corner opens from its own point outward
// Synced with preloader wipe (exits upward): bottom corners reveal first
const CLIP_INIT: Record<Corner, string> = {
  tl: "inset(0% 100% 100% 0%)",
  tr: "inset(0% 0% 100% 100%)",
  bl: "inset(100% 100% 0% 0%)",
  br: "inset(100% 0% 0% 100%)",
};
const INIT_DELAY: Record<Corner, number> = { bl: 1.65, br: 1.75, tl: 1.85, tr: 1.92 };

const FS = "clamp(82px, 21vw, 310px)";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const EASE: any  = [0.16, 1, 0.3, 1];
// Spring for letter travel — feels physical, like pieces snapping into place
const TRAVEL = { type: "spring" as const, stiffness: 100, damping: 20, mass: 1.2 };

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [quadrant, setQuadrant] = useState(3);
  const [ready, setReady] = useState(false);

  // Raw mouse position (0–1)
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);

  // Spring-smoothed mouse — used for parallax + spotlight
  const mx = useSpring(rawX, { stiffness: 60, damping: 22 });
  const my = useSpring(rawY, { stiffness: 60, damping: 22 });

  // Spotlight position in %
  const spotX = useTransform(mx, [0, 1], ["0%", "100%"]);
  const spotY = useTransform(my, [0, 1], ["0%", "100%"]);

  // Parallax for center text — moves OPPOSITE to the letters (creates Z-depth)
  const textX = useTransform(mx, [0, 1], ["6px", "-6px"]);
  const textY = useTransform(my, [0, 1], ["5px", "-5px"]);

  const updateQuadrant = (rx: number, ry: number) => {
    rawX.set(rx);
    rawY.set(ry);
    const q = (rx >= 0.5 ? 1 : 0) + (ry >= 0.5 ? 2 : 0);
    if (q !== quadrant) {
      setQuadrant(q);
      if (!ready) setReady(true);
    }
  };

  const onMouseMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    updateQuadrant((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    updateQuadrant((touch.clientX - r.left) / r.width, (touch.clientY - r.top) / r.height);
  };

  const layout = LAYOUTS[quadrant];

  return (
    <section
      ref={ref}
      className="relative h-screen overflow-hidden bg-[#0C0B09]"
      onMouseMove={onMouseMove}
      onTouchStart={onTouchStart}
    >
      {/* Ambient spotlight — warm amber, follows cursor */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 55% 45% at var(--sx) var(--sy), rgba(196,135,74,0.09) 0%, transparent 70%)`,
          // @ts-expect-error CSS custom properties
          "--sx": spotX,
          "--sy": spotY,
        }}
      />

      {/* Quadrant hairlines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-[#EDE8DF]/[0.04]" />
        <div className="absolute left-1/2 top-0 bottom-0 w-px  bg-[#EDE8DF]/[0.04]" />
      </div>

      {/* ── LETTERS — each travels via layoutId FLIP ───────────────── */}
      {/*
          On initial load:  clip-path reveal from each corner (synced to preloader exit)
          On quadrant change: Framer Motion captures the letter's real DOM position,
          it mounts in the new corner, then springs FROM the old position TO the new one.
          That's the "travel" — no custom position math needed, pure FLIP.
      */}
      <LayoutGroup>
        {(["tl","tr","bl","br"] as Corner[]).map((corner) => (
          <div key={corner} className={`absolute flex ${CORNER_CSS[corner]}`}>
            {/* Coffee video inline — only in Q2's tl corner, flows left of D */}
            {corner === "tl" && quadrant === 2 && (
              <motion.video
                src="/q2-coffee.mp4"
                autoPlay
                loop
                muted
                playsInline
                style={{
                  height: "clamp(69px, 17.6vw, 260px)",
                  width: "auto",
                  alignSelf: "flex-end",
                  marginRight: "clamp(6px, 1.2vw, 18px)",
                  filter: "grayscale(100%) brightness(0.85)",
                  display: "block",
                  flexShrink: 0,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: EASE }}
              />
            )}
            {layout[corner].map((id) => {
              const char = LETTERS.find(l => l.id === id)!.char;
              return (
                <motion.span
                  key={id}
                  layoutId={id}
                  className="block font-black uppercase select-none text-[#EDE8DF]"
                  style={{
                    fontSize: FS,
                    lineHeight: 0.84,
                    letterSpacing: "-0.05em",
                    fontFamily: "var(--font-geist-sans)",
                  }}
                  initial={ready ? false : { clipPath: CLIP_INIT[corner] }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  transition={
                    ready
                      ? { layout: TRAVEL }
                      : { clipPath: { duration: 0.55, delay: INIT_DELAY[corner], ease: EASE } }
                  }
                >
                  {char}
                </motion.span>
              );
            })}
            {/* GIF inline — only in Q3's bl corner, flows right of I */}
            {corner === "bl" && quadrant === 3 && (
              <motion.img
                src="/this-is-fine.gif"
                alt=""
                style={{
                  height: "clamp(55px, 12vw, 170px)",
                  width: "auto",
                  alignSelf: "center",
                  marginLeft: "clamp(6px, 1.2vw, 18px)",
                  filter: "grayscale(20%) brightness(0.85)",
                  display: "block",
                  flexShrink: 0,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: EASE, delay: !ready ? 2.1 : 0 }}
              />
            )}
          </div>
        ))}
      </LayoutGroup>

      {/* ── MEDIA PANEL — fills negative space left by letters ────── */}
      {QUADRANT_MEDIA.map((m, i) => (
        <motion.div
          key={i}
          className={`absolute pointer-events-none z-[5] ${m.cls}`}
          style={{ height: m.h }}
          initial={{ opacity: 0 }}
          animate={{ opacity: quadrant === i ? 1 : 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div style={{ height: "100%", position: "relative", overflow: "hidden" }}>
            {m.type === "video" ? (
              <video
                src={m.src}
                autoPlay
                loop
                muted
                playsInline
                style={{
                  height: "100%",
                  width: "auto",
                  display: "block",
                  filter: m.filter,
                  objectFit: "cover",
                }}
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={m.src}
                alt=""
                style={{
                  height: "100%",
                  width: "auto",
                  display: "block",
                  filter: m.filter,
                  objectFit: "cover",
                }}
              />
            )}
            {/* grain */}
            <div style={{
              position: "absolute", inset: 0,
              backgroundImage: "url('/grain.png')",
              backgroundSize: "192px 192px",
              mixBlendMode: "screen",
              opacity: 0.2,
              pointerEvents: "none",
            }} />
          </div>
        </motion.div>
      ))}

      {/* ── CENTER INFO ─────────────────────────────────────────────── */}
      <div className="absolute inset-0 flex flex-col items-center justify-between py-6 z-10 pointer-events-none">

        <div />

        {/* DAVID / CABELLO — parallax opposite to letters → Z-depth */}
        <motion.div
          className="flex flex-col items-center"
          style={{ gap: "0.15em", x: textX, y: textY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.0 }}
        >
          <span className="block text-center text-[10px] uppercase font-mono tracking-[0.4em] text-[#EDE8DF]/60">
            DAVID
          </span>
          <span className="block text-center text-[10px] uppercase font-mono tracking-[0.4em] text-[#EDE8DF]/60">
            CABELLO
          </span>
        </motion.div>

        {/* BUILDER + scroll cue */}
        <motion.div
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.05 }}
        >
          <a
            href="#proyectos"
            className="block text-center text-[10px] uppercase font-mono tracking-[0.5em] text-[#EDE8DF]/55 hover:text-[#EDE8DF]/90 transition-colors duration-300 pointer-events-auto"
            style={{ cursor: "none" }}
          >
            BUILDER
          </a>
          <span className="block text-center text-[9px] uppercase font-mono tracking-[0.4em] text-[#EDE8DF]/30">
            · 2026 ·
          </span>
        </motion.div>
      </div>
    </section>
  );
}

