export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: "Independent" | "Venture" | "Role";
  summary: string;
  focus: string[];
}

export interface LearningItem {
  id: string;
  title: string;
  area: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "pixel-aether",
    organization: "Pixel Aether",
    role: "Independent Technology & Software Development",
    period: "Configurable — Current",
    type: "Independent",
    summary:
      "Independent engineering practice focused on taking digital products from architecture through deployment and ongoing iteration.",
    focus: [
      "Full-stack development",
      "Client projects",
      "Product development",
      "Technical consulting",
      "Deployment and maintenance",
    ],
  },
  {
    id: "heropass",
    organization: "HeroPass",
    role: "Co-founder & Product Development",
    period: "Configurable — Venture",
    type: "Venture",
    summary:
      "Co-founded an early-stage membership and benefits platform for frontline professionals, leading product strategy and MVP engineering.",
    focus: [
      "Product strategy",
      "MVP development",
      "Merchant acquisition",
      "Partnership development",
      "Membership ecosystem",
    ],
  },
  {
    id: "brototype",
    organization: "Brototype",
    role: "ACE Team Coordinator",
    period: "Configurable — Role",
    type: "Role",
    summary:
      "Coordinated technical learning cohorts, team workflows, and communication to support student engineering growth.",
    focus: [
      "Technical coordination",
      "Communication",
      "Student development",
      "Team activities",
      "Technical mentoring and coordination",
    ],
  },
];

export const technicalEducation: LearningItem[] = [
  {
    id: "self-directed-systems",
    title: "Distributed Systems & Backend Architecture",
    area: "Self-Directed Engineering Study",
    period: "Ongoing",
    description:
      "Deep-dive exploration of microservices, Clean Architecture, message brokers, idempotency, distributed locking, and cloud observability.",
    highlights: [
      "Microservices & gRPC contracts",
      "Event-driven workflows with RabbitMQ",
      "Observability with Prometheus, Grafana, Loki & Tempo",
    ],
  },
  {
    id: "ai-appsec-research",
    title: "AI Engineering & Application Security",
    area: "Applied Research & Building",
    period: "Ongoing",
    description:
      "Hands-on experimentation with agentic workflows (LangGraph), vector retrieval (Pinecone), and automated application security validation.",
    highlights: [
      "Agentic orchestration & tool boundaries",
      "OWASP Top 10 & controlled security testing",
      "Context-aware automated code remediation",
    ],
  },
];
