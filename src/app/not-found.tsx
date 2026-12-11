import Link from "next/link";
import React from "react";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-4 pt-28 pb-20">
      <div className="grid-backdrop radial-mask pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[140px]" />

      <div className="glass-panel relative z-10 max-w-xl rounded-3xl p-10 text-center sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
          <Compass className="h-7 w-7" />
        </div>
        <p className="mt-6 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.25em] text-cyan-300 uppercase">
          Error 404 &mdash; Route Unmapped
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold text-white sm:text-5xl">
          Signal Lost In Space.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
          The page or architecture route you requested doesn&apos;t exist or has shifted coordinates. Return to the main hub to continue exploring NEXORA TECHNOLOGIES.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.35)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/40"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
