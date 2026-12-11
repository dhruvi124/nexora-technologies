export interface TechItem {
  name: string;
  role: string;
  badge: string;
}

export interface TechCategory {
  id: string;
  label: string;
  description: string;
  accent: "purple" | "cyan" | "blue";
  items: TechItem[];
}

export const TECH_ECOSYSTEM: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    description:
      "Component-driven interfaces, edge rendering, and GPU-accelerated motion systems.",
    accent: "cyan",
    items: [
      { name: "React", role: "Declarative UI library for interactive web systems", badge: "Re" },
      { name: "Next.js", role: "App Router, SSR, edge caching & full-stack routing", badge: "Nx" },
      { name: "HTML", role: "Semantic, accessible document structure", badge: "H5" },
      { name: "CSS", role: "Modern layouts, custom properties & glassmorphism", badge: "C3" },
      { name: "JavaScript", role: "Type-safe TypeScript & ESNext runtime logic", badge: "JS" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description:
      "High-throughput APIs, AI orchestration services, and scalable server logic.",
    accent: "purple",
    items: [
      { name: "Node.js", role: "Event-driven APIs, webhooks & real-time services", badge: "Nd" },
      { name: "Python", role: "Applied AI pipelines, data workflows & FastAPI", badge: "Py" },
      { name: "PHP", role: "Enterprise web backends & Laravel platforms", badge: "Ph" },
    ],
  },
  {
    id: "database",
    label: "Database",
    description:
      "ACID-compliant relational stores and flexible document databases tuned for scale.",
    accent: "blue",
    items: [
      { name: "MongoDB", role: "Flexible document modeling & horizontal scaling", badge: "Mg" },
      { name: "PostgreSQL", role: "Relational integrity, JSONB & vector indexing", badge: "Pg" },
      { name: "MySQL", role: "Battle-tested transactional web workloads", badge: "My" },
    ],
  },
  {
    id: "design",
    label: "Design",
    description:
      "Collaborative prototyping, tokenized design systems, and spatial UI exploration.",
    accent: "cyan",
    items: [
      { name: "Figma", role: "Design systems, interactive flows & dev handoff", badge: "Fg" },
      { name: "Adobe XD", role: "Rapid wireframing & multi-screen prototyping", badge: "Xd" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    description:
      "Multi-region cloud infrastructure, automated CI/CD, and zero-downtime resilience.",
    accent: "purple",
    items: [
      { name: "AWS", role: "Elastic compute, serverless & edge distribution", badge: "AW" },
      { name: "Azure", role: "Enterprise identity, hybrid cloud & AI services", badge: "Az" },
      { name: "Google Cloud", role: "Kubernetes, BigQuery & global edge networking", badge: "GC" },
    ],
  },
];
