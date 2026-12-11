import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Portfolio & Concept Projects",
  description:
    "Explore NEXORA TECHNOLOGIES concept architectures across Business Websites, E-Commerce Platforms, Mobile Applications, SaaS Platforms, and AI Solutions.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Concept Portfolio"
        title="Digital Product Architectures."
        description="Filter our concept builds across business web platforms, headless commerce, mobile companions, multi-tenant SaaS, and applied AI."
        breadcrumbs={[{ label: "Projects" }]}
      />
      <ProjectsSection showFilters />
      <CtaBanner />
    </>
  );
}
