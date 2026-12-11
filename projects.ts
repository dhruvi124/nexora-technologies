export type ProjectCategory =
  | "Business Websites"
  | "E-Commerce Platforms"
  | "Mobile Applications"
  | "SaaS Platforms"
  | "AI Solutions";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  isConcept: true;
  conceptNote: string;
  summary: string;
  challenge: string;
  solution: string;
  image: string;
  accentColor: "purple" | "cyan" | "blue";
  stack: string[];
  highlights: string[];
  year: string;
}

export const PROJECT_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Business Websites",
  "E-Commerce Platforms",
  "Mobile Applications",
  "SaaS Platforms",
  "AI Solutions",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "aether-quantum-enterprise",
    title: "Aether Dynamics Flagship",
    category: "Business Websites",
    isConcept: true,
    conceptNote: "Concept Project — Architectural Showcase",
    summary:
      "Futuristic corporate flagship concept for a spatial computing hardware brand with real-time WebGL product storytelling.",
    challenge:
      "Present deep technical hardware specifications through an interactive web narrative without sacrificing mobile frame rates or page speed.",
    solution:
      "Designed a progressive Next.js App Router experience pairing lightweight Three.js geometry with crisp editorial typography and reduced-motion fallbacks.",
    image: "/images/projects/aether-web.svg",
    accentColor: "purple",
    stack: ["Next.js", "TypeScript", "Three.js", "Framer Motion", "Tailwind CSS"],
    highlights: [
      "Interactive product showcase with scroll-linked depth",
      "Modular specification matrix and investor briefing hub",
      "Sub-second initial shell render with deferred 3D hydration",
    ],
    year: "2026 Concept",
  },
  {
    slug: "veloce-headless-commerce",
    title: "Veloce Modular Storefront",
    category: "E-Commerce Platforms",
    isConcept: true,
    conceptNote: "Concept Project — Headless Commerce",
    summary:
      "High-contrast headless e-commerce platform concept built for limited-edition hardware and industrial design goods.",
    challenge:
      "Eliminate slow catalog filtering and rigid checkout templates during high-concurrency product drops.",
    solution:
      "Architected an edge-cached storefront with instant faceted search, live stock reservation states, and an animated slide-over bag experience.",
    image: "/images/projects/veloce-commerce.svg",
    accentColor: "cyan",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Stripe API"],
    highlights: [
      "Instant multi-attribute filtering across catalog variants",
      "Optimistic cart state with real-time inventory checks",
      "Streamlined 2-step checkout architecture",
    ],
    year: "2026 Concept",
  },
  {
    slug: "pulsegrid-mobile-companion",
    title: "PulseGrid Field OS",
    category: "Mobile Applications",
    isConcept: true,
    conceptNote: "Concept Project — Mobile Product",
    summary:
      "Cross-platform mobile application concept for distributed energy technicians featuring offline diagnostics and live telemetry.",
    challenge:
      "Enable field engineers in low-connectivity zones to inspect node health, capture schematics, and sync updates reliably.",
    solution:
      "Created an offline-first mobile interface with high-contrast dark mode ergonomics, gesture-driven inspection cards, and automatic conflict-free sync.",
    image: "/images/projects/pulsegrid-mobile.svg",
    accentColor: "blue",
    stack: ["React Native", "TypeScript", "GraphQL", "SQLite Sync", "AWS"],
    highlights: [
      "Offline diagnostic queue with automatic background sync",
      "Tactile dark UI tuned for outdoor & low-light legibility",
      "Real-time alert routing and technician dispatch views",
    ],
    year: "2026 Concept",
  },
  {
    slug: "stratos-cloud-control",
    title: "Stratos Cloud Control",
    category: "SaaS Platforms",
    isConcept: true,
    conceptNote: "Concept Project — Multi-Tenant SaaS",
    summary:
      "Unified multi-cloud observability and deployment control plane concept for distributed engineering teams.",
    challenge:
      "Consolidate fragmented cluster metrics, release pipelines, and cost anomalies into one calm, actionable workspace.",
    solution:
      "Engineered a high-density SaaS console featuring role-based workspaces, real-time log streaming layouts, and anomaly drill-down drawers.",
    image: "/images/projects/stratos-saas.svg",
    accentColor: "purple",
    stack: ["React", "Next.js", "Python", "PostgreSQL", "Google Cloud"],
    highlights: [
      "Multi-region infrastructure topology visualizer",
      "FinOps spend anomaly timelines with budget thresholds",
      "Keyboard-first command palette navigation",
    ],
    year: "2026 Concept",
  },
  {
    slug: "synapse-rag-copilot",
    title: "Synapse Enterprise AI",
    category: "AI Solutions",
    isConcept: true,
    conceptNote: "Concept Project — Applied AI Platform",
    summary:
      "Citation-grounded AI knowledge copilot concept that turns internal engineering docs and compliance policies into instant answers.",
    challenge:
      "Help enterprise teams query thousands of technical documents with verifiable source citations and strict permission boundaries.",
    solution:
      "Designed a streaming RAG workspace pairing semantic vector retrieval with inline source verification cards and latency telemetry.",
    image: "/images/projects/synapse-ai.svg",
    accentColor: "cyan",
    stack: ["Python", "Next.js", "PostgreSQL", "Vector Search", "Azure"],
    highlights: [
      "Inline citation cards linked directly to source passages",
      "Department-scoped access control and audit logs",
      "Prompt evaluation workbench for quality assurance",
    ],
    year: "2026 Concept",
  },
  {
    slug: "orion-fintech-portal",
    title: "Orion Treasury Portal",
    category: "Business Websites",
    isConcept: true,
    conceptNote: "Concept Project — Enterprise Web",
    summary:
      "Editorial corporate web experience and interactive product tour concept for a cross-border B2B treasury infrastructure provider.",
    challenge:
      "Communicate complex multi-currency liquidity routing clearly to CFOs and developer teams simultaneously.",
    solution:
      "Built dual-track narrative sections featuring interactive API previews alongside clean executive architecture diagrams.",
    image: "/images/projects/orion-web.svg",
    accentColor: "blue",
    stack: ["Next.js", "TypeScript", "Framer Motion", "Figma", "AWS"],
    highlights: [
      "Interactive API playground & sandbox preview blocks",
      "Clear compliance & security posture documentation hub",
      "Precision Swiss-grid layout with glassmorphic depth",
    ],
    year: "2026 Concept",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
