export type ProjectStatus =
  | "Live"
  | "Completed"
  | "MVP"
  | "Currently Building"
  | "Concept"
  | "Archived";

export interface CodeExcerpt {
  title: string;
  language: string;
  filename: string;
  description: string;
  code: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  layer: "edge" | "service" | "async" | "data" | "observability";
}

export interface ProjectVideo {
  title: string;
  url: string;
  youtubeId: string;
}

export interface ProjectCaseStudy {
  overview: string;
  originStory?: {
    title: string;
    paragraphs: string[];
    teamPhotoUrl?: string;
    teamPhotoAlt?: string;
    teamPhotoCaption?: string;
  };
  videos?: ProjectVideo[];
  problemStatement: string;
  productThinking: string;
  architecture: {
    summary: string;
    highlights: string[];
    imageUrl?: string;
    imageAlt?: string;
    diagramType:
      | "spotq-microservices"
      | "stab-pipeline"
      | "jersey-rag"
      | "heropass-flow"
      | "parkplus-exploration";
  };
  technologyChoices: {
    name: string;
    reason: string;
  }[];
  implementation: {
    summary: string;
    points: string[];
  };
  challenges: {
    title: string;
    detail: string;
  }[];
  engineeringDecisions: {
    decision: string;
    tradeoff: string;
  }[];
  outcomesAndLearnings: string[];
  codeExcerpts?: CodeExcerpt[];
  /** Used specifically for STAB to distinguish implemented vs planned */
  capabilityRoadmap?: {
    implemented: string[];
    planned: string[];
  };
  /** Used for STAB safety & authorization boundaries */
  safetyBoundaries?: string[];
  /** Used for Park Plus discontinuation analysis */
  discontinuationNotes?: {
    validationFindings: string[];
    whyDiscontinued: string[];
  };
}

export interface Project {
  order: string;
  slug: string;
  name: string;
  /** Optional configurable brand note (e.g., HeroPass future rename) */
  configurableDisplayNote?: string;
  subtitle: string;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  techStack: string[];
  highlights: string[];
  accentColor: string;
  themeVariant: "dark" | "light" | "editorial";
  links: {
    github?: string;
    live?: string;
  };
  caseStudy: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    order: "01",
    slug: "spotq",
    name: "spotQ",
    subtitle: "Distributed Restaurant Queue & SaaS Management Platform",
    category: "Distributed Systems / Microservices / SaaS",
    status: "Completed",
    shortDescription:
      "A restaurant queue management platform designed to digitize customer waiting experiences and simplify restaurant operations — engineered across six independent microservices.",
    techStack: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "Clean Architecture",
      "Event-Driven Architecture",
      "RabbitMQ",
      "PostgreSQL",
      "Redis",
      "Circuit Breakers",
      "Idempotent Payment Processing",
      "Envoy API Gateway",
      "Docker",
      "Terraform",
      "Prometheus",
      "Grafana",
      "Loki",
      "Tempo",
      "Agile",
      "Scrum",
    ],
    highlights: [
      "Six independent Node.js & Express.js microservices structured with Clean Architecture",
      "Event-driven architecture on RabbitMQ with Transactional Outbox Pattern and Dead Letter Queues",
      "Idempotent payment processing & Razorpay webhook deduplication",
      "Circuit breakers, Redis caching, and Envoy API Gateway resilience",
      "Delivered iteratively using Agile & Scrum workflows with full observability (Prometheus, Grafana, Loki, Tempo)",
    ],
    accentColor: "#F97316",
    themeVariant: "dark",
    links: {
      github: "https://github.com/ACE-Program-Brototype/spotq-infra",
      live: "https://spotq.site",
    },
    caseStudy: {
      overview:
        "spotQ began as a real-world startup attempt born out of frustration at a crowded restaurant in Kochi, and evolved into an engineering-first distributed systems case study. After validating with 7+ mandi restaurants that peak-hour demand alone was too niche for a standalone SaaS startup, we pivoted the project into a deep architectural build—designed to handle hundreds of concurrent users across six independent Node.js/TypeScript microservices and a FastAPI ML backend.",
      originStory: {
        title: "From Kubaba, Edappally to a Distributed Systems Case Study",
        paragraphs: [
          "The idea started on a night out with friends at Kubaba, Edappally for mandi. We reached at 8:15 PM and had to wait outside until 8:45 PM just to get a table—then waited another 15 minutes inside for the food, followed by another queue at the billing counter.",
          "After sharing the experience with my team, we ran a survey and confirmed it was a common pain point. We walked into 7+ mandi shops across Kochi to speak directly with restaurant managers and owners, learning how chaotic peak-hour crowd management really was. I assembled the team to build a virtual queue where diners could join remotely, and brought in our ML engineer friend Jeswin to train a wait-time prediction model on past data so guests could be notified right before their table was ready.",
          "However, deeper market study revealed a hard truth: demand was heavily concentrated in high-traffic restaurants during narrow peak hours. Rather than forcing a startup onto a niche market, we made the difficult decision to stop pursuing spotQ as a commercial startup and double down on it as a serious engineering case study—architecting it for hundreds of concurrent users across six microservices and a dedicated ML backend.",
        ],
        teamPhotoUrl: "/images/projects/spotq-team.jpg",
        teamPhotoAlt: "Ajex Joshy and the spotQ team",
        teamPhotoCaption: "The spotQ team behind the field research, ML wait-time modeling, and microservices build.",
      },
      videos: [
        {
          title: "spotQ — System Walkthrough & Demo (Part 1)",
          url: "https://youtu.be/uM8TTaIpv38?si=HPYEUNYyPXG-7HVJ",
          youtubeId: "uM8TTaIpv38",
        },
        {
          title: "spotQ — Architecture & Engineering Deep Dive (Part 2)",
          url: "https://youtu.be/jQZWwZAxD4s?si=qZaFsomojHoHTWzo",
          youtubeId: "jQZWwZAxD4s",
        },
      ],
      problemStatement:
        "Walk-in dining queues are often managed with paper lists or ad-hoc spreadsheets, giving guests zero visibility into wait times and leaving hosts with fragmented table-turnover coordination. At the same time, handling real-time queue state, multi-tenant restaurant configuration, notifications, and subscription billing requires resilient state transitions that cannot afford silent message drops or duplicate payment processing.",
      productThinking:
        "From a product perspective, guests should not have to download an app to join a queue, and restaurant staff need an immediate, low-friction view of party sizes, table readiness, and notification status. Engineering the backend around domain events ensured that queue updates, SMS/push notifications, and billing state stay decoupled so one slow downstream provider never blocks the host stand.",
      architecture: {
        summary:
          "External traffic enters through a Load Balancer and API Gateway inside a Kubernetes cluster, routing to six core domain microservices (Order, Restaurant, User, Queue, Payment, Notification), a WebSocket Fleet for live updates, and a FastAPI ML backend for upsell rules and XGBoost wait-time ETA.",
        highlights: [
          "API Gateway & S3 pre-signed media uploads with WebSocket Fleet (Pub/Sub) for live queue updates",
          "Six domain microservices: Order, Restaurant, User, Queue, Payment, and Notification",
          "Event-driven architecture with RabbitMQ domain queues (Order.Events, Restaurant.Events, User.Events, Queue.Events, Payment.Events), Transactional Outbox & DLQ",
          "Idempotent payment processing with Razorpay HTTPS/REST webhook deduplication & circuit breakers",
          "FastAPI ML Upsell & XGBoost ETA services with Feature Store, Model Trainers & MLflow Registry",
        ],
        imageUrl: "/images/projects/spotq-architecture.jpg",
        imageAlt: "spotQ Kubernetes microservices, event queues, ML backend, and observability architecture diagram",
        diagramType: "spotq-microservices",
      },
      technologyChoices: [
        {
          name: "Node.js + TypeScript + Clean Architecture",
          reason:
            "Separates domain entities and use cases from HTTP/event transport and PostgreSQL repositories, making business rules testable without infrastructure.",
        },
        {
          name: "Envoy API Gateway + Circuit Breakers",
          reason:
            "Envoy provides uniform edge routing while circuit breakers isolate slow or failing downstream dependencies before they cascade.",
        },
        {
          name: "Idempotent Payment Processing",
          reason:
            "Combines idempotency keys in Redis with atomic state checks so Razorpay retries and duplicate webhooks never double-charge or corrupt billing.",
        },
        {
          name: "Event-Driven Architecture (RabbitMQ + Outbox)",
          reason:
            "Guarantees that database state changes and published domain events remain consistent without relying on fragile distributed two-phase commits.",
        },
        {
          name: "PostgreSQL + Redis",
          reason:
            "PostgreSQL serves as the source of truth per service boundary; Redis handles hot queue-position reads, short-lived locks, and idempotency keys.",
        },
        {
          name: "Agile & Scrum Execution",
          reason:
            "Coordinated the multi-developer and ML engineering team in iterative Scrum sprints—shipping field-validated increments and architecture reviews.",
        },
        {
          name: "Prometheus, Grafana, Loki, Tempo",
          reason:
            "Combines metrics, centralized logs, and distributed traces so a single request can be followed from Envoy through microservices and RabbitMQ consumers.",
        },
      ],
      implementation: {
        summary:
          "Each microservice owns its schema and exposes typed use cases. Cross-service side effects are emitted via outbox tables and consumed idempotently.",
        points: [
          "Implemented idempotency keys on payment webhook endpoints to safely absorb provider retries without double-activating subscriptions.",
          "Added a Transactional Outbox worker per service so domain events are persisted atomically alongside business writes before publishing to RabbitMQ.",
          "Configured circuit breakers around external notification and payment gateways to fail fast and degrade gracefully.",
          "Instrumented services with OpenTelemetry/Tempo trace propagation so async RabbitMQ hops link back to the originating HTTP request.",
        ],
      },
      challenges: [
        {
          title: "Dual-write consistency between PostgreSQL and RabbitMQ",
          detail:
            "Publishing directly to RabbitMQ after a database commit risks lost events if the broker is temporarily unreachable or the process crashes mid-flight. Introducing an outbox table inside the same local transaction eliminated that gap.",
        },
        {
          title: "Duplicate payment webhooks & out-of-order delivery",
          detail:
            "Webhook providers retry on timeouts and can deliver events out of sequence. Storing processed event IDs in Redis/PostgreSQL and validating state transitions idempotently prevented corrupted billing states.",
        },
        {
          title: "Debugging across six decoupled services",
          detail:
            "Without unified correlation IDs, tracing a failed queue notification across HTTP and RabbitMQ was slow. Integrating Loki logs with Tempo trace IDs made cross-service failures inspectable.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Six independent microservices instead of a modular monolith",
          tradeoff:
            "Increased operational complexity (six deployables, event schemas, distributed tracing), accepted intentionally to practice and validate real distributed systems patterns.",
        },
        {
          decision: "Database-per-service isolation in PostgreSQL",
          tradeoff:
            "Eliminated cross-service SQL joins, requiring explicit service APIs or event-driven read projections, in exchange for independent schema evolution.",
        },
        {
          decision: "Dead Letter Queues with manual/scheduled replay over silent drops",
          tradeoff:
            "Requires monitoring DLQ depth, but ensures poison messages never silently disappear or stall healthy queue consumers.",
        },
      ],
      outcomesAndLearnings: [
        "Clean Architecture boundaries paid off most during testing: domain rules could be verified independently of Express or RabbitMQ.",
        "Observability (metrics + logs + traces) is not an optional add-on in microservices—it is the primary tool for understanding system behavior.",
        "Idempotency, circuit breakers, and outbox patterns are essential from day one whenever webhooks and message brokers are involved.",
      ],
    },
  },
  {
    order: "02",
    slug: "stab",
    name: "STAB",
    subtitle: "AI-Powered Autonomous Application Security & Pentesting Platform",
    category: "AI Agents / Cybersecurity / Grey-Box AppSec",
    status: "Currently Building",
    shortDescription:
      "An automated grey-box security testing, verification, and remediation platform built for modern TypeScript/JavaScript stacks (Next.js, Express, Supabase, Stripe/Razorpay) — combining deterministic scanners, ts-morph AST recon, LangGraph.js specialist agents, and ownership-gated staging checks.",
    techStack: [
      "Next.js",
      "Express",
      "TypeScript",
      "BullMQ",
      "Redis",
      "Supabase",
      "LangGraph.js",
      "ts-morph",
      "Semgrep",
      "Gitleaks",
      "Trivy",
      "Playwright",
      "Docker",
      "Octokit",
      "Zod",
    ],
    highlights: [
      "Queue-driven pnpm TypeScript monorepo (apps/web, apps/api, Hexagonal apps/worker on BullMQ + Redis)",
      "Offline containerized static scanning: Gitleaks (--network=none, --redact=100), Semgrep, and Trivy",
      "ts-morph AST attack-surface mapping + LangGraph.js specialist agents (Auth/IDOR, Injection, Design + Triage Judge)",
      "Ownership-gated (DNS TXT / .well-known) non-destructive DAST via HTTP Client & Playwright",
      "Isolated Docker sandbox validates fixes against existing tests before opening GitHub PRs via Octokit",
    ],
    accentColor: "#F97316",
    themeVariant: "dark",
    links: {
      github: "https://github.com/Ajex-Joshy/stab",
      live: "https://stab.ajexjoshy.com",
    },
    caseStudy: {
      overview:
        "I am actively building STAB to close the security gap in AI-assisted and fast-shipped software. Built specifically for modern TypeScript/JavaScript stacks (Next.js, Express, Supabase, Firebase, Clerk, Stripe/Razorpay), STAB combines white-box source analysis (AST recon + SAST/SCA/secrets), LangGraph.js specialist audit agents, safe non-destructive live staging verification, and tested GitHub Pull Request remediation.",
      problemStatement:
        "AI-assisted ('vibe-coded') applications are shipped faster than ever—often missing auth middleware, exposing client secrets, leaving Supabase RLS disabled, skipping Stripe/Razorpay webhook verification, or leaving AI endpoints un-rate-limited. Static scanners alone flood developers with noisy false positives without proving exploitability or shipping a verified fix.",
      productThinking:
        "Instead of dumping a static PDF report, STAB executes closed-loop grey-box verification: map routes with ts-morph, scan offline in isolated Docker containers, reason with deterministic LangGraph.js agents, safely confirm exploitability on an ownership-verified staging URL, and test minimal patches in an ephemeral sandbox before opening a reviewable GitHub PR.",
      architecture: {
        summary:
          "A queue-driven, asynchronous worker pipeline inside a pnpm TypeScript monorepo: apps/web (Next.js + Supabase Realtime) → apps/api (Express + Zod + BullMQ producer) → Redis/BullMQ → Hexagonal apps/worker (Cloning → ts-morph Recon → Offline Gitleaks/Semgrep/Trivy → LangGraph.js Agents → Ownership-Gated DAST → Sandbox PR via Octokit).",
        highlights: [
          "API Layer (apps/api): Layered Express (Routes → Controllers → Services → Repositories) with Zod validation & Pino logging",
          "Worker Layer (apps/worker): Ports & Adapters (Hexagonal) design for swappable scanners (ScannerPort), sandboxes, and VCS providers",
          "OWASP Top 10 Matrix (A01–A10) mapped across ts-morph route maps, Semgrep, Gitleaks, Trivy, and specialist LangGraph.js agents",
          "Multi-user staging replay (Unauth vs. User A vs. User B) using AES-256-GCM encrypted test credentials",
        ],
        diagramType: "stab-pipeline",
      },
      technologyChoices: [
        {
          name: "BullMQ + Redis + Hexagonal Worker",
          reason:
            "Decouples long-running repository clones, container scans, and DAST runs from the API control plane with concurrency control and retries.",
        },
        {
          name: "ts-morph + Gitleaks + Semgrep + Trivy",
          reason:
            "Combines TypeScript AST route/middleware extraction with offline, zero-network Dockerized secret, SAST, and CVE scanning.",
        },
        {
          name: "LangGraph.js (Auth/IDOR, Injection, Design + Triage Judge)",
          reason:
            "Runs stateful specialist audit nodes at temperature 0 with strict Zod structured outputs and file/line grounding against the cloned repo.",
        },
        {
          name: "Ownership-Gated DAST (HTTP Client + Playwright)",
          reason:
            "Verifies exploitability non-destructively against an approved staging URL only after DNS TXT or /.well-known/stab-verify.txt verification.",
        },
      ],
      implementation: {
        summary:
          "STAB is currently in active development. Every stage is designed around strict container isolation, secret redaction, and deterministic AI constraints.",
        points: [
          "Offline Container Isolation: Gitleaks and Semgrep execute inside ephemeral Docker containers with --network=none and read-only (:ro) mounts.",
          "Secret Redaction: Gitleaks runs with --redact=100 so raw credentials never touch logs or Supabase PostgreSQL records.",
          "Target Ownership Gate: Live staging probes require DNS TXT or /.well-known/stab-verify.txt verification before executing.",
          "Encrypted Test Credentials: Staging accounts (userA, userB, admin) are encrypted at rest with AES-256-GCM per project—never placed in Redis job payloads.",
        ],
      },
      challenges: [
        {
          title: "Eliminating LLM hallucinations in vulnerability reports",
          detail:
            "Running LangGraph.js nodes at temperature 0 with strict Zod schemas, file/line grounding against the shallow clone, and a Triage Judge reduces ungrounded claims before DAST verification.",
        },
        {
          title: "Enforcing hard isolation around untrusted repositories",
          detail:
            "Cloning user repos and running scanners requires shallow execFile clones, ephemeral --network=none Docker containers, and read-only mounts so untrusted code cannot escape or exfiltrate secrets.",
        },
        {
          title: "Ensuring patches don't break existing application behavior",
          detail:
            "Before opening a Pull Request via Octokit, the remediation sandbox applies the minimal diff and runs the repository's existing test suite.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Closed-loop grey-box verification over static-only SAST",
          tradeoff:
            "Requires developers to verify a staging URL and configure test accounts, in exchange for proving exploitability (confirmed vs. likely) and cutting false positives.",
        },
        {
          decision: "Human-approved GitHub Pull Requests over auto-merging",
          tradeoff:
            "Adds a developer review gate, preserving code ownership and safety.",
        },
      ],
      outcomesAndLearnings: [
        "Pairing deterministic AST/SAST tools (ts-morph, Semgrep, Gitleaks) with temperature-0 LangGraph.js agents produces far higher signal than generic LLM code-review prompts.",
        "Designing the isolation, encryption (AES-256-GCM), and ownership-verification boundaries up front is essential for any autonomous security platform.",
      ],
      capabilityRoadmap: {
        implemented: [
          "pnpm monorepo architecture (apps/web, apps/api, Hexagonal apps/worker)",
          "Control Plane API (Express, Zod, BullMQ producer, Supabase schema)",
          "Offline Dockerized Gitleaks (--network=none, --redact=100) & Semgrep (stab-semgrep)",
          "ts-morph AST route/middleware recon & LangGraph.js audit graph design",
        ],
        planned: [
          "Full OWASP Top 10 (A01–A10) multi-user staging DAST replay suite",
          "Automated ephemeral Docker test-runner verification prior to Octokit PR creation",
          "Supabase Realtime live scan progress & historical assessment diffing",
          "Expanded framework-specific remediation templates (Supabase RLS, Clerk, Stripe/Razorpay)",
        ],
      },
      safetyBoundaries: [
        "Offline Container Isolation (--network=none, :ro mounts)",
        "Secret Redaction (--redact=100) in Gitleaks",
        "Target Ownership Gate (DNS TXT or /.well-known/stab-verify.txt)",
        "AES-256-GCM encrypted staging test credentials (never in Redis payloads)",
        "Deterministic AI constraints (temperature: 0, Zod schemas, file/line grounding)",
        "Non-destructive DAST verification defaults",
        "Human approval required before any GitHub PR is merged",
      ],
    },
  },
  {
    order: "03",
    slug: "11jersey",
    name: "11Jersey.shop",
    subtitle: "AI-Powered Conversational Commerce",
    category: "E-Commerce / AI Engineering / Full-Stack",
    status: "Live",
    shortDescription:
      "An e-commerce experience that explores conversational product discovery and AI-assisted shopping, backed by vector search, distributed locking, and ACID inventory transactions.",
    techStack: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "LangGraph",
      "Pinecone",
      "Redis",
      "Docker",
      "GitHub Actions",
      "AWS EC2",
    ],
    highlights: [
      "Conversational shopping assistant orchestrated with LangGraph",
      "Semantic product discovery powered by Pinecone vector search",
      "Redis distributed locking + MongoDB ACID transactions for inventory consistency",
      "Multi-stage Docker builds deployed to AWS EC2 via GitHub Actions",
    ],
    accentColor: "#F97316",
    themeVariant: "editorial",
    links: {
      live: "https://11jersey.shop",
      github: "https://github.com/Ajex-Joshy/11jersery.com",
    },
    caseStudy: {
      overview:
        "11Jersey.shop is a live full-stack e-commerce platform built to explore how conversational AI can improve product discovery in niche apparel—without compromising the transactional reliability required for real checkout and inventory management.",
      problemStatement:
        "Traditional e-commerce relies on rigid category trees and keyword filters. Shoppers looking for a specific kit, era, or style often bounce when exact keywords fail. Meanwhile, adding an AI assistant to commerce is only useful if it connects cleanly to live catalog state, sizing, and reliable checkout.",
      productThinking:
        "Instead of bolting a generic chatbot onto a storefront, the conversational layer was designed as a guided discovery companion: users describe what they are looking for in natural language, and a LangGraph workflow retrieves semantically matching jerseys from Pinecone while respecting stock and catalog metadata.",
      architecture: {
        summary:
          "A MERN storefront and API paired with a LangGraph conversational agent and Pinecone vector index. Checkout and stock reservation combine Redis distributed locks with MongoDB ACID transactions, deployed via multi-stage Docker images on AWS EC2.",
        highlights: [
          "LangGraph state graph for multi-turn shopping intent, clarification, and product recommendation",
          "Pinecone vector index storing product embeddings for semantic catalog retrieval",
          "Redis distributed locking to prevent concurrent overselling on limited-stock items",
          "MongoDB multi-document ACID transactions for atomic order creation and stock decrement",
          "Automated CI/CD pipeline with GitHub Actions and multi-stage Docker builds on AWS EC2",
        ],
        diagramType: "jersey-rag",
      },
      technologyChoices: [
        {
          name: "LangGraph",
          reason:
            "Provides deterministic state transitions for conversational shopping—separating intent parsing, vector retrieval, and response synthesis.",
        },
        {
          name: "Pinecone",
          reason:
            "Enables fast semantic similarity search across jersey descriptions, teams, seasons, and style attributes.",
        },
        {
          name: "Redis Distributed Locking + MongoDB ACID Transactions",
          reason:
            "Protects limited inventory against race conditions when multiple users attempt to purchase the same size concurrently.",
        },
        {
          name: "Multi-stage Docker + GitHub Actions + AWS EC2",
          reason:
            "Keeps production container images lean and automates build-and-deploy cycles on push.",
        },
      ],
      implementation: {
        summary:
          "The system bridges AI-driven discovery with strict transactional guarantees at checkout.",
        points: [
          "Built an embedding sync pipeline so catalog updates stay reflected in Pinecone.",
          "Implemented Redlock-style distributed locks in Redis around checkout stock checks before committing MongoDB transactions.",
          "Optimized Dockerfiles with multi-stage builds to reduce image size and speed up EC2 deployments.",
        ],
      },
      challenges: [
        {
          title: "Preventing race conditions on low-stock items",
          detail:
            "Concurrent checkout requests for the last unit of a size can cause overselling if handled with naive read-then-write updates. Combining Redis locks with MongoDB ACID sessions ensured atomic stock deduction.",
        },
        {
          title: "Keeping AI recommendations grounded in real inventory",
          detail:
            "Vector search alone can surface out-of-stock or mismatched items. Filtering retrieval results against live MongoDB availability kept suggestions accurate.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "LangGraph over a single-prompt RAG chain",
          tradeoff:
            "Slightly more orchestration boilerplate, but far better control over multi-turn state and fallback behavior.",
        },
        {
          decision: "Self-managed Docker on AWS EC2 with GitHub Actions",
          tradeoff:
            "Requires managing host security and reverse proxy configuration, in exchange for predictable costs and full control over Redis/app containers.",
        },
      ],
      outcomesAndLearnings: [
        "Conversational discovery works best when paired with structured product cards and direct add-to-cart actions rather than text-only replies.",
        "Combining AI workflows with classical backend rigor (locks, transactions, lean containers) is what makes an AI product dependable.",
      ],
    },
  },
  {
    order: "04",
    slug: "heropass",
    name: "HeroPass",
    configurableDisplayNote: "Current working display name (configurable)",
    subtitle: "Verified Membership & Benefits Platform",
    category: "Product Venture / Membership Ecosystem / MVP",
    status: "MVP",
    shortDescription:
      "A membership and benefits platform designed to recognize and empower frontline professionals through verified digital membership and exclusive partner benefits.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Verification Workflows",
      "QR Redemption",
      "Merchant Portal",
      "PostgreSQL",
    ],
    highlights: [
      "Professional credential & identity verification workflows",
      "Digital membership pass with QR-based in-store offer redemption",
      "Merchant onboarding and partner benefit management",
      "Built as an entrepreneurial venture from problem discovery to MVP",
    ],
    accentColor: "#F97316",
    themeVariant: "light",
    links: {
      live: "https://heropass.in",
    },
    caseStudy: {
      overview:
        "HeroPass is an early-stage product venture I co-founded to recognize frontline professionals through verified digital memberships and curated merchant benefits. Beyond the technical MVP, this project involved shaping product strategy, designing trust-first verification flows, and structuring merchant partnerships.",
      problemStatement:
        "Frontline professionals rarely have a unified, dignified way to access appreciation benefits from local and national merchants. Conversely, merchants willing to offer exclusive perks lack a low-friction mechanism to verify eligibility at the point of sale without slowing down checkout.",
      productThinking:
        "The core product insight was that both sides of the marketplace—members and merchants—optimize for speed and trust. Members need a straightforward onboarding and verification flow that yields an instant digital pass; merchants need a zero-hardware QR verification step that takes seconds at the counter.",
      architecture: {
        summary:
          "A unified platform connecting member onboarding and verification, digital pass issuance, merchant offer configuration, and QR-based point-of-sale redemption.",
        highlights: [
          "Member onboarding & document/credential verification pipeline",
          "Dynamic QR-coded digital membership pass to prevent screenshot sharing",
          "Merchant portal for defining benefit rules, validity windows, and redemption tracking",
        ],
        diagramType: "heropass-flow",
      },
      technologyChoices: [
        {
          name: "Time-bound QR Redemption",
          reason:
            "Allows merchants to validate active membership with a quick scan or visual check without dedicated POS hardware.",
        },
        {
          name: "Role-Separated Member & Merchant Flows",
          reason:
            "Keeps the member discovery experience clean while giving partners straightforward offer-management controls.",
        },
      ],
      implementation: {
        summary:
          "Focused on shipping a lean, testable MVP covering the complete loop from verification to redemption.",
        points: [
          "Designed verification state machines (pending, verified, expired, re-verification required).",
          "Built merchant benefit templates supporting percentage discounts, flat perks, and category tags.",
          "Created mobile-first digital pass views optimized for quick access in-store.",
        ],
      },
      challenges: [
        {
          title: "Balancing verification rigor with onboarding drop-off",
          detail:
            "Overly strict verification creates friction for genuine frontline workers, while weak checks erode merchant trust. Designing clear, guided submission steps helped bridge both needs.",
        },
        {
          title: "Cold-start marketplace dynamics",
          detail:
            "Merchants want active members before committing deep discounts, while members join for compelling offers. Solving this is as much a business-development challenge as a software one.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Web-first mobile pass & QR validation over native-only apps for MVP",
          tradeoff:
            "Avoided app-store friction during early validation while keeping the path open for native wallet passes later.",
        },
      ],
      outcomesAndLearnings: [
        "Building a two-sided product teaches you quickly that code is only half the work—partner alignment, trust, and clear value propositions matter just as much.",
        "MVP scope discipline is essential: every feature not directly serving verification or redemption had to wait.",
      ],
    },
  },
  {
    order: "05",
    slug: "park-plus",
    name: "Park Plus",
    subtitle: "Smart Parking Management",
    category: "Product Experiment / Archived",
    status: "Archived",
    shortDescription:
      "An exploration of a technology-driven parking management solution focused on simplifying urban parking experiences — documented honestly as a product experiment and learning milestone.",
    techStack: [
      "Product Discovery",
      "System Modeling",
      "Full-Stack Prototyping",
      "Operational Validation",
    ],
    highlights: [
      "Explored real-time slot visibility, entry/exit tracking, and digital parking passes",
      "Conducted ground-level feasibility and operational validation",
      "Intentionally discontinued after uncovering unit-economics and adoption constraints",
    ],
    accentColor: "#777777",
    themeVariant: "light",
    links: {},
    caseStudy: {
      overview:
        "Park Plus began as a product exploration into simplifying everyday parking—helping drivers locate available spaces faster and helping lot operators digitize entry, occupancy, and fee collection. While the project was ultimately discontinued, it became one of my most valuable lessons in validating real-world constraints before over-engineering.",
      problemStatement:
        "Urban drivers spend unnecessary time circling for parking, while many independent parking lots still rely on manual paper tickets and cash-only tracking with no visibility into occupancy.",
      productThinking:
        "Initially, the concept centered on a software-first layer: digital check-in/out, occupancy dashboards, and pre-booking. Testing those assumptions against actual lot workflows revealed how deeply physical infrastructure, attendant habits, and hardware costs shape what software can realistically solve.",
      architecture: {
        summary:
          "Explored a lightweight operator check-in interface paired with a driver-facing availability view, intentionally avoiding heavy IoT sensor assumptions in the initial model.",
        highlights: [
          "Lot & slot capacity state modeling",
          "Attendant-assisted entry/exit logging concept",
          "Digital pass & duration-based fee calculation prototype",
        ],
        diagramType: "parkplus-exploration",
      },
      technologyChoices: [
        {
          name: "Software-first validation before hardware",
          reason:
            "Avoided premature investment in physical sensors or barriers until operational adoption could be proven.",
        },
      ],
      implementation: {
        summary:
          "Prototyped core booking and operator workflows while prioritizing field validation with real-world parking scenarios.",
        points: [
          "Mapped entry/exit edge cases (overstays, peak-hour queues, offline connectivity).",
          "Evaluated operator willingness to adopt digital ticketing versus existing manual routines.",
        ],
      },
      challenges: [
        {
          title: "Real-time occupancy accuracy without hardware sensors",
          detail:
            "Relying purely on manual attendant input during peak hours leads to drift between digital availability and physical reality.",
        },
        {
          title: "Fragmented lot ownership & thin margins",
          detail:
            "Many target lots operated with informal pricing and low software budgets, making hardware-backed deployment economically unviable at small scale.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Pause and archive the project after validation findings",
          tradeoff:
            "Walked away from sunk prototype effort rather than forcing a solution onto a market with structural friction.",
        },
      ],
      outcomesAndLearnings: [
        "Discontinuing an experiment early is a feature of good product thinking, not a failure.",
        "Physical-world software requires validating operational incentives and unit economics on the ground before writing production infrastructure.",
      ],
      discontinuationNotes: {
        validationFindings: [
          "Peak-hour entry bottlenecks made manual attendant app logging unreliable without automated gates or sensors.",
          "Independent lot operators had low tolerance for hardware capital expenditure or per-transaction SaaS fees.",
          "Driver demand for pre-booking was concentrated in very specific venues rather than everyday street/lot parking.",
        ],
        whyDiscontinued: [
          "Hardware-free tracking could not guarantee accurate real-time slot data.",
          "Adding IoT/gate hardware broke early-stage unit economics.",
          "Decided to redirect engineering energy toward software-native problems with clearer feedback loops.",
        ],
      },
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}
