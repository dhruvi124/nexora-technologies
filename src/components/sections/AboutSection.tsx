"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Eye, Lightbulb, Sparkles } from "lucide-react";
import {
  AnimatedCounter,
  Reveal,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const PILLARS = [
  {
    title: "Our Mission",
    icon: Compass,
    accent: "text-cyan-300 border-cyan-400/25 bg-cyan-500/10",
    body: "To engineer dependable, visually compelling software systems that remove friction, accelerate clarity, and give forward-thinking organizations a decisive technological edge.",
  },
  {
    title: "Our Vision",
    icon: Eye,
    accent: "text-purple-300 border-purple-400/25 bg-purple-500/10",
    body: "A digital landscape where spatial interfaces, resilient cloud infrastructure, and human-centered AI harmonize seamlessly—making complex capabilities effortless to use.",
  },
  {
    title: "Our Philosophy",
    icon: Lightbulb,
    accent: "text-blue-300 border-blue-400/25 bg-blue-500/10",
    body: "Form follows engineering rigor. We reject bloated templates and superficial hype in favor of purposeful architecture, accessible typography, and measurable performance.",
  },
];

const STUDIO_STANDARDS = [
  { value: 10, suffix: "", label: "Core Engineering Practices" },
  { value: 6, suffix: "", label: "Structured Delivery Phases" },
  { value: 5, suffix: "", label: "Specialized Stack Pillars" },
  { value: 100, suffix: "%", label: "Bespoke Code Architecture" },
];

export function AboutSection({ showReadMore = true }: { showReadMore?: boolean }) {
  return (
    <section
      id="about-preview"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-12 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About NEXORA"
              title="Technology With A Vision."
              description="NEXORA TECHNOLOGIES is an engineering-first digital product studio crafting web platforms, mobile applications, cloud architectures, and applied AI systems for modern enterprises."
            />
          </div>
          <Reveal delay={0.12} className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-zinc-400 lg:ml-auto lg:max-w-md">
              Every engagement pairs creative direction with disciplined software engineering—ensuring what looks extraordinary also scales cleanly under real-world load.
            </p>
            {showReadMore && (
              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
              >
                Explore Our Studio Ethos
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </Reveal>
        </div>

        {/* Mission / Vision / Philosophy Cards */}
        <StaggerGrid className="mt-14 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.title}>
                <div className="glass-panel glass-card-hover h-full rounded-2xl p-7">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${pillar.accent}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {pillar.body}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Innovation Focus & Verifiable Studio Scope Counters */}
        <Reveal delay={0.15} className="mt-10">
          <div className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-purple-300 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Innovation Mindset
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                  Built on Clarity, Speed &amp; Craft.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Rather than inflating vanity metrics, we measure our practice by the breadth of capabilities we bring under one roof and the precision of our delivery workflow.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-7">
                {STUDIO_STANDARDS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                      <span className="accent-gradient-text">
                        <AnimatedCounter value={item.value} suffix={item.suffix} />
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-snug text-zinc-400">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
