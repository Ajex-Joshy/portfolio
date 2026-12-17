import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllNotes, getNoteBySlug } from "@/lib/notes";

export async function generateStaticParams() {
  return getAllNotes().map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) return {};

  return {
    title: note.title,
    description: note.summary,
    alternates: {
      canonical: `/notes/${note.slug}`,
    },
  };
}

export default function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
          <div className="h-6 w-32 animate-pulse rounded bg-[#E8E8E5]" />
          <div className="mt-8 h-10 w-3/4 animate-pulse rounded bg-[#E8E8E5]" />
        </div>
      }
    >
      <NoteDetailContent params={params} />
    </Suspense>
  );
}

async function NoteDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return (
    <article className="bg-[#FAFAF8]">
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#777777] transition-colors hover:text-[#202124]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Field Notes
        </Link>

        <header className="mt-8 border-b border-[#E8E8E5] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[#F97316]">{note.topic}</span>
            <span className="rounded border border-[#E8E8E5] bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#777777]">
              {note.status === "draft" ? "Editorial Draft" : "Published"}
            </span>
            {note.date && (
              <span className="font-mono text-xs text-[#777777]">{note.date}</span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#202124] sm:text-4xl">
            {note.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#555555]">
            {note.summary}
          </p>
        </header>

        <div className="mt-10 space-y-5 text-base leading-relaxed text-[#333333] [&_blockquote]:rounded-lg [&_blockquote]:border [&_blockquote]:border-[#E8E8E5] [&_blockquote]:bg-white [&_blockquote]:p-4 [&_blockquote]:text-sm [&_blockquote]:text-[#555555] [&_h3]:pt-4 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-[#202124] [&_ol]:list-decimal [&_ol]:space-y-2.5 [&_ol]:pl-5 [&_strong]:font-semibold [&_strong]:text-[#202124] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          <MDXRemote source={note.content} />
        </div>
      </div>
    </article>
  );
}
