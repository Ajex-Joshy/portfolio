import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  QrCode,
  Terminal,
} from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SpotQCard } from "@/components/projects/SpotQCard";
import { StabCard } from "@/components/projects/StabCard";

function TechChips({ items, dark = false, limit = 8 }: { items: string[]; dark?: boolean; limit?: number }) {
  const visible = items.slice(0, limit);
  const remaining = items.length - visible.length;

  return (
    <div className="flex flex-wrap gap-1.5">
      {visible.map((tech) => (
        <span
          key={tech}
          className={
            dark
              ? "rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-300"
              : "rounded border border-[#E8E8E5] bg-[#FAFAF8] px-2 py-0.5 font-mono text-[11px] text-[#555555]"
          }
        >
          {tech}
        </span>
      ))}
      {remaining > 0 && (
        <span
          className={
            dark
              ? "rounded border border-white/10 px-2 py-0.5 font-mono text-[11px] text-neutral-400"
              : "rounded border border-[#E8E8E5] px-2 py-0.5 font-mono text-[11px] text-[#777777]"
          }
        >
          +{remaining} more
        </span>
      )}
    </div>
  );
}

function ProjectActions({ project, dark = false }: { project: Project; dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-4 pt-2">
      <Link
        href={`/work/${project.slug}`}
        className={
          dark
            ? "inline-flex items-center gap-2 rounded-md bg-[#F97316] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-orange-500"
            : "inline-flex items-center gap-2 rounded-md bg-[#202124] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#F97316]"
        }
      >
        Read Case Study
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>

      {project.links.live && (
        <Link
          href={project.links.live}
          target="_blank"
          rel="noopener noreferrer"
          className={
            dark
              ? "inline-flex items-center gap-1 text-xs font-medium text-neutral-200 hover:text-white"
              : "inline-flex items-center gap-1 text-xs font-medium text-[#202124] hover:text-[#F97316]"
          }
        >
          Live Site
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      )}

      {project.links.github && (
        <Link
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className={
            dark
              ? "inline-flex items-center gap-1 text-xs font-medium text-neutral-300 hover:text-white"
              : "inline-flex items-center gap-1 text-xs font-medium text-[#777777] hover:text-[#202124]"
          }
        >
          GitHub
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

/* 03 — 11Jersey.shop: Conversational Commerce Editorial Split */
function JerseyFeature({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="rounded-xl border border-[#E8E8E5] bg-white">
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 p-7 sm:p-10 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#F97316]">
                  PROJECT {project.order} · {project.category}
                </span>
                <StatusBadge status={project.status} />
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-[#202124] sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-[#777777]">{project.subtitle}</p>
              </div>

              <p className="text-sm leading-relaxed text-[#555555]">
                {project.shortDescription}
              </p>

              <TechChips items={project.techStack} limit={10} />
            </div>

            <ProjectActions project={project} />
          </div>

          <div className="bg-editorial-grid flex flex-col justify-between border-t border-[#E8E8E5] bg-[#FAFAF8] p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#777777]">
                <Terminal className="h-3.5 w-3.5 text-[#F97316]" />
                AI + Transaction Flow
              </span>
              <span className="font-mono text-[11px] text-[#777777]">MERN + AWS</span>
            </div>

            <div className="my-6 space-y-2.5">
              {[
                { step: "01", title: "Natural-Language Query", sub: "User intent parsed by LangGraph" },
                { step: "02", title: "Pinecone Vector Search", sub: "Semantic jersey matching + live stock filter" },
                { step: "03", title: "Redis Distributed Lock", sub: "Prevents concurrent size overselling" },
                { step: "04", title: "MongoDB ACID Commit", sub: "Atomic order & inventory update" },
              ].map((row) => (
                <div
                  key={row.step}
                  className="flex items-start gap-3 rounded-md border border-[#E8E8E5] bg-white px-3.5 py-2.5"
                >
                  <span className="font-mono text-[11px] font-semibold text-[#F97316]">
                    {row.step}
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#202124]">{row.title}</p>
                    <p className="text-[11px] text-[#777777]">{row.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="font-mono text-[11px] text-[#777777]">
              CI/CD: Multi-stage Docker · GitHub Actions → AWS EC2
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* 04 — HeroPass */
function HeroPassFeature({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="rounded-xl border border-[#E8E8E5] bg-white p-7 sm:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#F97316]">
                PROJECT {project.order} · {project.category}
              </span>
              <StatusBadge status={project.status} />
            </div>

            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-[#202124]">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-[#777777]">{project.subtitle}</p>
            </div>

            <p className="text-sm leading-relaxed text-[#555555]">
              {project.shortDescription}
            </p>

            <TechChips items={project.techStack} limit={6} />
            <ProjectActions project={project} />
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center justify-between rounded-lg border border-[#E8E8E5] bg-[#FAFAF8] p-5">
              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#777777]">
                  Verified Member Pass · Concept UI
                </p>
                <p className="text-sm font-semibold text-[#202124]">
                  Frontline Credential → QR Redemption
                </p>
                <p className="text-xs text-[#777777]">
                  Onboarding · Verification · Merchant Perks
                </p>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-[#E8E8E5] bg-white text-[#202124]">
                <QrCode className="h-6 w-6 text-[#F97316]" />
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* 05 — Park Plus */
function ParkPlusFeature({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="rounded-xl border border-[#E8E8E5] bg-[#F3F3F0]/60 p-7 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#777777]">
                PROJECT {project.order} · Experiment
              </span>
              <StatusBadge status={project.status} />
            </div>

            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-[#202124]">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-[#777777]">{project.subtitle}</p>
            </div>

            <p className="text-sm leading-relaxed text-[#555555]">
              {project.shortDescription}
            </p>

            <TechChips items={project.techStack} limit={4} />
            <ProjectActions project={project} />
          </div>

          <div className="border-t border-[#E8E8E5] pt-4 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#777777]">
              Why it was discontinued
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#555555]">
              Field validation showed manual slot tracking drifts under peak
              load, while IoT gate hardware broke early unit economics.
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProjectsShowcase({
  mode = "featured",
}: {
  mode?: "featured" | "more";
}) {
  const [spotq, stab, jersey, heropass, parkPlus] = projects;
  const isMore = mode === "more";

  return (
    <section id="work" className="border-b border-[#E8E8E5] bg-[#FAFAF8]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
                {isMore ? "The Workshop · More Projects" : "Selected Work · The Workshop"}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#202124] sm:text-4xl">
                {isMore ? "More from the workshop." : "Things I've built."}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#777777]">
              {isMore
                ? "Additional products and experiments from my engineering archive."
                : "A collection of products, experiments, and engineering explorations."}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-8">
          {!isMore && spotq && <SpotQCard project={spotq} />}
          {!isMore && stab && <StabCard project={stab} />}
          {isMore && jersey && <JerseyFeature project={jersey} />}
          {!isMore && heropass && <HeroPassFeature project={heropass} />}
          {isMore && parkPlus && <ParkPlusFeature project={parkPlus} />}
        </div>

        {!isMore && (
          <Reveal>
            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#E8E8E5] bg-white px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium text-[#202124]">
                  More projects &amp; experiments
                </p>
                <p className="mt-0.5 text-xs text-[#777777]">
                  Explore 11Jersey.shop (Live conversational commerce) and Park Plus (Archived experiment).
                </p>
              </div>
              <Link
                href="/work"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#202124] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#F97316]"
              >
                View more
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
