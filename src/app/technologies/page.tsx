import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "Explore the NEXORA TECHNOLOGIES stack across Frontend, Backend, Database, Design, and Cloud ecosystems.",
};

export default function TechnologiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Technology Ecosystem"
        title="Modern Foundations. Proven Scale."
        description="We pair expressive frontend frameworks with reliable server runtimes, structured data stores, collaborative design systems, and hyperscale cloud platforms."
        breadcrumbs={[{ label: "Technologies" }]}
      />
      <TechnologiesSection />
      <WhyChooseUsSection />
      <CtaBanner />
    </>
  );
}
