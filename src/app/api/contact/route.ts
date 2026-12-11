import { NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  company?: string;
  serviceRequired?: string;
  projectBudget?: string;
  projectDetails?: string;
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const fullName = body.fullName?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  const serviceRequired = body.serviceRequired?.trim() ?? "";
  const projectBudget = body.projectBudget?.trim() ?? "";
  const projectDetails = body.projectDetails?.trim() ?? "";

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName = "Full name must be at least 2 characters.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "A valid email address is required.";
  }
  if (phone && phone.length < 7) {
    fieldErrors.phone = "Phone number must be at least 7 characters.";
  }
  if (!serviceRequired) {
    fieldErrors.serviceRequired = "Please select a service.";
  }
  if (projectDetails.length < 20) {
    fieldErrors.projectDetails =
      "Project details must be at least 20 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Validation failed. Please check your form inputs.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  const resendApiKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL;
  const contactFromEmail =
    process.env.CONTACT_FROM_EMAIL || "NEXORA Contact <onboarding@resend.dev>";

  // Option 1: Real webhook delivery if configured
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "nexora-technologies-web",
          receivedAt: new Date().toISOString(),
          fullName,
          email,
          phone,
          company,
          serviceRequired,
          projectBudget,
          projectDetails,
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "The configured delivery webhook returned an error. Please try direct email.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Your inquiry was delivered to our engineering desk webhook.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Failed to reach the configured delivery webhook. Please try direct email.",
        },
        { status: 502 }
      );
    }
  }

  // Option 2: Real Resend email delivery if configured
  if (resendApiKey && contactToEmail) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: contactFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[NEXORA Inquiry] ${serviceRequired} — ${fullName}`,
          text: [
            `Full Name: ${fullName}`,
            `Email: ${email}`,
            `Phone: ${phone || "Not provided"}`,
            `Company: ${company || "Not provided"}`,
            `Service Required: ${serviceRequired}`,
            `Project Budget: ${projectBudget || "Not specified"}`,
            "",
            "Project Details:",
            projectDetails,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Email provider rejected delivery. Please check RESEND_API_KEY and sender domain settings.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Your inquiry has been delivered via email.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Network failure contacting the email delivery provider.",
        },
        { status: 502 }
      );
    }
  }

  // Honest fallback: never claim delivery happened when no live transport is configured
  return NextResponse.json(
    {
      ok: false,
      code: "DELIVERY_NOT_CONFIGURED",
      message:
        "No live email or webhook transport is configured yet (set CONTACT_WEBHOOK_URL or RESEND_API_KEY + CONTACT_TO_EMAIL in .env.local). Your message has NOT been sent.",
    },
    { status: 503 }
  );
}
