import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions governing use of the NEXORA TECHNOLOGIES website and concept project materials.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Governance"
        title="Terms & Conditions"
        description="Terms governing your access to the NEXORA TECHNOLOGIES website, concept project demonstrations, and service information."
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel space-y-8 rounded-3xl p-8 sm:p-12 text-sm leading-relaxed text-zinc-300">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                1. Showcase &amp; Concept Demonstrations
              </h2>
              <p className="mt-3 text-zinc-400">
                Portfolio entries marked as &ldquo;Concept Project&rdquo; and team profiles labeled as placeholder demo identities are illustrative demonstrations created to showcase NEXORA TECHNOLOGIES design and engineering capabilities. They do not represent historical client endorsements.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                2. Intellectual Property
              </h2>
              <p className="mt-3 text-zinc-400">
                All custom visual assets, 3D scene compositions, copy, and source architectures published on this site remain the property of NEXORA TECHNOLOGIES unless governed by a separate written client agreement.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                3. Project Engagements
              </h2>
              <p className="mt-3 text-zinc-400">
                Submitting an inquiry through the website does not create a binding engineering contract. Formal scopes of work, timelines, deliverables, and pricing are established exclusively via mutually executed statements of work.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                4. Availability &amp; Updates
              </h2>
              <p className="mt-3 text-zinc-400">
                We reserve the right to update service descriptions, technical specifications, and these terms as our studio capabilities evolve.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
