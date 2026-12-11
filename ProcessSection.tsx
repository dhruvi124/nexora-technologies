"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/team";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function ProcessSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="From First Spark To Resilient Launch."
          description="A transparent, six-stage workflow engineered to eliminate surprises and deliver production quality on schedule."
        />

        <div className="relative mt-16">
          {/* Animated vertical timeline spine on desktop/mobile */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-6 top-4 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-4 left-6 top-4 w-px bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-400 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8 md:space-y-10">
            {PROCESS_STEPS.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <Reveal
                  key={item.step}
                  delay={idx * 0.05}
                  className="relative grid items-center gap-6 pl-14 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Node marker */}
                  <div className="absolute left-6 top-7 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-300 bg-[#040407] shadow-[0_0_16px_#22d3ee] md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  </div>

                  <div
                    className={
                      isEven
                        ? "md:col-start-1 md:pr-8 md:text-right"
                        : "md:col-start-2 md:pl-8"
                    }
                  >
                    <div className="glass-panel glass-card-hover rounded-3xl p-6 sm:p-7">
                      <div
                        className={`flex items-center gap-3 ${
                          isEven ? "md:justify-end" : ""
                        }`}
                      >
                        <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold text-purple-200">
                          {item.step}
                        </span>
                        <span className="text-xs font-medium tracking-wider text-cyan-300 uppercase">
                          {item.deliverable}
                        </span>
                      </div>
                      <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
