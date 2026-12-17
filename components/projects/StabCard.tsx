import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock, ShieldCheck } from "lucide-react";
import type { Project } from "@/data/projects";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/ui/MotionPrimitives";

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Get Repo & Staging Link",
    detail: "Connect GitHub repository and staging URL",
  },
  {
    step: "02",
    title: "Verify Ownership",
    detail: "DNS TXT or .well-known ownership gate",
  },
  {
    step: "03",
    title: "Attack-Surface Recon",
    detail: "Map routes, middlewares & entry points",
  },
  {
    step: "04",
    title: "Scanners",
    detail: "Offline secrets, SAST & dependency CVEs",
  },
  {
    step: "05",
    title: "AI Audit Agents",
    detail: "Auth/IDOR, injection & logic analysis",
  },
  {
    step: "06",
    title: "Grey-Box DAST",
    detail: "Non-destructive live staging verification",
  },
  {
    step: "07",
    title: "Patch PR",
    detail: "Sandbox-tested fix opened as a GitHub PR",
  },
];

export function StabCard({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="overflow-hidden rounded-2xl border border-[#26282C] bg-[#141517] text-neutral-100">
        {/* Top Editorial Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F97316]">
              PROJECT {project.order}
            </span>
            <span className="text-neutral-600">/</span>
            <span className="font-mono text-xs text-neutral-400">
              Grey-Box AppSec · Autonomous Pentesting
            </span>
          </div>

          <StatusBadge status={project.status} dark />
        </div>

        {/* Main Split Composition */}
        <div className="grid lg:grid-cols-12">
          {/* Left: Minimalist Editorial Narrative */}
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:col-span-5">
            <div className="space-y-5">
              <div>
                <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {project.name}
                </h3>
                <p className="mt-1.5 text-sm text-neutral-400">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-neutral-300 sm:text-[15px]">
                Automated grey-box security testing, verification, and
                remediation for modern TypeScript stacks (Next.js, Express,
                Supabase, Stripe/Razorpay). Combines offline static scanning,
                specialized AI security agents, and ownership-gated staging
                verification.
              </p>

              <p className="border-l-2 border-[#F97316] pl-3.5 text-xs leading-relaxed text-neutral-400">
                Active build — showcasing the end-to-end verification pipeline
                and PR-first remediation workflow.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#F97316] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-orange-500"
              >
                View Case Study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              {project.links.live && (
                <Link
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-neutral-300 transition-colors hover:text-white"
                >
                  Live
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}

              {project.links.github && (
                <Link
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-neutral-400 transition-colors hover:text-white"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Right: End-to-End Security Pipeline */}
          <div className="flex flex-col justify-between border-t border-white/10 bg-[#0F1012] p-6 sm:p-8 lg:col-span-7 lg:border-l lg:border-t-0">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-300">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F97316]" />
                Execution Pipeline
              </span>
              <span className="font-mono text-[11px] text-neutral-500">
                Human-Approved Merge
              </span>
            </div>

            <ol className="mt-5 divide-y divide-white/10 rounded-lg border border-white/10 bg-[#141517] px-5">
              {PIPELINE_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#F97316]">
                      {item.step}
                    </span>
                    <span className="text-xs font-medium text-white sm:text-[13px]">
                      {item.title}
                    </span>
                  </div>
                  <span className="pl-7 font-mono text-[11px] text-neutral-400 sm:pl-0 sm:text-right">
                    {item.detail}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-[#F97316]" />
                Offline Isolated · Ownership Verified · Non-destructive
              </span>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
