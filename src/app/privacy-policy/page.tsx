import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for NEXORA TECHNOLOGIES covering inquiry handling, technical telemetry, and data protection practices.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        description="How NEXORA TECHNOLOGIES handles contact form inquiries, technical telemetry, and visitor privacy."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel space-y-8 rounded-3xl p-8 sm:p-12 text-sm leading-relaxed text-zinc-300">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                1. Information We Collect
              </h2>
              <p className="mt-3 text-zinc-400">
                When you submit the project inquiry form on our Contact page, we process only the fields you voluntarily provide: your full name, email address, optional phone number, organization name, selected service, estimated budget, and project details.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                2. How Inquiries Are Processed
              </h2>
              <p className="mt-3 text-zinc-400">
                Inquiry payloads are validated server-side via our Next.js API route and forwarded strictly to the configured email or webhook transport when enabled by the site administrator. We do not sell, rent, or broker visitor contact details to third parties.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                3. Cookies &amp; Client Preferences
              </h2>
              <p className="mt-3 text-zinc-400">
                This application respects browser-level preferences such as <code className="text-cyan-300">prefers-reduced-motion</code> without requiring invasive tracking cookies.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                4. Data Requests &amp; Contact
              </h2>
              <p className="mt-3 text-zinc-400">
                To request deletion or correction of inquiry information you have submitted through a live deployment, contact{" "}
                <a
                  href="mailto:hello@nexoratechnologies.example"
                  className="text-cyan-300 underline underline-offset-4"
                >
                  hello@nexoratechnologies.example
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
