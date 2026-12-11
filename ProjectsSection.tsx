"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from "@/data/projects";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function ProjectsSection({
  limit,
  showFilters = true,
}: {
  limit?: number;
  showFilters?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const visibleProjects = limit
    ? filteredProjects.slice(0, limit)
    : filteredProjects;

  return (
    <section className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute right-1/4 bottom-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Portfolio Showcase"
            title="Concept Projects & Architectures."
            description="Interactive product concepts demonstrating our approach to modern web platforms, commerce, mobile systems, SaaS, and applied AI."
          />

          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-200">
              <FlaskConical className="h-3.5 w-3.5 text-amber-300" />
              All showcase items below are clearly labeled concept demos
            </div>
          </Reveal>
        </div>

        {/* Category Filter Tabs */}
        {showFilters && (
          <div className="mt-10 flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                    selected
                      ? "text-white"
                      : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-400/40 bg-gradient-to-r from-purple-600/40 to-cyan-500/35 shadow-[0_0_24px_rgba(34,211,238,0.2)]"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Project Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                layout
                key={project.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group glass-panel glass-card-hover flex flex-col overflow-hidden rounded-3xl"
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#05070e]"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.conceptNote}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040407]/85 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-cyan-400/35 bg-[#040407]/80 px-3 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-purple-400/35 bg-purple-950/75 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-purple-200 uppercase backdrop-blur-md">
                      Concept Project
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white transition-colors group-hover:text-cyan-200">
                      <Link href={`/portfolio/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-xs text-zinc-500">
                        {project.year}
                      </span>
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase transition hover:text-white"
                      >
                        View Project
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
