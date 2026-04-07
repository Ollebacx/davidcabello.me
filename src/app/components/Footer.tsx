"use client";

import { useEffect, useState } from "react";

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = () => new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setT(fmt());
    const id = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return <>{t}</>;
}

export default function Footer() {
  return (
    <footer className="py-8 px-6 md:px-14 border-t border-[#EDE8DF]/5">
      <div className="flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="text-[9px] uppercase tracking-[0.4em] text-[#EDE8DF]/40 font-mono">
          Ferrol · <Clock />
        </div>

        <p className="text-[9px] text-[#EDE8DF]/30 uppercase tracking-[0.4em]">
          Hecho con obsesión.
        </p>

        <div className="flex items-center gap-8">
          {[
                      { label: "𝕏", href: "https://x.com/ok_davv" },
            { label: "LinkedIn", href: "https://linkedin.com/in/davidcabellooquendo" },
            { label: "GitHub", href: "https://github.com/ollebacx" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[9px] uppercase tracking-[0.35em] text-[#EDE8DF]/45 hover:text-[#EDE8DF] transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
