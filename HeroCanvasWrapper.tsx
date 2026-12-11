"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => null,
});

function StaticHeroFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute right-[6%] top-1/2 h-[340px] w-[340px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(34,211,238,0.28),rgba(139,92,246,0.22)_45%,transparent_72%)] blur-2xl sm:h-[480px] sm:w-[480px]" />
      <svg
        viewBox="0 0 600 600"
        className="absolute right-[-60px] top-1/2 h-[420px] w-[420px] -translate-y-1/2 opacity-55 sm:right-[4%] sm:h-[520px] sm:w-[520px]"
        fill="none"
      >
        <defs>
          <linearGradient id="staticOrbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle
          cx="300"
          cy="300"
          r="130"
          fill="url(#staticOrbGrad)"
          fillOpacity="0.14"
          stroke="url(#staticOrbGrad)"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="225"
          ry="74"
          transform="rotate(-22 300 300)"
          stroke="#22d3ee"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="250"
          ry="88"
          transform="rotate(28 300 300)"
          stroke="#a855f7"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="8 8"
        />
        <circle cx="485" cy="215" r="7" fill="#22d3ee" />
        <circle cx="135" cy="395" r="6" fill="#a855f7" />
      </svg>
    </div>
  );
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroCanvasWrapper() {
  const prefersReduced = useReducedMotion();
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setCanRender3D(false);
      return;
    }
    // Defer 3D initialization slightly so critical text paints immediately
    const timer = window.setTimeout(() => {
      if (detectWebGL()) {
        setCanRender3D(true);
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <div className="absolute inset-0">
      <StaticHeroFallback />
      {canRender3D && (
        <div className="absolute inset-0 opacity-95 transition-opacity duration-700">
          <HeroScene3D />
        </div>
      )}
    </div>
  );
}
