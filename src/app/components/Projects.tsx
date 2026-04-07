"use client";

import { motion, useInView, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { useScramble } from "../hooks/useScramble";
import { projects } from "../lib/projects";
import type { Project } from "../lib/projects";

function ProjectRow({
  project,
  index,
  parentInView,
  onHoverChange,
  onEnterPos,
}: {
  project: Project;
  index: number;
  parentInView: boolean;
  onHoverChange: (idx: number | null) => void;
  onEnterPos: (x: number, y: number) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const scrambled = useScramble(project.name, hovered, 18);


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={parentInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.4, delay: 0.3 + index * 0.09 }}
    >
      <motion.a
        href={`/makes/${project.slug}`}
        className="group relative flex items-center py-8 md:py-10 border-b border-[#EDE8DF]/8 overflow-hidden select-none"
        style={{ display: "flex", cursor: "none" }}
        onMouseEnter={(e) => { setHovered(true); onHoverChange(index); onEnterPos(e.clientX, e.clientY); }}
        onMouseLeave={() => { setHovered(false); onHoverChange(null); }}
        onTouchStart={() => { setHovered(true); onHoverChange(index); }}
        onTouchEnd={() => { setHovered(false); onHoverChange(null); }}
        data-cursor="VER →"
      >
        {/* Wipe fill — cream on hover */}
        <div
          className="absolute inset-0"
          style={{
            background: "#EDE8DF",
            transform: hovered ? "scaleX(1)" : "scaleX(0)",
            transformOrigin: "left",
            transition: "transform 0.55s cubic-bezier(0.76, 0, 0.24, 1)",
          }}
        />

        <div className="relative z-10 w-full flex items-center gap-6 md:gap-10">
          {/* Index */}
          <span
            className="text-[9px] font-mono tracking-[0.3em] shrink-0 w-6 transition-colors duration-300"
            style={{ color: hovered ? "rgba(12,11,9,0.25)" : "rgba(237,232,223,0.25)" }}
          >
            {project.index}
          </span>

          {/* Name + tagline */}
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-6 flex-wrap">
              <span
                className="font-black tracking-[-0.025em] leading-none transition-colors duration-300"
                style={{
                  fontSize: "clamp(1.5rem, 2.8vw, 3rem)",
                  color: hovered ? "#0C0B09" : "#EDE8DF",
                }}
              >
                {hovered ? scrambled : project.name}
              </span>
              <span
                className="text-sm hidden md:block transition-colors duration-300 font-light"
                style={{ color: hovered ? "rgba(12,11,9,0.4)" : "rgba(237,232,223,0.28)" }}
              >
                {project.tagline}
              </span>
            </div>
          </div>


        </div>
      </motion.a>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // ── Floating project preview — THE Locomotive signature ──────────────────
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const previewX = useSpring(rawX, { stiffness: 140, damping: 20 });
  const previewY = useSpring(rawY, { stiffness: 140, damping: 20 });
  const hasPos = useRef(false);

  const setPos = (clientX: number, clientY: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    hasPos.current = true;
    rawX.set(clientX - rect.left);
    rawY.set(clientY - rect.top);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setPos(e.clientX, e.clientY);
  };

  return (
    <section
      id="proyectos"
      className="relative py-32 px-6 md:px-14"
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{ overflow: "visible" }}
    >
      {/* ── FLOATING PREVIEW ─────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <AnimatePresence>
          {hoveredIndex !== null && hasPos.current && (
            <motion.div
              className="absolute pointer-events-none z-50"
              style={{
                x: previewX,
                y: previewY,
                translateX: "8%",
                translateY: "-62%",
                width: 310,
                height: 200,
              }}
              initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)", scale: 0.95 }}
              animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)", scale: 1 }}
              exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)", scale: 0.97 }}
              transition={{ duration: 0.36, ease: "easeOut" }}
            >
              {/* Video if available, otherwise gradient */}
              {projects[hoveredIndex].localVideoUrl ? (
                <video
                  key={projects[hoveredIndex].localVideoUrl}
                  src={projects[hoveredIndex].localVideoUrl}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="w-full h-full"
                  style={{ background: projects[hoveredIndex].previewGradient }}
                />
              )}
              <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/30 to-transparent">
                <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/50">
                  {projects[hoveredIndex].name}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Rows — centered rectangular block */}
      <div className="max-w-4xl mx-auto">
        {/* Top border */}
        <motion.div
          className="h-px bg-[#EDE8DF]/10 origin-left"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
        />
        {projects.map((p, i) => (
          <ProjectRow
            key={p.index}
            project={p}
            index={i}
            parentInView={inView}
            onHoverChange={setHoveredIndex}
            onEnterPos={setPos}
          />
        ))}
      </div>
    </section>
  );
}
