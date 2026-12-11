export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  expertise: string[];
  bio: string;
  avatar: string;
  socials: {
    linkedin: string;
    github: string;
    x: string;
  };
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "demo-1",
    name: "Aarav Mehta (Demo Profile)",
    designation: "Principal Systems Architect",
    expertise: ["Next.js", "Distributed Cloud", "Security"],
    bio: "Placeholder profile representing lead full-stack architecture, cloud resilience, and platform scalability direction.",
    avatar: "/images/team/member-1.svg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      x: "https://x.com",
    },
  },
  {
    id: "demo-2",
    name: "Elena Vance (Demo Profile)",
    designation: "Creative Director & 3D Lead",
    expertise: ["WebGL / Three.js", "UI/UX Systems", "Motion"],
    bio: "Placeholder profile representing spatial web direction, interactive brand storytelling, and design-system craft.",
    avatar: "/images/team/member-2.svg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      x: "https://x.com",
    },
  },
  {
    id: "demo-3",
    name: "Marcus Chen (Demo Profile)",
    designation: "Head of Applied AI & Data",
    expertise: ["Python", "RAG Pipelines", "PostgreSQL"],
    bio: "Placeholder profile representing applied machine learning, semantic search systems, and evaluation engineering.",
    avatar: "/images/team/member-3.svg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      x: "https://x.com",
    },
  },
  {
    id: "demo-4",
    name: "Sana Al-Mansoor (Demo Profile)",
    designation: "Director of Cloud & DevSecOps",
    expertise: ["AWS / Azure / GCP", "Zero-Trust", "CI/CD"],
    bio: "Placeholder profile representing multi-cloud infrastructure automation, observability, and application hardening.",
    avatar: "/images/team/member-4.svg",
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      x: "https://x.com",
    },
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    summary:
      "Deep-dive workshops to map business goals, technical constraints, user needs, and measurable success criteria.",
    deliverable: "Scope & Architecture Brief",
  },
  {
    step: "02",
    title: "Strategy",
    summary:
      "Selecting the optimal technology stack, data model, security posture, and phased delivery milestones.",
    deliverable: "Technical Blueprint & Roadmap",
  },
  {
    step: "03",
    title: "UI/UX Design",
    summary:
      "Crafting interactive wireframes, high-contrast visual systems, and motion prototypes validated before build.",
    deliverable: "Interactive Design System",
  },
  {
    step: "04",
    title: "Development",
    summary:
      "Clean, modular engineering across frontend, backend APIs, AI workflows, and cloud infrastructure.",
    deliverable: "Production-Ready Codebase",
  },
  {
    step: "05",
    title: "Testing",
    summary:
      "Automated verification, responsive cross-device checks, accessibility audits, and performance profiling.",
    deliverable: "QA & Security Sign-Off",
  },
  {
    step: "06",
    title: "Launch",
    summary:
      "Zero-downtime deployment, telemetry monitoring, documentation handoff, and post-launch optimization.",
    deliverable: "Live Rollout & Handover",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Modern Technology",
    description:
      "Production-proven frameworks—Next.js, TypeScript, cloud-native APIs, and applied AI—chosen for longevity over hype.",
    iconName: "Cpu" as const,
  },
  {
    title: "Creative Thinking",
    description:
      "Distinctive digital experiences combining spatial 3D storytelling, refined typography, and purposeful interaction.",
    iconName: "Sparkles" as const,
  },
  {
    title: "Quality Development",
    description:
      "Clean, typed, maintainable architecture backed by rigorous code standards, automated builds, and semantic markup.",
    iconName: "CheckCircle2" as const,
  },
  {
    title: "User-Focused Design",
    description:
      "Every interface is shaped around clarity, accessibility, and effortless task completion across desktop and mobile.",
    iconName: "Users" as const,
  },
  {
    title: "Reliable Support",
    description:
      "Transparent communication, structured handover documentation, and dependable post-launch engineering continuity.",
    iconName: "LifeBuoy" as const,
  },
  {
    title: "Scalable Solutions",
    description:
      "Modular foundations designed to handle traffic spikes, multi-region growth, and evolving product roadmaps.",
    iconName: "TrendingUp" as const,
  },
];
