import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our 10 core engineering and digital transformation services, from Next.js web development and mobile apps to applied AI, cloud computing, and cybersecurity.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Practice Areas"
        title="Ten Specialized Engineering & Design Capabilities."
        description="From high-velocity Next.js platforms and native mobile apps to cloud infrastructure, cybersecurity, and applied AI."
        breadcrumbs={[{ label: "Services" }]}
      />
      <ServicesSection
        eyebrow="Full Service Suite"
        title="Select A Practice To Inspect Scope & Architecture."
      />
      <ProcessSection />
      <CtaBanner />
    </>
  );
}
