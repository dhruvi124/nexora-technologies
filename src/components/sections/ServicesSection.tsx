"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import {
  DynamicIcon,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export function ServicesSection({
  title = "End-to-End Digital Capabilities.",
  eyebrow = "Our Services",
  description = "Ten specialized engineering and design practices structured to take products from initial concept to resilient global operation.",
}: {
  title?: string;
  eyebrow?: string;
  description?: string;
}) {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/4 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <StaggerGrid className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SERVICES.map((service, index) => (
            <StaggerItem key={service.slug}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d18]/80 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_32px_-8px_rgba(34,211,238,0.32)]"
              >
                {/* Neon Top Edge Glow on Hover */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/0 to-transparent transition-all duration-300 group-hover:via-cyan-400/90" />

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/25 bg-gradient-to-br from-purple-500/20 to-cyan-500/10 text-cyan-300 transition-transform duration-300 group-hover:scale-105 group-hover:border-cyan-400/50">
                      <DynamicIcon name={service.iconName} className="h-5 w-5" />
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-zinc-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold text-white transition-colors group-hover:text-cyan-200">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {service.description}
                  </p>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase transition group-hover:text-white"
                >
                  Learn More
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
