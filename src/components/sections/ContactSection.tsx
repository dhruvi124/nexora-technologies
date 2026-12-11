"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  Send,
  ShieldAlert,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  serviceRequired: string;
  projectBudget: string;
  projectDetails: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  serviceRequired: SERVICES[0].title,
  projectBudget: "$15,000 - $35,000",
  projectDetails: "",
};

const BUDGET_OPTIONS = [
  "Under $15,000",
  "$15,000 - $35,000",
  "$35,000 - $75,000",
  "$75,000+",
  "Ongoing Advisory / Retainer",
];

type SubmitStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "delivered"; message: string }
  | { type: "unconfigured"; message: string }
  | { type: "error"; message: string };

export function ContactSection({ compactHeading = false }: { compactHeading?: boolean }) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });

  const validate = (values: FormState) => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (values.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errors.email = "Please enter a valid work or personal email address.";
    }
    if (values.phone.trim() && values.phone.trim().length < 7) {
      errors.phone = "Please provide a valid phone number or leave blank.";
    }
    if (!values.serviceRequired) {
      errors.serviceRequired = "Please select a service.";
    }
    if (values.projectDetails.trim().length < 20) {
      errors.projectDetails =
        "Please share at least 20 characters about your project scope and timeline.";
    }
    return errors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof FormState]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
        fieldErrors?: Partial<Record<keyof FormState, string>>;
      };

      if (response.ok && payload.ok) {
        setStatus({
          type: "delivered",
          message:
            payload.message ||
            "Your inquiry was delivered to our configured endpoint.",
        });
        setForm(INITIAL_FORM);
        setFieldErrors({});
        return;
      }

      if (payload.fieldErrors) {
        setFieldErrors(payload.fieldErrors);
      }

      if (payload.code === "DELIVERY_NOT_CONFIGURED") {
        setStatus({
          type: "unconfigured",
          message:
            payload.message ||
            "Form validation passed, but live email/webhook delivery is not configured on this server yet.",
        });
        return;
      }

      setStatus({
        type: "error",
        message:
          payload.message ||
          "Unable to deliver your message right now. Please try direct email.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while contacting the server. Please verify your connection or use the direct email link.",
      });
    }
  };

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!compactHeading && (
          <SectionHeading
            eyebrow="Start A Project"
            title="Let's Architect What Comes Next."
            description="Share your product goals, timeline, and technical requirements. Live delivery activates automatically once a mail or webhook provider is configured."
          />
        )}

        <div className={`${compactHeading ? "" : "mt-14"} grid gap-10 lg:grid-cols-12`}>
          {/* Contact Information Sidebar */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="glass-panel rounded-3xl p-7 sm:p-8">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                Direct Channels
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                Prefer reaching out directly? Use the links below or inspect our backend API integration notes.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href="mailto:hello@nexoratechnologies.example"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/40 hover:bg-white/[0.06]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-medium tracking-wider text-zinc-400 uppercase">
                      Email Studio
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-white break-all">
                      hello@nexoratechnologies.example
                    </div>
                  </div>
                </a>

                <a
                  href="https://wa.me/0000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-purple-400/40 hover:bg-white/[0.06]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
                    <MessageSquare className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-medium tracking-wider text-zinc-400 uppercase">
                      WhatsApp (Placeholder)
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      Connect via WhatsApp Business Link
                    </div>
                  </div>
                </a>
              </div>

              <div className="mt-7 rounded-2xl border border-white/10 bg-[#05070e] p-4 text-xs leading-relaxed text-zinc-400">
                <div className="flex items-center gap-2 font-semibold text-zinc-200">
                  <ShieldAlert className="h-4 w-4 text-cyan-300" />
                  Honest Delivery Guarantee
                </div>
                <p className="mt-1.5">
                  This contact form validates against <code className="text-cyan-300">/api/contact</code> and never fakes delivery. Set <code className="text-purple-300">CONTACT_WEBHOOK_URL</code> or <code className="text-purple-300">RESEND_API_KEY</code> + <code className="text-purple-300">CONTACT_TO_EMAIL</code> in <code className="text-zinc-200">.env.local</code> for live dispatch.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Inquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-7 sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Jordan Taylor"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#060812] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400/70"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jordan@company.com"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#060812] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400/70"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 019-2834"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#060812] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400/70"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Acme Systems Inc."
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#060812] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400/70"
                  />
                </div>

                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Service Required *
                  </label>
                  <select
                    id="serviceRequired"
                    name="serviceRequired"
                    value={form.serviceRequired}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#060812] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/70"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.slug} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="projectBudget"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Project Budget
                  </label>
                  <select
                    id="projectBudget"
                    name="projectBudget"
                    value={form.projectBudget}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#060812] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/70"
                  >
                    {BUDGET_OPTIONS.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="projectDetails"
                  className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                >
                  Project Details *
                </label>
                <textarea
                  id="projectDetails"
                  name="projectDetails"
                  rows={5}
                  required
                  value={form.projectDetails}
                  onChange={handleChange}
                  placeholder="Tell us about your goals, target launch window, and key technical requirements..."
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#060812] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-cyan-400/70"
                />
                {fieldErrors.projectDetails && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.projectDetails}
                  </p>
                )}
              </div>

              {/* Honest Status Feedback */}
              {status.type === "delivered" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === "unconfigured" && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-sm text-amber-100"
                >
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <div>
                    <div className="font-semibold">
                      Validation Passed &mdash; Backend Delivery Not Configured
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-amber-200/85">
                      {status.message}
                    </p>
                  </div>
                </div>
              )}

              {status.type === "error" && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-400/35 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-zinc-500">
                  All fields marked with * are validated before dispatch.
                </p>

                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(139,92,246,0.4)] transition hover:shadow-[0_0_38px_rgba(34,211,238,0.5)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status.type === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Validating &amp; Sending...
                    </>
                  ) : (
                    <>
                      Submit Inquiry
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
