"use client";

import { notFound, useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { projects } from "../../lib/projects";
import Footer from "../../components/Footer";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const EASE: any = [0.16, 1, 0.3, 1];

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <main className="bg-[#0C0B09] text-[#EDE8DF] min-h-screen">

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="min-h-screen flex flex-col justify-end px-6 md:px-14 pb-20 pt-32 relative overflow-hidden">
          {/* Gradient bg */}
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{ background: project.previewGradient }}
          />

          <div className="relative z-10 max-w-5xl">
            {/* Index */}
            <motion.div
              className="text-[9px] uppercase tracking-[0.5em] font-mono text-[#EDE8DF]/30 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {project.index}
            </motion.div>

            {/* Name */}
            <div className="overflow-hidden mb-8">
              <motion.h1
                className="text-[clamp(3rem,8vw,9rem)] font-black leading-[0.85] tracking-[-0.03em]"
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
              >
                {project.name}
              </motion.h1>
            </div>

            {/* Tagline */}
            <motion.p
              className="text-[#EDE8DF]/50 text-lg font-light max-w-xl mb-12"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
            >
              {project.tagline}
            </motion.p>

            {/* Meta row */}
            <motion.div
              className="flex flex-wrap gap-8 items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              <span className="text-[9px] uppercase tracking-[0.4em] font-mono text-[#EDE8DF]/30">
                {project.status}
              </span>
              {project.tags.map((t) => (
                <span key={t} className="text-[9px] uppercase tracking-[0.4em] font-mono text-[#EDE8DF]/20">
                  {t}
                </span>
              ))}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[9px] uppercase tracking-[0.4em] font-mono text-[#EDE8DF] border border-[#EDE8DF]/20 px-4 py-2 hover:border-[#EDE8DF]/60 transition-colors duration-200"
                >
                  Ver proyecto →
                </a>
              )}
            </motion.div>
          </div>
        </section>

        {/* ── DIVIDER ──────────────────────────────────────────────── */}
        <motion.div
          className="h-px bg-[#EDE8DF]/8 mx-6 md:mx-14 origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
        />

        {/* ── WHY / STORY ──────────────────────────────────────────── */}
        <section className="px-6 md:px-14 py-24">
          <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-[9px] uppercase tracking-[0.5em] font-mono text-[#EDE8DF]/30 mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Por qué
          </motion.div>
          <motion.p
            className="text-[clamp(1.1rem,2vw,1.4rem)] text-[#EDE8DF]/70 leading-[1.7] font-light max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          >
            {project.why}
          </motion.p>
          </div>
        </section>

        {/* ── DESCRIPTION ──────────────────────────────────────────── */}
        <section className="px-6 md:px-14 pb-24">
          <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-[9px] uppercase tracking-[0.5em] font-mono text-[#EDE8DF]/30 mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Qué es
          </motion.div>
          <motion.p
            className="text-[clamp(1.1rem,2vw,1.4rem)] text-[#EDE8DF]/70 leading-[1.7] font-light max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          >
            {project.description}
          </motion.p>
          </div>
        </section>

        {/* ── LOCAL VIDEO ──────────────────────────────────────────── */}
        {project.localVideoUrl && (
          <section className="px-6 md:px-14 pb-24">
            <motion.div
              className="w-full overflow-hidden"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <video
                src={project.localVideoUrl}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto"
              />
            </motion.div>
          </section>
        )}

        {/* ── TECH BREAKDOWN ───────────────────────────────────────── */}
        {project.breakdown && project.breakdown.length > 0 && (
          <section className="px-6 md:px-14 pb-24">
            <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-[9px] uppercase tracking-[0.5em] font-mono text-[#EDE8DF]/30 mb-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Cómo está hecho
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              {project.breakdown.map((item, i) => (
                <motion.div
                  key={item.label}
                  className={[
                    "flex flex-col gap-2 py-6 border-b border-[#EDE8DF]/8",
                    i % 2 === 0 ? "md:pr-10 md:border-r md:border-[#EDE8DF]/8" : "md:pl-10",
                  ].join(" ")}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                >
                  <span className="text-[9px] uppercase tracking-[0.4em] font-mono text-[#EDE8DF]/30">
                    {item.label}
                  </span>
                  <span className="text-sm text-[#EDE8DF]/70 font-light leading-relaxed">
                    {item.value}
                  </span>
                </motion.div>
              ))}
            </div>
            </div>
          </section>
        )}

        {/* ── VIDEO EMBED ──────────────────────────────────────────── */}
        {project.videoUrl && (
          <section className="px-6 md:px-14 pb-24">
            <motion.div
              className="text-[9px] uppercase tracking-[0.5em] font-mono text-[#EDE8DF]/30 mb-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Video
            </motion.div>
            <motion.div
              className="w-full aspect-video"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <iframe
                src={project.videoUrl}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </motion.div>
          </section>
        )}

        {/* ── WEB EMBED ────────────────────────────────────────────── */}
        {project.embedUrl && (
          <section className="px-6 md:px-14 pb-24">
            <motion.div
              className="text-[9px] uppercase tracking-[0.5em] font-mono text-[#EDE8DF]/30 mb-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              En vivo
            </motion.div>
            <motion.div
              className="w-full h-[600px] border border-[#EDE8DF]/8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <iframe src={project.embedUrl} className="w-full h-full" />
            </motion.div>
          </section>
        )}

        {/* ── SCREENSHOTS ──────────────────────────────────────────── */}
        {project.screenshots.length > 0 && (
          <section className="px-6 md:px-14 pb-24">
            <motion.div
              className="text-[9px] uppercase tracking-[0.5em] font-mono text-[#EDE8DF]/30 mb-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Capturas
            </motion.div>
            <div className="grid md:grid-cols-2 gap-4">
              {project.screenshots.map((src, i) => (
                <motion.div
                  key={src}
                  className="relative aspect-video overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
                >
                  <Image src={src} fill alt={`${project.name} screenshot ${i + 1}`} className="object-cover" />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ── NEXT PROJECT ─────────────────────────────────────────── */}
        {(() => {
          const idx = projects.findIndex((p) => p.slug === slug);
          const next = projects[(idx + 1) % projects.length];
          return (
            <section className="px-6 md:px-14 py-24 border-t border-[#EDE8DF]/8">
              <motion.div
                className="text-[9px] uppercase tracking-[0.5em] font-mono text-[#EDE8DF]/30 mb-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                Siguiente
              </motion.div>
              <Link href={`/makes/${next.slug}`} className="group block">
                <motion.div
                  className="text-[clamp(2rem,5vw,6rem)] font-black leading-none tracking-[-0.03em] text-[#EDE8DF]/20 group-hover:text-[#EDE8DF] transition-colors duration-500"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  {next.name} →
                </motion.div>
              </Link>
            </section>
          );
        })()}

      </main>
      <Footer />
    </>
  );
}
