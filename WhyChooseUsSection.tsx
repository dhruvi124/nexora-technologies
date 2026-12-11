"use client";

import React from "react";
import { WHY_CHOOSE_US } from "@/data/team";
import {
  DynamicIcon,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export function WhyChooseUsSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose NEXORA"
          title="Built For Teams That Refuse Ordinary."
          description="We combine modern architecture, design precision, and transparent engineering execution across every engagement."
          align="center"
        />

        <StaggerGrid className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, idx) => (
            <StaggerItem key={item.title}>
              <div className="glass-panel glass-card-hover h-full rounded-3xl p-7">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-purple-600/20 to-cyan-500/15 text-cyan-300">
                    <DynamicIcon name={item.iconName} className="h-5 w-5" />
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-zinc-500">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
