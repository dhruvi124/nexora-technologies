import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, FlaskConical } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { CtaBanner } from "@/components/sections/CtaBanner";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} (${project.category})`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <PageHeader
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Projects", href: "/portfolio" },
          { label: project.title },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Concept Project Disclaimer */}
          <Reveal>
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-200">
              <FlaskConical className="h-4 w-4 text-amber-300" />
              {project.conceptNote} &mdash; Representative demo architecture built by NEXORA TECHNOLOGIES
            </div>
          </Reveal>

          {/* Hero Visual */}
          <Reveal>
            <div className="glass-panel relative aspect-[16/9] overflow-hidden rounded-3xl">
              <Image
                src={project.image}
                alt={`${project.title} interface concept`}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Challenge / Solution / Specs */}
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <Reveal>
                <div className="glass-panel rounded-3xl p-8">
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                    Architectural Challenge
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-zinc-300">
                    {project.challenge}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="glass-panel rounded-3xl p-8">
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                    Engineered Solution
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-zinc-300">
                    {project.solution}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="lg:col-span-4">
              <div className="glass-panel rounded-3xl p-7">
                <div className="text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
                  Concept Metadata
                </div>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <dt className="text-zinc-400">Category</dt>
                    <dd className="font-medium text-white">{project.category}</dd>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <dt className="text-zinc-400">Status</dt>
                    <dd className="font-medium text-purple-300">Concept Demo</dd>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-3">
                    <dt className="text-zinc-400">Edition</dt>
                    <dd className="font-medium text-white">{project.year}</dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <div className="text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
                    Technology Stack
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white"
                  >
                    Build Something Similar
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/portfolio"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-300 transition hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Projects
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* More Concept Projects */}
          <div className="mt-20 border-t border-white/10 pt-14">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
              More Concept Projects
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/portfolio/${item.slug}`}
                  className="glass-panel glass-card-hover flex flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center"
                >
                  <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-2xl border border-white/10 sm:w-44">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                      {item.category} &bull; Concept
                    </span>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {item.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
