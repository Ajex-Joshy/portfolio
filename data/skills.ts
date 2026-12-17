export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces, state synchronization, and real-time client experiences.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "React Query",
      "Tailwind CSS",
      "Vite",
      "WebSockets",
      "Server-Sent Events",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Service boundaries, APIs, and authentication protocols.",
    items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "JWT", "OAuth"],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational integrity, document stores, and in-memory coordination.",
    items: ["MongoDB", "PostgreSQL", "Redis"],
  },
  {
    id: "ai-engineering",
    title: "AI Engineering",
    description: "Model orchestration, stateful agent graphs, and semantic retrieval.",
    items: [
      "OpenAI",
      "Azure OpenAI",
      "Claude",
      "Gemini",
      "LangChain",
      "LangGraph",
      "RAG",
      "Vercel AI SDK",
      "Pinecone",
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    description: "Containerization, cloud provisioning, and automated delivery.",
    items: ["Docker", "AWS", "GitHub Actions", "Terraform", "CI/CD"],
  },
  {
    id: "engineering",
    title: "Engineering",
    description: "Foundational architecture patterns and problem-solving disciplines.",
    items: [
      "Microservices",
      "Event-driven architecture",
      "Distributed systems",
      "System design",
      "API design",
      "Data structures and algorithms",
    ],
  },
];
