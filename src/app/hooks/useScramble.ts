"use client";

import { useEffect, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function useScramble(text: string, trigger: boolean, speed = 28) {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (!trigger) return;

    let iteration = 0;
    const total = text.length * 3;

    const id = setInterval(() => {
      setOutput(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < Math.floor(iteration / 2.5)) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      iteration++;
      if (iteration > total) {
        clearInterval(id);
        setOutput(text);
      }
    }, speed);

    return () => clearInterval(id);
  }, [trigger, text, speed]);

  return output;
}
