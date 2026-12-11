export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  iconName:
    | "Globe"
    | "Smartphone"
    | "Code2"
    | "Layers"
    | "BrainCircuit"
    | "Cloud"
    | "ShieldCheck"
    | "ShoppingBag"
    | "Compass"
    | "Terminal";
  tagline: string;
  description: string;
  overview: string;
  deliverables: string[];
  capabilities: {
    title: string;
    detail: string;
  }[];
  stack: string[];
  idealFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Web Engineering",
    iconName: "Globe",
    tagline: "High-velocity web platforms engineered for brand authority and speed.",
    description:
      "Bespoke Next.js websites, interactive brand flagships, and edge-rendered web experiences built for global scale.",
    overview:
      "We architect ultra-fast, accessible, and search-optimized web platforms that merge expressive motion design with rock-solid frontend engineering. Every interface is crafted from first principles rather than off-the-shelf templates.",
    deliverables: [
      "Custom Next.js App Router architecture",
      "Interactive 3D & WebGL brand storytelling",
      "Technical SEO & Core Web Vitals optimization",
      "Headless CMS & multilingual content pipelines",
    ],
    capabilities: [
      {
        title: "Edge-First Rendering",
        detail: "Hybrid SSR, SSG, and incremental revalidation for near-instant global load times.",
      },
      {
        title: "Motion & Spatial UI",
        detail: "GPU-accelerated transitions and Three.js scenes with reduced-motion fallbacks.",
      },
      {
        title: "Design System Integration",
        detail: "Tokenized Tailwind architectures engineered for effortless long-term iteration.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js"],
    idealFor: "Enterprises, funded startups, and digital-first brands launching flagship web experiences.",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Platforms",
    iconName: "Smartphone",
    tagline: "Fluid iOS and Android applications built for tactile responsiveness.",
    description:
      "Native-grade mobile experiences featuring offline resilience, biometric security, and real-time synchronization.",
    overview:
      "Our mobile engineering practice creates cross-platform and native mobile applications that feel effortless in hand. From real-time telemetry to fluid gesture choreography, we focus on battery efficiency and reliability.",
    deliverables: [
      "iOS & Android production applications",
      "Offline-first local persistence & sync",
      "Push notification & telemetry pipelines",
      "App Store & Play Store release readiness",
    ],
    capabilities: [
      {
        title: "60fps Gesture Fidelity",
        detail: "Smooth navigation transitions and responsive micro-interactions across screen sizes.",
      },
      {
        title: "Secure Device Integration",
        detail: "Biometric authentication, encrypted local storage, and hardware sensor orchestration.",
      },
      {
        title: "Modular Release Pipelines",
        detail: "Automated beta distribution and telemetry-driven crash diagnostics.",
      },
    ],
    stack: ["React Native", "TypeScript", "Swift", "Kotlin", "GraphQL"],
    idealFor: "Consumer platforms, logistics networks, and SaaS teams expanding onto mobile devices.",
  },
  {
    slug: "software-development",
    title: "Software Development",
    shortTitle: "Custom Software",
    iconName: "Code2",
    tagline: "Mission-critical systems tailored to complex operational workflows.",
    description:
      "End-to-end custom software, API ecosystems, and internal platforms engineered for maintainability and throughput.",
    overview:
      "When off-the-shelf tools limit your velocity, we design and build bespoke software systems around your exact domain logic—combining clean API contracts, automated testing, and resilient backend services.",
    deliverables: [
      "Multi-tenant SaaS backends & admin consoles",
      "REST & GraphQL API gateway design",
      "Event-driven microservices & job queues",
      "Comprehensive automated test suites",
    ],
    capabilities: [
      {
        title: "Domain-Driven Architecture",
        detail: "Clean module boundaries that evolve smoothly as business rules mature.",
      },
      {
        title: "Observability Built In",
        detail: "Structured logging, tracing hooks, and health endpoints from day one.",
      },
      {
        title: "Zero-Downtime Migrations",
        detail: "Backward-compatible schema and API versioning strategies.",
      },
    ],
    stack: ["Node.js", "Python", "PostgreSQL", "TypeScript", "Docker"],
    idealFor: "Organizations replacing fragmented spreadsheets or legacy monoliths with unified software.",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "Product Design",
    iconName: "Layers",
    tagline: "Human-centered interfaces shaped by clarity, depth, and precision.",
    description:
      "Research-backed user journeys, interactive Figma prototypes, and scalable design systems for web and mobile.",
    overview:
      "Great engineering deserves intuitive design. We map complex user workflows into calm, high-contrast interfaces, validating hierarchy and usability through interactive prototypes before writing production code.",
    deliverables: [
      "User journey mapping & information architecture",
      "Interactive high-fidelity Figma prototypes",
      "Component libraries & design tokens",
      "WCAG accessibility & contrast audits",
    ],
    capabilities: [
      {
        title: "Systems Thinking",
        detail: "Reusable tokens, spacing scales, and interactive states documented for engineers.",
      },
      {
        title: "Rapid Prototyping",
        detail: "Clickable flows that align stakeholders early and eliminate guesswork.",
      },
      {
        title: "Conversion & Clarity",
        detail: "Intentional typography and visual hierarchy that reduce cognitive load.",
      },
    ],
    stack: ["Figma", "Adobe XD", "Framer Motion", "Design Tokens"],
    idealFor: "Product teams launching new digital products or modernizing complex enterprise dashboards.",
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    shortTitle: "Applied AI",
    iconName: "BrainCircuit",
    tagline: "Practical AI workflows, RAG pipelines, and intelligent automation.",
    description:
      "Production-grade LLM integrations, semantic search, predictive analytics, and custom AI agents with guardrails.",
    overview:
      "We help businesses move beyond AI hype into measurable utility. Whether building document intelligence pipelines, domain-specific copilots, or automated classification workflows, we engineer AI systems with observability and human-in-the-loop controls.",
    deliverables: [
      "Retrieval-Augmented Generation (RAG) knowledge systems",
      "Workflow automation & intelligent triage agents",
      "Evaluation harnesses & prompt versioning",
      "Vector indexing & latency optimization",
    ],
    capabilities: [
      {
        title: "Grounded Responses",
        detail: "Citation-backed retrieval pipelines to minimize hallucinations on private knowledge bases.",
      },
      {
        title: "Cost & Latency Tuning",
        detail: "Smart model routing, semantic caching, and streaming UI responses.",
      },
      {
        title: "Safety & Governance",
        detail: "Role-aware data access, PII redaction, and auditable model telemetry.",
      },
    ],
    stack: ["Python", "Node.js", "PostgreSQL", "Vector Search", "Next.js"],
    idealFor: "Knowledge-intensive businesses automating research, support, and operational intelligence.",
  },
  {
    slug: "cloud-computing",
    title: "Cloud Computing",
    shortTitle: "Cloud Architecture",
    iconName: "Cloud",
    tagline: "Resilient, auto-scaling infrastructure across AWS, Azure, and GCP.",
    description:
      "Cloud-native infrastructure, Infrastructure as Code, container orchestration, and CI/CD automation.",
    overview:
      "We design cloud topologies that balance reliability, security, and predictable cost. Using declarative Infrastructure as Code, every environment from staging to global production remains reproducible and auditable.",
    deliverables: [
      "Multi-region cloud architecture blueprints",
      "CI/CD deployment & rollback pipelines",
      "Containerization & serverless compute setup",
      "Cost monitoring & autoscaling policies",
    ],
    capabilities: [
      {
        title: "Infrastructure as Code",
        detail: "Version-controlled environments that prevent configuration drift.",
      },
      {
        title: "High Availability",
        detail: "Automated health checks, failover routing, and immutable artifact deployments.",
      },
      {
        title: "FinOps Visibility",
        detail: "Right-sized compute clusters and proactive budget alerting.",
      },
    ],
    stack: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "GitHub Actions"],
    idealFor: "Growing platforms requiring zero-downtime deployments and elastic compute capacity.",
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    shortTitle: "Security Engineering",
    iconName: "ShieldCheck",
    tagline: "Proactive defense, secure architecture, and continuous hardening.",
    description:
      "Application security reviews, zero-trust access design, encryption standards, and API protection.",
    overview:
      "Security is embedded across every layer of our engineering lifecycle—not bolted on after launch. We audit attack surfaces, harden authentication flows, and implement defense-in-depth controls for sensitive workloads.",
    deliverables: [
      "Application & API threat modeling",
      "OWASP Top 10 remediation & hardening",
      "OAuth2 / OIDC & RBAC access architecture",
      "Secrets management & dependency auditing",
    ],
    capabilities: [
      {
        title: "Zero-Trust Boundaries",
        detail: "Least-privilege service credentials, signed tokens, and strict input validation.",
      },
      {
        title: "Data Protection",
        detail: "Encryption in transit and at rest with modern key rotation practices.",
      },
      {
        title: "Continuous Hygiene",
        detail: "Automated vulnerability scanning integrated directly into CI workflows.",
      },
    ],
    stack: ["OAuth2", "TLS", "Cloud IAM", "WAF", "Static Analysis"],
    idealFor: "Fintech, healthcare, and B2B SaaS platforms handling regulated or sensitive user data.",
  },
  {
    slug: "e-commerce-solutions",
    title: "E-Commerce Solutions",
    shortTitle: "Commerce Systems",
    iconName: "ShoppingBag",
    tagline: "Headless storefronts engineered for speed and frictionless checkout.",
    description:
      "Custom digital commerce architectures, inventory sync, multi-currency checkout, and conversion-focused UX.",
    overview:
      "Modern commerce demands sub-second browsing and adaptable merchandising. We build headless storefronts and custom order management integrations that elevate brand storytelling while keeping checkout effortless.",
    deliverables: [
      "Headless storefront UI & dynamic product filtering",
      "Payment gateway & tax engine integrations",
      "Real-time inventory & ERP synchronization",
      "Analytics funnel & retention instrumentation",
    ],
    capabilities: [
      {
        title: "Sub-Second Merchandising",
        detail: "Instant search, faceted filtering, and edge-cached catalog pages.",
      },
      {
        title: "Flexible Checkout Flows",
        detail: "Localized currencies, subscriptions, and modular shipping rules.",
      },
      {
        title: "Operational Sync",
        detail: "Reliable webhooks connecting fulfillment, CRM, and warehouse APIs.",
      },
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Stripe API", "Edge Caching"],
    idealFor: "Direct-to-consumer brands and B2B distributors outgrowing rigid storefront templates.",
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    shortTitle: "Modernization",
    iconName: "Compass",
    tagline: "Modernizing legacy ecosystems into cohesive, future-ready platforms.",
    description:
      "Strategic system modernization, workflow digitization, legacy data migration, and cross-team enablement.",
    overview:
      "Digital transformation succeeds when technology aligns with how people actually work. We guide organizations through phased modernization—de-risking migrations from aging infrastructure without disrupting daily operations.",
    deliverables: [
      "Legacy system audit & modernization roadmap",
      "Strangler-fig incremental migration architecture",
      "Unified data pipelines & reporting hubs",
      "Team training & operational documentation",
    ],
    capabilities: [
      {
        title: "Phased De-Risking",
        detail: "Incremental cutovers that keep mission-critical operations uninterrupted.",
      },
      {
        title: "Unified Data Layer",
        detail: "Bridging siloed databases into clean, queryable operational APIs.",
      },
      {
        title: "Measurable Adoption",
        detail: "Intuitive tools designed alongside operational stakeholders.",
      },
    ],
    stack: ["Cloud Migration", "APIs", "Python", "PostgreSQL", "Next.js"],
    idealFor: "Established enterprises retiring fragmented legacy tools and manual bottlenecks.",
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    shortTitle: "Tech Advisory",
    iconName: "Terminal",
    tagline: "Senior architectural guidance for high-stakes technology decisions.",
    description:
      "Technical due diligence, architecture reviews, build-vs-buy advisory, and engineering roadmap strategy.",
    overview:
      "Before committing months of engineering budget, clarity matters. Our principal architects partner with founders and technology leaders to evaluate trade-offs, validate scalability assumptions, and chart pragmatic execution plans.",
    deliverables: [
      "System architecture & scalability reviews",
      "Technology stack & vendor evaluations",
      "Technical due diligence & risk reports",
      "Engineering hiring & delivery roadmaps",
    ],
    capabilities: [
      {
        title: "Unbiased Trade-Off Analysis",
        detail: "Clear cost, complexity, and timeline comparisons before you build.",
      },
      {
        title: "Bottleneck Diagnostics",
        detail: "Pinpointing database, caching, and frontend performance constraints.",
      },
      {
        title: "Executive Alignment",
        detail: "Translating architectural realities into clear business milestones.",
      },
    ],
    stack: ["Architecture", "Cloud FinOps", "Security", "Performance"],
    idealFor: "CTOs, product leaders, and founders navigating major platform or scaling decisions.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
