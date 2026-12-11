"use client";

import React from "react";
import Image from "next/image";
import { Info } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/team";
import {
  Reveal,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.22 8.22C14.37 8.22 13.48 9.24 13.01 9.99V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.01V13.36C13.01 13.02 13.04 12.69 13.14 12.45C13.41 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.58 8.84 21.93C9.34 22.02 9.52 21.71 9.52 21.44C9.52 21.2 9.51 20.39 9.51 19.53C7 20 6.35 18.9 6.15 18.32C6.04 18.03 5.55 17.13 5.12 16.89C4.77 16.7 4.27 16.23 5.11 16.22C5.9 16.21 6.47 16.96 6.66 17.27C7.57 18.84 9.02 18.4 9.6 18.13C9.69 17.46 9.95 17.01 10.24 16.75C8.02 16.49 5.69 15.61 5.69 11.7C5.69 10.59 6.08 9.67 6.72 8.96C6.62 8.7 6.27 7.64 6.82 6.21C6.82 6.21 7.66 5.94 9.57 7.26C10.37 7.03 11.22 6.92 12.07 6.92C12.92 6.92 13.77 7.03 14.57 7.26C16.48 5.93 17.32 6.21 17.32 6.21C17.87 7.64 17.52 8.7 17.42 8.96C18.06 9.67 18.45 10.58 18.45 11.7C18.45 15.62 16.11 16.49 13.88 16.75C14.25 17.07 14.57 17.69 14.57 18.66C14.57 20.04 14.56 21.15 14.56 21.44C14.56 21.71 14.74 22.03 15.25 21.93C19.14 20.58 22 16.74 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function TeamSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Leadership & Craft"
            title="Studio Practice Leads."
            description="Multidisciplinary architecture, spatial UI design, applied AI, and cloud security capabilities structured around senior ownership."
          />

          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs text-zinc-300">
              <Info className="h-3.5 w-3.5 text-cyan-300" />
              Placeholder demo identities shown for showcase layout
            </div>
          </Reveal>
        </div>

        <StaggerGrid className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <StaggerItem key={member.id}>
              <div className="glass-panel glass-card-hover flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6">
                <div>
                  <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070a14]">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                    {member.designation}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {member.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {member.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} LinkedIn`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    <LinkedInIcon />
                  </a>
                  <a
                    href={member.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} GitHub`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    <GitHubIcon />
                  </a>
                  <a
                    href={member.socials.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} X`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    <XIcon />
                  </a>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
