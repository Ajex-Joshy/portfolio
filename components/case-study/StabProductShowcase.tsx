"use client";

import { useState } from "react";
import {
  Activity,
  CheckCircle2,
  FileDiff,
  GitPullRequest,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

type TabId = "overview" | "workflow" | "patch" | "guardrails";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Security Console Blueprint" },
  { id: "workflow", label: "11-Stage Pipeline" },
  { id: "patch", label: "Patch PR Gate" },
  { id: "guardrails", label: "Safety Boundaries" },
];

const PIPELINE_STEPS = [
  "1. Shallow Clone (execFile)",
  "2. ts-morph AST Recon",
  "3. Gitleaks (--redact=100)",
  "4. Semgrep & Trivy (Offline)",
  "5. LangGraph.js Audit Agents",
  "6. Triage Judge (temp: 0)",
  "7. Ownership-Gated DAST",
  "8. Docker Test Sandbox",
  "9. Octokit GitHub PR",
];

export function StabProductShowcase({
  safetyBoundaries,
}: {
  safetyBoundaries: string[];
}) {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <div className="overflow-hidden rounded-xl border border-[#2A2C30] bg-[#141517] text-neutral-100">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#181A1D] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-4 w-4 text-[#F97316]" />
          <span className="font-mono text-xs font-medium text-white">
            STAB · Product Interface Blueprint
          </span>
          <span className="rounded border border-orange-500/30 bg-orange-500/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-orange-300">
            In Development
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "rounded px-2.5 py-1 font-mono text-[11px] transition-colors",
                activeTab === tab.id
                  ? "bg-[#F97316] text-white"
                  : "bg-white/5 text-neutral-400 hover:bg-white/10 hover:text-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-8">
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
              <span>
                Structural preview of how STAB organizes authorized assessments
                (no fabricated scan results shown).
              </span>
              <span className="font-mono text-[11px] text-neutral-500">
                Scope: Authorized Staging Only
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-[#181A1D] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                  01 · Authorization Gate
                </p>
                <p className="mt-2 text-sm font-medium text-white">
                  Repo + Domain Ownership
                </p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  Verifies GitHub repository permissions, staging URL ownership,
                  and vaulted test-user credentials before any agent runs.
                </p>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#181A1D] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                  02 · Vulnerability Intelligence
                </p>
                <p className="mt-2 text-sm font-medium text-white">
                  Severity & Evidence Model
                </p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  Classifies findings by severity, captures reproduction steps,
                  and tracks historical assessment comparisons over time.
                </p>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#181A1D] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                  03 · Agent Activity Log
                </p>
                <p className="mt-2 text-sm font-medium text-white">
                  Auditable Execution Trail
                </p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  Every static check and controlled staging probe is logged with
                  timestamps, target endpoints, and permission scope.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-white/10 bg-[#181A1D] p-4">
                <div className="flex items-center gap-2 font-mono text-xs text-neutral-300">
                  <ShieldAlert className="h-4 w-4 text-[#F97316]" />
                  <span>Finding Detail Structure</span>
                </div>
                <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-neutral-400">
                  <li>· Classification: OWASP Top 10 / Business Logic / Auth</li>
                  <li>· Evidence: Code location + staging request/response trace</li>
                  <li>· Remediation: Context-aware diff + verification test</li>
                </ul>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#181A1D] p-4">
                <div className="flex items-center gap-2 font-mono text-xs text-neutral-300">
                  <Activity className="h-4 w-4 text-emerald-400" />
                  <span>Developer Verification Loop</span>
                </div>
                <ul className="mt-3 space-y-1.5 font-mono text-[11px] text-neutral-400">
                  <li>· Generated patch opened as a scoped GitHub PR</li>
                  <li>· Existing CI / automated test suite validates no regressions</li>
                  <li>· Explicit human approval required prior to merge</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === "workflow" && (
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {PIPELINE_STEPS.map((step, i) => (
              <div
                key={step}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#181A1D] px-3.5 py-3"
              >
                <span className="font-mono text-xs font-semibold text-[#F97316]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-xs font-medium text-neutral-200">{step}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "patch" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#181A1D] px-4 py-3">
              <div className="flex items-center gap-2">
                <GitPullRequest className="h-4 w-4 text-[#F97316]" />
                <span className="font-mono text-xs text-white">
                  Illustrative Remediation PR Format
                </span>
              </div>
              <span className="font-mono text-[11px] text-neutral-400">
                Requires Developer Review & Merge
              </span>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#0F1012] p-4 font-mono text-xs">
              <div className="mb-2 flex items-center gap-2 text-neutral-400">
                <FileDiff className="h-3.5 w-3.5 text-[#F97316]" />
                <span>Example: Scoped Authorization Check Pattern</span>
              </div>
              <pre className="overflow-x-auto leading-relaxed">
                <code className="text-neutral-300">
                  {`- const order = await Order.findById(req.params.id);\n`}
                </code>
                <code className="text-emerald-400">
                  {`+ const order = await Order.findOne({\n+   _id: req.params.id,\n+   userId: req.auth.userId,\n+ });`}
                </code>
              </pre>
            </div>
          </div>
        )}

        {activeTab === "guardrails" && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {safetyBoundaries.map((rule) => (
              <div
                key={rule}
                className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-[#181A1D] px-3.5 py-3 text-xs text-neutral-200"
              >
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F97316]" />
                <span>{rule}</span>
                <CheckCircle2 className="ml-auto h-3.5 w-3.5 shrink-0 text-emerald-500/70" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
