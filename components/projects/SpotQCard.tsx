"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

type VisualTab = "architecture" | "team";

export function SpotQCard({ project }: { project: Project }) {
  const [tab, setTab] = useState<VisualTab>("architecture");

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
              Distributed Systems · Kubernetes · ML
            </span>
          </div>

          <div className="flex items-center gap-3">
            <StatusBadge status={project.status} dark />
          </div>
        </div>

        {/* Main Split Composition */}
        <div className="grid lg:grid-cols-12">
          {/* Left: Story-Driven Editorial Identity */}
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
                Born from a 45-minute mandi queue at Kubaba, Edappally and
                validated across 7+ restaurants in Kochi — engineered as a
                6-microservice Kubernetes system with a FastAPI ML backend for
                hundreds of concurrent users.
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

          {/* Right: Real Eraser System Design & Team Showcase */}
          <div className="flex flex-col justify-between border-t border-white/10 bg-[#0F1012] p-5 sm:p-7 lg:col-span-7 lg:border-l lg:border-t-0">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex rounded-md border border-white/10 bg-[#181A1D] p-0.5">
                <button
                  type="button"
                  onClick={() => setTab("architecture")}
                  className={cn(
                    "rounded px-3 py-1 font-mono text-[11px] transition-colors",
                    tab === "architecture"
                      ? "bg-[#F97316] text-white"
                      : "text-neutral-400 hover:text-white"
                  )}
                >
                  System Design
                </button>
                <button
                  type="button"
                  onClick={() => setTab("team")}
                  className={cn(
                    "rounded px-3 py-1 font-mono text-[11px] transition-colors",
                    tab === "team"
                      ? "bg-[#F97316] text-white"
                      : "text-neutral-400 hover:text-white"
                  )}
                >
                  Team
                </button>
              </div>
            </div>

            <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-[#141517]">
              {tab === "architecture" ? (
                <Image
                  src="/images/projects/spotq-architecture.jpg"
                  alt="spotQ Kubernetes microservices, RabbitMQ event queues, FastAPI ML backend, and observability system design"
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-contain p-2"
                />
              ) : (
                <Image
                  src="/images/projects/spotq-team.jpg"
                  alt="Ajex Joshy and the spotQ team in Kochi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
