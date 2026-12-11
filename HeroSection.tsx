"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { HeroCanvasWrapper } from "@/components/hero/HeroCanvasWrapper";
import { MagneticWrapper } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.11, delayChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#040407] pt-24 pb-20">
      {/* Subtle Architectural Grid & Ambient Glows */}
      <div className="grid-backdrop radial-mask pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 bottom-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />

      {/* Interactive 3D Canvas + Static Fallback */}
      <HeroCanvasWrapper />

      {/* Readability gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040407]/90 via-[#040407]/55 to-transparent lg:via-[#040407]/45" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={prefersReduced ? undefined : containerVariants}
          initial={prefersReduced ? false : "hidden"}
          animate={prefersReduced ? false : "visible"}
          className="max-w-2xl"
        >
          <motion.div variants={prefersReduced ? undefined : itemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-purple-300" />
              NEXT GENERATION DIGITAL SOLUTIONS
            </span>
          </motion.div>

          <motion.h1
            variants={prefersReduced ? undefined : itemVariants}
            className="mt-7 font-[family-name:var(--font-display)] text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            We Engineer{" "}
            <span className="neon-gradient-text block">
              The Digital Future.
            </span>
          </motion.h1>

          <motion.p
            variants={prefersReduced ? undefined : itemVariants}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            Transforming ambitious ideas into powerful digital experiences
            through innovation, technology and creative engineering.
          </motion.p>

          <motion.div
            variants={prefersReduced ? undefined : itemVariants}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticWrapper>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(139,92,246,0.45)] transition hover:shadow-[0_0_44px_rgba(34,211,238,0.55)]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticWrapper>

            <MagneticWrapper>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-white/[0.08]"
              >
                Start a Project
              </Link>
            </MagneticWrapper>
          </motion.div>

          <motion.p
            variants={prefersReduced ? undefined : itemVariants}
            className="mt-8 text-xs font-medium tracking-[0.18em] text-zinc-400 uppercase"
          >
            NEXORA TECHNOLOGIES &mdash; Building Tomorrow. Engineering Possibilities.
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2">
        <a
          href="#about-preview"
          aria-label="Scroll to explore NEXORA Technologies"
          className="group flex flex-col items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-zinc-400 uppercase transition hover:text-cyan-300"
        >
          <span>Scroll</span>
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1 group-hover:border-cyan-400/50">
            <motion.span
              animate={
                prefersReduced
                  ? undefined
                  : { y: [0, 12, 0], opacity: [0.4, 1, 0.4] }
              }
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="h-2 w-1 rounded-full bg-cyan-400"
            />
          </span>
          <ArrowDown className="h-3.5 w-3.5 opacity-60" />
        </a>
      </div>
    </section>
  );
}
