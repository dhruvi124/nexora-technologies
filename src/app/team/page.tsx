import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { TeamSection } from "@/components/sections/TeamSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Representative studio leadership roles and core technical practices at NEXORA TECHNOLOGIES (placeholder demo profiles).",
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Studio Leadership"
        title="Multidisciplinary Engineering & Design."
        description="Placeholder demo profiles illustrating how NEXORA TECHNOLOGIES organizes systems architecture, 3D creative direction, applied AI, and cloud security."
        breadcrumbs={[{ label: "Team" }]}
      />
      <TeamSection />
      <ProcessSection />
      <CtaBanner />
    </>
  );
}
