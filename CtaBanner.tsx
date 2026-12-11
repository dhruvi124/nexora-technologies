import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { MagneticWrapper, Reveal } from "@/components/ui/MotionPrimitives";

export function CtaBanner({
  title = "Ready To Engineer Something Remarkable?",
  description = "Partner with NEXORA TECHNOLOGIES to design, architect, and launch your next digital platform.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-14">
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-purple-600/25 blur-[110px]" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[110px]" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  NEXORA Studio
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-300">
                  {description}
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <MagneticWrapper>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(139,92,246,0.4)] transition hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]"
                  >
                    Start a Project
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </MagneticWrapper>

                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-white/[0.08]"
                >
                  View Concept Projects
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
