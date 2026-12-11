import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the mission, vision, engineering philosophy, and delivery workflow behind NEXORA TECHNOLOGIES.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About NEXORA"
        title="Technology With A Vision."
        description="We exist at the intersection of creative direction and disciplined software engineering—building digital infrastructure that endures."
        breadcrumbs={[{ label: "About" }]}
      />
      <AboutSection showReadMore={false} />
      <WhyChooseUsSection />
      <ProcessSection />
      <CtaBanner />
    </>
  );
}
