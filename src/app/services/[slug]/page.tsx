import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getServiceBySlug, SERVICES } from "@/data/services";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  DynamicIcon,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { CtaBanner } from "@/components/sections/CtaBanner";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    3
  );

  return (
    <>
      <PageHeader
        eyebrow="Service Specification"
        title={service.title}
        description={service.tagline}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Overview & Capabilities */}
            <div className="space-y-8 lg:col-span-8">
              <Reveal>
                <div className="glass-panel rounded-3xl p-8 sm:p-10">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                      <DynamicIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold tracking-[0.2em] text-purple-300 uppercase">
                        {service.shortTitle}
                      </div>
                      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                        Architectural Overview
                      </h2>
                    </div>
                  </div>
                  <p className="mt-6 text-base leading-relaxed text-zinc-300">
                    {service.overview}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    <strong className="text-white">Best suited for:</strong>{" "}
                    {service.idealFor}
                  </p>
                </div>
              </Reveal>

              <StaggerGrid className="grid gap-5 sm:grid-cols-3">
                {service.capabilities.map((cap) => (
                  <StaggerItem key={cap.title}>
                    <div className="glass-panel glass-card-hover h-full rounded-2xl p-6">
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {cap.detail}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            {/* Deliverables & Stack Sidebar */}
            <Reveal delay={0.1} className="space-y-6 lg:col-span-4">
              <div className="glass-panel rounded-3xl p-7">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                  Key Deliverables
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <div className="text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
                    Typical Stack
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.stack.map((tech) => (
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
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:shadow-[0_0_28px_rgba(34,211,238,0.4)]"
                  >
                    Discuss {service.shortTitle}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-300 transition hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    All Services
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Related Services */}
          <div className="mt-20 border-t border-white/10 pt-14">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
              Explore Related Practices
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {otherServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="glass-panel glass-card-hover rounded-2xl p-6"
                >
                  <div className="flex items-center gap-3">
                    <DynamicIcon
                      name={rel.iconName}
                      className="h-5 w-5 text-cyan-300"
                    />
                    <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                      {rel.title}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-zinc-400">
                    {rel.description}
                  </p>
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
