import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
} from "lucide-react";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { buildProjectJsonLd } from "@/lib/metadata";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CodeBlock } from "@/components/case-study/CodeBlock";
import { StabProductShowcase } from "@/components/case-study/StabProductShowcase";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.name} — ${project.subtitle}`,
    description: project.shortDescription,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — ${project.subtitle}`,
      description: project.shortDescription,
    },
  };
}

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
          <div className="h-6 w-32 animate-pulse rounded bg-[#E8E8E5]" />
          <div className="mt-8 h-12 w-2/3 animate-pulse rounded bg-[#E8E8E5]" />
          <div className="mt-4 h-6 w-1/2 animate-pulse rounded bg-[#E8E8E5]" />
        </div>
      }
    >
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const { caseStudy } = project;
  const jsonLd = buildProjectJsonLd(project);

  return (
    <article className="bg-[#FAFAF8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Top Case Study Header */}
      <header className="border-b border-[#E8E8E5] bg-white">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#777777] transition-colors hover:text-[#202124]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Selected Work
          </Link>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#F97316]">
              PROJECT {project.order} · {project.category}
            </span>
            <StatusBadge status={project.status} />
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#202124] sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-2 text-lg text-[#555555] sm:text-xl">
            {project.subtitle}
          </p>

          {project.configurableDisplayNote && (
            <p className="mt-2 font-mono text-xs text-[#777777]">
              {project.configurableDisplayNote}
            </p>
          )}

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#555555]">
            {project.shortDescription}
          </p>

          {/* Links & Stack */}
          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E8E8E5] pt-6">
            {project.links.live && (
              <Link
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#202124] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#F97316]"
              >
                Visit Live Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
            {project.links.github && (
              <Link
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D5D5D0] bg-[#FAFAF8] px-4 py-2 text-xs font-medium text-[#202124] transition-colors hover:border-[#202124]"
              >
                View Source on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[#E8E8E5] bg-[#FAFAF8] px-2.5 py-1 font-mono text-xs text-[#555555]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Main Case Study Body */}
      <div className="mx-auto max-w-5xl space-y-16 px-5 py-14 sm:px-8 sm:py-20">
        {/* 1. Overview & Problem & Product Thinking */}
        <section className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
              01 · Context
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#202124]">
              Overview & Problem
            </h2>
          </div>

          <div className="space-y-6 md:col-span-8">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#F97316]">
                Project Overview
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#555555]">
                {caseStudy.overview}
              </p>
            </div>

            <div className="border-t border-[#E8E8E5] pt-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#777777]">
                Problem Statement
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#555555]">
                {caseStudy.problemStatement}
              </p>
            </div>

            <div className="border-t border-[#E8E8E5] pt-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#777777]">
                Product Thinking
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#555555]">
                {caseStudy.productThinking}
              </p>
            </div>
          </div>
        </section>

        {/* Origin Story & Team (when present) */}
        {caseStudy.originStory && (
          <section className="grid gap-10 border-t border-[#E8E8E5] pt-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F97316]">
                Origin Story
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#202124]">
                {caseStudy.originStory.title}
              </h2>
            </div>

            <div className="space-y-6 md:col-span-8">
              <div className="space-y-4 text-base leading-relaxed text-[#555555]">
                {caseStudy.originStory.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {caseStudy.originStory.teamPhotoUrl && (
                <figure className="overflow-hidden rounded-xl border border-[#E8E8E5] bg-white">
                  <div className="relative aspect-[16/11] w-full bg-[#F3F3F0]">
                    <Image
                      src={caseStudy.originStory.teamPhotoUrl}
                      alt={caseStudy.originStory.teamPhotoAlt || `${project.name} team`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 720px"
                      className="object-cover"
                    />
                  </div>
                  {caseStudy.originStory.teamPhotoCaption && (
                    <figcaption className="border-t border-[#E8E8E5] px-5 py-3 font-mono text-xs text-[#777777]">
                      {caseStudy.originStory.teamPhotoCaption}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          </section>
        )}

        {/* Video Walkthroughs (when present) */}
        {caseStudy.videos && caseStudy.videos.length > 0 && (
          <section className="space-y-6 border-t border-[#E8E8E5] pt-14">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
                  Video Walkthroughs
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-[#202124]">
                  Demos &amp; System Walkthroughs
                </h2>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {caseStudy.videos.map((video) => (
                <div
                  key={video.youtubeId}
                  className="overflow-hidden rounded-xl border border-[#E8E8E5] bg-white"
                >
                  <div className="relative aspect-video w-full bg-[#141517]">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-[#E8E8E5] px-4 py-3">
                    <p className="text-xs font-medium text-[#202124]">
                      {video.title}
                    </p>
                    <Link
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#F97316] hover:underline"
                    >
                      YouTube
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* STAB Product Showcase */}
        {project.slug === "stab" && caseStudy.safetyBoundaries && (
          <section className="space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
                Product Showcase
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#202124]">
                STAB Security Platform Architecture & Workflow
              </h2>
            </div>

            <StabProductShowcase safetyBoundaries={caseStudy.safetyBoundaries} />

            {caseStudy.capabilityRoadmap && (
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-[#E8E8E5] bg-white p-6">
                  <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Implemented / Current Scope
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#555555]">
                    {caseStudy.capabilityRoadmap.implemented.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#E8E8E5] bg-white p-6">
                  <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F97316]">
                    <Clock className="h-4 w-4" />
                    Planned Features
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#555555]">
                    {caseStudy.capabilityRoadmap.planned.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </section>
        )}

        {/* 2. Architecture & Interactive Diagram */}
        <section className="space-y-6 border-t border-[#E8E8E5] pt-14">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
                02 · System Design
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#202124]">
                Architecture
              </h2>
            </div>

            <div className="space-y-4 md:col-span-8">
              <p className="text-base leading-relaxed text-[#555555]">
                {caseStudy.architecture.summary}
              </p>
              <ul className="space-y-2 text-sm text-[#555555]">
                {caseStudy.architecture.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {caseStudy.architecture.imageUrl && (
            <figure className="overflow-hidden rounded-xl border border-[#2A2C30] bg-[#141517]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={caseStudy.architecture.imageUrl}
                  alt={caseStudy.architecture.imageAlt || `${project.name} system architecture diagram`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 960px"
                  className="object-contain p-2 sm:p-4"
                />
              </div>
              <figcaption className="border-t border-white/10 px-5 py-3 font-mono text-xs text-neutral-400">
                Full System Design — {project.name} (Kubernetes, Event Queues, ML Backend &amp; Observability)
              </figcaption>
            </figure>
          )}
        </section>

        {/* 3. Technology Choices & Implementation */}
        <section className="grid gap-10 border-t border-[#E8E8E5] pt-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
              03 · Build
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#202124]">
              Technology & Implementation
            </h2>
          </div>

          <div className="space-y-8 md:col-span-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {caseStudy.technologyChoices.map((choice) => (
                <div
                  key={choice.name}
                  className="rounded-lg border border-[#E8E8E5] bg-white p-5"
                >
                  <p className="text-sm font-semibold text-[#202124]">
                    {choice.name}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#555555]">
                    {choice.reason}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-[#E8E8E5] bg-white p-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#777777]">
                Implementation Notes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                {caseStudy.implementation.summary}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#555555]">
                {caseStudy.implementation.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#202124]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {caseStudy.codeExcerpts?.map((excerpt) => (
              <CodeBlock key={excerpt.title} excerpt={excerpt} />
            ))}
          </div>
        </section>

        {/* 4. Challenges & Engineering Decisions */}
        <section className="grid gap-10 border-t border-[#E8E8E5] pt-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
              04 · Trade-offs
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#202124]">
              Challenges & Decisions
            </h2>
          </div>

          <div className="space-y-6 md:col-span-8">
            <div className="space-y-4">
              {caseStudy.challenges.map((c) => (
                <div
                  key={c.title}
                  className="rounded-lg border border-[#E8E8E5] bg-white p-5"
                >
                  <h3 className="text-sm font-semibold text-[#202124]">
                    {c.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                    {c.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="divide-y divide-[#E8E8E5] rounded-lg border border-[#E8E8E5] bg-white">
              {caseStudy.engineeringDecisions.map((ed) => (
                <div key={ed.decision} className="p-5">
                  <p className="font-mono text-xs text-[#F97316]">
                    Decision: {ed.decision}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                    {ed.tradeoff}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Park Plus Discontinuation Findings */}
        {caseStudy.discontinuationNotes && (
          <section className="grid gap-10 border-t border-[#E8E8E5] pt-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
                Field Validation
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#202124]">
                Why It Was Discontinued
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 md:col-span-8">
              <div className="rounded-lg border border-[#E8E8E5] bg-white p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#777777]">
                  Validation Findings
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#555555]">
                  {caseStudy.discontinuationNotes.validationFindings.map((f) => (
                    <li key={f}>· {f}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-[#E8E8E5] bg-white p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#777777]">
                  Reasons for Archiving
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#555555]">
                  {caseStudy.discontinuationNotes.whyDiscontinued.map((r) => (
                    <li key={r}>· {r}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* 5. Outcomes & Learnings */}
        <section className="grid gap-10 border-t border-[#E8E8E5] pt-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
              05 · Reflection
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#202124]">
              Outcomes & Learnings
            </h2>
          </div>

          <div className="md:col-span-8">
            <ul className="space-y-3 rounded-lg border border-[#E8E8E5] bg-white p-6 text-sm leading-relaxed text-[#555555]">
              {caseStudy.outcomesAndLearnings.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project navigation"
          className="grid gap-4 border-t border-[#E8E8E5] pt-10 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              href={`/work/${prev.slug}`}
              className="group rounded-lg border border-[#E8E8E5] bg-white p-5 transition-colors hover:border-[#202124]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#777777]">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Project
              </span>
              <p className="mt-2 text-lg font-semibold text-[#202124] group-hover:text-[#F97316]">
                {prev.order} · {prev.name}
              </p>
              <p className="mt-0.5 text-xs text-[#777777]">{prev.subtitle}</p>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="group rounded-lg border border-[#E8E8E5] bg-white p-5 text-right transition-colors hover:border-[#202124]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#777777]">
                Next Project
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <p className="mt-2 text-lg font-semibold text-[#202124] group-hover:text-[#F97316]">
                {next.order} · {next.name}
              </p>
              <p className="mt-0.5 text-xs text-[#777777]">{next.subtitle}</p>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </article>
  );
}
