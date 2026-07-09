"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useHeroScrollProgress } from "@/hooks/useHeroScrollProgress";

// The R3F canvas is client-only and benefits from being loaded without SSR,
// since WebGL has no meaningful server-rendered representation.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const easeOut = [0.16, 1, 0.3, 1];

export default function Hero() {
  const sectionRef = useRef(null);
  const progressRef = useHeroScrollProgress(sectionRef);

  return (
    <section ref={sectionRef} className="relative h-[180vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <HeroScene progressRef={progressRef} />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/10 via-transparent to-ink"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-3xl flex-col items-center justify-center px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-accent-soft"
          >
            Xai — Intelligence Workspace
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: easeOut }}
            className="text-4xl font-semibold tracking-tight text-paper md:text-6xl"
          >
            Turn raw data into decisions.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: easeOut }}
            className="mt-6 max-w-xl text-base text-paper/70 md:text-lg"
          >
            Xai ingests unstructured data, analyzes it with AI, and turns it
            into insight — and automation — your team can act on immediately.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-14 flex flex-col items-center gap-2 text-paper/40"
          >
            <span className="text-[11px] uppercase tracking-[0.3em]">
              Scroll
            </span>
            <span className="h-8 w-px bg-gradient-to-b from-paper/40 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
