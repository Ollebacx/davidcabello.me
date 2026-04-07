"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [visible, setVisible] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);

  const dotX = useSpring(mx, { stiffness: 3000, damping: 120 });
  const dotY = useSpring(my, { stiffness: 3000, damping: 120 });
  const ringX = useSpring(mx, { stiffness: 180, damping: 22 });
  const ringY = useSpring(my, { stiffness: 180, damping: 22 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;

    const move = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const bindElements = () => {
      document.querySelectorAll("[data-cursor]").forEach((el) => {
        const text = el.getAttribute("data-cursor") ?? "";
        el.addEventListener("mouseenter", () => {
          setCursorText(text);
          setIsHovered(true);
        });
        el.addEventListener("mouseleave", () => {
          setCursorText("");
          setIsHovered(false);
        });
      });

      // Links and buttons without data-cursor still trigger hover
      document.querySelectorAll("a:not([data-cursor]), button:not([data-cursor])").forEach((el) => {
        el.addEventListener("mouseenter", () => setIsHovered(true));
        el.addEventListener("mouseleave", () => setIsHovered(false));
      });
    };

    window.addEventListener("mousemove", move);
    bindElements();
    const obs = new MutationObserver(bindElements);
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      obs.disconnect();
    };
  }, [mx, my, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          width: 5,
          height: 5,
          background: "#ffffff",
          mixBlendMode: "difference",
        }}
        animate={{ scale: isHovered ? 0 : 1 }}
        transition={{ duration: 0.1 }}
      />

      {/* Ring with optional text */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full flex items-center justify-center"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          mixBlendMode: "difference",
        }}
        animate={{
          width: isHovered ? (cursorText ? 80 : 44) : 0,
          height: isHovered ? (cursorText ? 80 : 44) : 0,
          opacity: isHovered ? 1 : 0,
          backgroundColor: cursorText ? "#ffffff" : "rgba(0,0,0,0)",
          borderWidth: cursorText ? 0 : 1,
          borderColor: "#ffffff",
          borderStyle: "solid",
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {cursorText && (
          <motion.span
            className="text-[9px] font-black uppercase tracking-[0.25em] text-[#0C0B09] select-none whitespace-nowrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
