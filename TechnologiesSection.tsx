"use client";

import React from "react";
import { motion } from "framer-motion";
import { TECH_ECOSYSTEM } from "@/data/technologies";
import {
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const ACCENT_STYLES = {
  cyan: "border-cyan-400/25 text-cyan-300 from-cyan-500/15 to-blue-500/10",
  purple: "border-purple-400/25 text-purple-300 from-purple-500/15 to-blue-500/10",
  blue: "border-blue-400/25 text-blue-300 from-blue-500/15 to-cyan-500/10",
} as const;

export function TechnologiesSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technology Ecosystem"
          title="Engineered With Modern Foundations."
          description="Our production stack spans high-velocity frontend frameworks, resilient server runtimes, battle-tested databases, collaborative design tools, and hyperscale cloud providers."
        />

        <StaggerGrid className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TECH_ECOSYSTEM.map((group) => (
            <StaggerItem key={group.id} className={group.id === "frontend" ? "md:col-span-2 lg:col-span-2" : ""}>
              <div className="glass-panel glass-card-hover h-full rounded-3xl p-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                    {group.label}
                  </h3>
                  <span
                    className={`rounded-full border bg-gradient-to-r px-3 py-1 text-[11px] font-semibold tracking-wider uppercase ${ACCENT_STYLES[group.accent]}`}
                  >
                    {group.items.length} Core Tools
                  </span>
                </div>
                <p className="mt-2.5 text-sm text-zinc-400">
                  {group.description}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {group.items.map((tech) => (
                    <motion.div
                      key={tech.name}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.025] p-3.5 transition-colors hover:border-cyan-400/35 hover:bg-white/[0.045]"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br font-[family-name:var(--font-mono)] text-xs font-bold ${ACCENT_STYLES[group.accent]}`}
                      >
                        {tech.badge}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white">
                          {tech.name}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                          {tech.role}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
