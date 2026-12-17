"use client";

import { useState } from "react";
import type { ProjectCaseStudy } from "@/data/projects";
import { cn } from "@/lib/utils";

interface DiagramNode {
  id: string;
  label: string;
  role: string;
  detail: string;
}

const DIAGRAM_NODES: Record<
  ProjectCaseStudy["architecture"]["diagramType"],
  DiagramNode[]
> = {
  "spotq-microservices": [
    {
      id: "envoy",
      label: "LB → API Gateway (K8s)",
      role: "Edge & Pre-Signed S3",
      detail:
        "Routes client traffic to backend services inside Kubernetes while offloading media uploads via S3 pre-signed URLs.",
    },
    {
      id: "services",
      label: "6 Core Domain Services",
      role: "Node.js + TS (Clean Arch)",
      detail:
        "Order, Restaurant, User, Queue, Payment (Razorpay), and Notification (Brevo + FCM)—each owning its domain logic and data store.",
    },
    {
      id: "realtime",
      label: "WebSocket Fleet + Pub/Sub",
      role: "Live Queue State",
      detail:
        "Maintains persistent client connections and broadcasts real-time queue events emitted by the Queue Service.",
    },
    {
      id: "rabbitmq",
      label: "RabbitMQ + Outbox + DLQ",
      role: "Async Event Queues",
      detail:
        "Order.Events, Restaurant.Events, User.Events, Queue.Events, and Payment.Events consumed by Notification Service and ML ingestion.",
    },
    {
      id: "ml",
      label: "FastAPI ML Backend",
      role: "Upsell + XGBoost ETA",
      detail:
        "Inference pipelines for rule-cached upsells and XGBoost wait-time ETA backed by a Feature Store, Model Trainers, and MLflow Registry.",
    },
    {
      id: "observability",
      label: "Loki · Prometheus · Grafana",
      role: "Observability",
      detail:
        "Collects centralized logs (Loki) and service metrics (Prometheus) into Grafana dashboards alongside Tempo tracing.",
    },
  ],
  "stab-pipeline": [
    {
      id: "github",
      label: "1. Scoped GitHub App",
      role: "Repository Connection",
      detail:
        "Connects only explicitly authorized repositories with scoped permissions and repository ownership verification.",
    },
    {
      id: "staging",
      label: "2. Authorized Staging Scope",
      role: "Environment & Credentials",
      detail:
        "Verifies staging domain ownership and vaults scoped test-user credentials before any active assessment runs.",
    },
    {
      id: "static",
      label: "3. SAST / SCA / Secrets",
      role: "Automated Scanning",
      detail:
        "Runs deterministic static analysis, dependency vulnerability checks, secret detection, and infra config inspection.",
    },
    {
      id: "agents",
      label: "4. Isolated AI Security Agents",
      role: "Controlled Assessment",
      detail:
        "Tests auth, API, and business-logic paths inside isolated sandboxes with non-destructive defaults and full activity logs.",
    },
    {
      id: "pr",
      label: "5. Patch PR & Human Review",
      role: "Remediation Gate",
      detail:
        "Generates context-aware code fixes as a GitHub Pull Request so developers can run tests, verify, and approve merges.",
    },
  ],
  "jersey-rag": [
    {
      id: "client",
      label: "React Storefront",
      role: "Conversational UI",
      detail:
        "Combines natural-language jersey discovery with structured product cards and direct cart actions.",
    },
    {
      id: "langgraph",
      label: "LangGraph Agent",
      role: "Stateful Orchestration",
      detail:
        "Manages multi-turn shopping intent, clarification questions, and retrieval routing.",
    },
    {
      id: "pinecone",
      label: "Pinecone Vector Index",
      role: "Semantic Search",
      detail:
        "Matches user queries against embedded jersey metadata, teams, eras, and styles.",
    },
    {
      id: "redis",
      label: "Redis Distributed Lock",
      role: "Concurrency Guard",
      detail:
        "Acquires short-lived locks around limited-stock sizes during concurrent checkouts.",
    },
    {
      id: "mongo",
      label: "MongoDB ACID Session",
      role: "Atomic Checkout",
      detail:
        "Commits order creation and inventory decrement atomically inside multi-document transactions.",
    },
  ],
  "heropass-flow": [
    {
      id: "onboarding",
      label: "Member Onboarding",
      role: "Credential Submission",
      detail:
        "Frontline professionals submit role credentials through a guided mobile-first verification flow.",
    },
    {
      id: "verify",
      label: "Verification State Machine",
      role: "Trust Layer",
      detail:
        "Tracks pending, verified, expired, and re-verification states before issuing active passes.",
    },
    {
      id: "qr",
      label: "Dynamic QR Pass",
      role: "In-Store Redemption",
      detail:
        "Time-bound QR token validated at merchant counters without dedicated POS hardware.",
    },
    {
      id: "merchant",
      label: "Merchant Portal",
      role: "Partner Ecosystem",
      detail:
        "Allows partner businesses to configure exclusive perks, validity rules, and redemptions.",
    },
  ],
  "parkplus-exploration": [
    {
      id: "driver",
      label: "Driver Availability View",
      role: "Concept Interface",
      detail:
        "Explored surfacing nearby lot capacity and digital passes before arrival.",
    },
    {
      id: "attendant",
      label: "Attendant Check-In",
      role: "Manual Logging Test",
      detail:
        "Tested software-only entry/exit tracking without physical sensors—revealed peak-hour drift.",
    },
    {
      id: "validation",
      label: "Field Validation Findings",
      role: "Decision Gate",
      detail:
        "Uncovered unit-economics and hardware constraints that led to intentionally archiving the experiment.",
    },
  ],
};

export function ArchitectureDiagram({
  diagramType,
}: {
  diagramType: ProjectCaseStudy["architecture"]["diagramType"];
}) {
  const nodes = DIAGRAM_NODES[diagramType];
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <div className="rounded-xl border border-[#2A2C30] bg-[#141517] p-6 text-neutral-100 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <span className="font-mono text-xs uppercase tracking-wider text-[#F97316]">
          Interactive Architecture Map
        </span>
        <span className="font-mono text-[11px] text-neutral-400">
          Select a component to inspect
        </span>
      </div>

      <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {nodes.map((node) => {
          const isSelected = node.id === activeNode?.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={cn(
                "rounded-lg border p-3.5 text-left transition-colors",
                isSelected
                  ? "border-[#F97316] bg-orange-500/10"
                  : "border-white/10 bg-[#181A1D] hover:border-white/25"
              )}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                {node.role}
              </p>
              <p className="mt-1 text-sm font-medium text-white">{node.label}</p>
            </button>
          );
        })}
      </div>

      {activeNode && (
        <div className="mt-5 rounded-lg border border-white/10 bg-[#181A1D] p-4">
          <p className="font-mono text-xs text-[#F97316]">
            {activeNode.label} · {activeNode.role}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-neutral-300">
            {activeNode.detail}
          </p>
        </div>
      )}
    </div>
  );
}
