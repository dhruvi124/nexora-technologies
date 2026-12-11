import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with NEXORA TECHNOLOGIES. Submit your technical requirements or reach us through direct channels.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact NEXORA"
        title="Let's Architect What Comes Next."
        description="Share your product vision, service requirements, and timeline. Validated inquiries dispatch automatically once a live mail or webhook transport is configured."
        breadcrumbs={[{ label: "Contact" }]}
      />
      <ContactSection compactHeading />
    </>
  );
}
