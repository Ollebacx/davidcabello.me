"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Footer from "../components/Footer";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const EASE: any = [0.16, 1, 0.3, 1];

const contactRows = [
  { label: "Ubicación",   value: "Ferrol, España",                    meta: "LOCATION", href: undefined },
  { label: "Rol",         value: "Publicidad · Diseño · Código",      meta: "ROLE",     href: undefined },
  { label: "Empresa",     value: "Inditex",                           meta: "COMPANY",  href: undefined },
  { label: "Correo",      value: "davidcabellooquendo@gmail.com",    meta: "EMAIL",    href: "mailto:davidcabellooquendo@gmail.com" },
  { label: "X",           value: "@ok_davv",                         meta: "SOCIAL",   href: "https://x.com/ok_davv" },
  { label: "LinkedIn",    value: "davidcabellooquendo",              meta: "SOCIAL",   href: "https://linkedin.com/in/davidcabellooquendo" },
  { label: "GitHub",      value: "ollebacx",                         meta: "CODE",     href: "https://github.com/ollebacx" },
];

function ContactRow({ row, i }: { row: typeof contactRows[0]; i: number }) {
  const inner = (
    <div className="grid grid-cols-[1fr_2fr] md:grid-cols-[1fr_2fr_1fr] items-baseline py-5 border-b border-[#EDE8DF]/8 transition-opacity duration-200 hover:opacity-60 active:opacity-60">
      <span className="text-[9px] uppercase tracking-[0.45em] font-mono text-[#EDE8DF]/35 shrink-0">{row.label}</span>
      <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.4em] font-mono text-[#EDE8DF]/80 text-left md:text-center break-all md:break-normal">{row.value}</span>
      <span className="hidden md:block text-[9px] uppercase tracking-[0.45em] font-mono text-[#EDE8DF]/25 text-right">{row.meta}</span>
    </div>
  );
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
    >
      {row.href ? (
        <a href={row.href} target="_blank" rel="noopener noreferrer" className="block">{inner}</a>
      ) : inner}
    </motion.div>
  );
}

export default function InfoPage() {
  return (
    <>
      <main>

        {/* 1. FOTO — pantalla completa, foto grande como HB */}
        <section className="sticky top-0 h-screen flex flex-col items-center justify-between py-8 bg-[#0C0B09] z-0 overflow-hidden">
          <div />{/* espacio superior — DC viene del SideNav global */}

          {/* Foto con reveal: scale desde 1.08 → 1, fade in */}
          <motion.div
            className="w-full md:w-auto"
            style={{ height: "50vh", aspectRatio: "3/2", position: "relative", overflow: "hidden", flexShrink: 0, maxWidth: "80vw" }}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
          >
            <Image src="/portu-12.jpg" fill alt="David Cabello" className="object-cover object-center" />
          </motion.div>

          {/* "Builder" — sube desde abajo con máscara */}
          <div style={{ overflow: "hidden" }}>
            <motion.span
              className="block text-[9px] uppercase tracking-[0.5em] font-mono text-[#EDE8DF]/40"
              initial={{ y: "120%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
            >
              Builder
            </motion.span>
          </div>
        </section>

        {/* 2. BIO — pisa la foto, fondo crema */}
        <section className="relative z-10 min-h-screen bg-[#EDE8DF] flex flex-col px-6 md:px-20 pt-20 pb-32">

          {/* Label centrado */}
          <motion.div
            className="text-[9px] uppercase tracking-[0.5em] font-mono text-[#0C0B09]/40 text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Biografía
          </motion.div>

          {/* Dos columnas de texto — peso ligero, tag de idioma alineado izquierda */}
          <div className="grid md:grid-cols-2 gap-x-20 gap-y-10 mb-24">
            <motion.div
              className="text-[15px] text-[#0C0B09]/70 leading-[1.85] font-light"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            >
              <span className="inline-block font-mono text-[9px] tracking-[0.3em] text-[#0C0B09]/35 w-20 align-top mt-1">(ES)</span>
              <span className="inline" style={{ overflowClipMargin: "0.2em" }}>
                Iba a estudiar ingeniería. Un día me levanté y elegí publicidad. No sé por qué. Nadie lo sabe. Sevilla. Madrid. Barcelona. Gran Canaria. Una carrera distinta en cada ciudad — publicidad, diseño, creatividad, código. No era un plan. Una cosa llevaba a la siguiente. Así.
                <br /><br />
                Ahora trabajo en Inditex. Me dedico a que la gente no pierda el tiempo. Funciona. También construyo cosas que nadie me pide. No preguntes.
                <br /><br />
                Vivo en Ferrol. Tampoco yo sabía dónde estaba. Fui, vi las playas, el casco antiguo — me recordó a casa. Me quedé. Estas cosas pasan. Busco el negocio que me haga rico. No millonario de yate — solo lo suficiente para comprar una casa con jardín, hacer café por las mañanas y cuidar de unos perros que todavía no tengo. Igual seguiría construyendo algo. Sí, probablemente sí.
              </span>
            </motion.div>
            <motion.div
              className="text-[15px] text-[#0C0B09]/70 leading-[1.85] font-light"
            >
              <span className="inline-block font-mono text-[9px] tracking-[0.3em] text-[#0C0B09]/35 w-20 align-top mt-1">(EN)</span>
              <span className="inline">
                Was going to study engineering. Woke up one day, picked advertising instead. Don't ask me why. Nobody knows. Seville. Madrid. Barcelona. Gran Canaria. Different degree in every city — advertising, graphic design, creative, code. Wasn't a plan. One thing led to the next. Simple as that.
                <br /><br />
                Now I work at Inditex. I make sure people stop wasting time. It works. I also build things nobody asked for. Don't ask.
                <br /><br />
                I live in Ferrol. Didn't know where that was either. Went, saw the beaches, the old town — reminded me of home. Stayed. These things happen. Looking for the one that makes me rich. Not yacht-rich — just enough for a house with a garden, coffee in the mornings, and some dogs I don't have yet. I'd probably keep building something anyway. Yeah, definitely.
              </span>
            </motion.div>
          </div>

          {/* Headline grande */}
          <div className="mb-16 pb-2">
            <motion.h2
              className="font-mono font-black text-[#0C0B09] leading-[1.05] tracking-[0.04em] uppercase"
              style={{ fontSize: "clamp(1.1rem, 2.2vw, 2.6rem)" }}
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              whileInView={{ clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.0, delay: 0.1, ease: EASE }}
            >
              Todo por curiosidad.
              <br />
              Todo a la vez.
            </motion.h2>
          </div>


        </section>

        {/* 3. FOTO FULLWIDTH */}
        <section className="relative z-10 w-full" style={{ height: "100vh" }}>
          <Image src="/DSCF1435.jpg" fill alt="" className="object-cover object-center" />
          {/* Grain overlay */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              backgroundImage: "url('/grain.png')",
              backgroundSize: "256px 256px",
              backgroundRepeat: "repeat",
              mixBlendMode: "screen",
              opacity: 0.25,
            }}
          />
        </section>

        {/* 4. CONTACTO — dark, min-h-screen */}
        <section className="relative z-20 min-h-screen bg-[#0C0B09] flex flex-col items-center justify-center px-6 md:px-14 py-28">
          <div className="max-w-2xl w-full">
            <motion.div
              className="text-[9px] uppercase tracking-[0.5em] font-mono text-[#EDE8DF]/35 mb-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              — Contact
            </motion.div>
            <motion.div
              className="h-px bg-[#EDE8DF]/8 origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
            />
            {contactRows.map((row, i) => (
              <ContactRow key={row.label} row={row} i={i} />
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
