import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquare } from "lucide-react";
import { NexoraLogo } from "@/components/layout/Navbar";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#040407]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <NexoraLogo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
              Building Tomorrow. Engineering Possibilities. We partner with ambitious teams to craft resilient software, spatial web interfaces, cloud platforms, and applied AI systems.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:hello@nexoratechnologies.example"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-cyan-400/40 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-cyan-400" />
                hello@nexoratechnologies.example
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-300">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>
                <Link href="/" className="transition hover:text-cyan-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-cyan-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className="transition hover:text-cyan-300">
                  Team (Demo)
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="transition hover:text-cyan-300">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/technologies" className="transition hover:text-cyan-300">
                  Technologies
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-300">
              Core Practices
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>
                <Link
                  href="/services/website-development"
                  className="transition hover:text-cyan-300"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mobile-app-development"
                  className="transition hover:text-cyan-300"
                >
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/artificial-intelligence"
                  className="transition hover:text-cyan-300"
                >
                  Artificial Intelligence
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cloud-computing"
                  className="transition hover:text-cyan-300"
                >
                  Cloud Computing &amp; Security
                </Link>
              </li>
              <li>
                <Link href="/services" className="inline-flex items-center gap-1 text-cyan-300 transition hover:text-cyan-200">
                  All 10 Services
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-zinc-300">
              Start a Conversation
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                <span>Global Remote Engineering Studio</span>
              </li>
              <li>
                <a
                  href="https://wa.me/0000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-cyan-300"
                >
                  <MessageSquare className="h-4 w-4 text-cyan-400" />
                  WhatsApp Direct (Placeholder)
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition hover:border-cyan-400/50 hover:bg-cyan-500/10"
            >
              Scope a Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} NEXORA TECHNOLOGIES. Concept agency showcase — demo projects &amp; placeholder profiles clearly labeled.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition hover:text-zinc-300">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition hover:text-zinc-300"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
