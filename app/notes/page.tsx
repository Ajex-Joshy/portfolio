import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileEdit } from "lucide-react";
import { getAllNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Field Notes",
  description:
    "Technical writing, experiments, and engineering observations from building distributed systems, AI agents, and products.",
  alternates: {
    canonical: "/notes",
  },
};

export default function NotesPage() {
  const notes = getAllNotes();
  const published = notes.filter((n) => n.status === "published");
  const drafts = notes.filter((n) => n.status === "draft");

  return (
    <div className="bg-[#FAFAF8]">
      <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#777777] transition-colors hover:text-[#202124]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <header className="mt-8 border-b border-[#E8E8E5] pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
            Field Notes · Thinking
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#202124] sm:text-4xl">
            Notes from the process.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#555555]">
            An MDX-backed engineering journal for documenting architecture
            trade-offs, AI systems experiments, and product lessons.
          </p>
        </header>

        {published.length > 0 ? (
          <section className="mt-10 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#777777]">
              Published Notes
            </h2>
            <div className="divide-y divide-[#E8E8E5] rounded-xl border border-[#E8E8E5] bg-white">
              {published.map((note) => (
                <Link
                  key={note.slug}
                  href={`/notes/${note.slug}`}
                  className="block p-6 transition-colors hover:bg-[#FAFAF8]"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-[#777777]">
                    <span className="text-[#F97316]">{note.topic}</span>
                    {note.date && <span>{note.date}</span>}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-[#202124]">
                    {note.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#555555]">{note.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : (
          <div className="mt-10 rounded-lg border border-[#E8E8E5] bg-white p-6">
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#202124]">
              <FileEdit className="h-4 w-4 text-[#F97316]" />
              <span>No published articles yet</span>
            </div>
            <p className="mt-2 text-sm text-[#555555]">
              Full essays are being drafted from ongoing engineering work. Below
              are the active editorial outlines stored in{" "}
              <code className="rounded bg-[#F3F3F0] px-1.5 py-0.5 font-mono text-xs">
                content/notes/
              </code>
              .
            </p>
          </div>
        )}

        {drafts.length > 0 && (
          <section className="mt-10 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#777777]">
              Editorial Drafts ({drafts.length})
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {drafts.map((draft) => (
                <Link
                  key={draft.slug}
                  href={`/notes/${draft.slug}`}
                  className="group flex flex-col justify-between rounded-lg border border-[#E8E8E5] bg-white p-5 transition-colors hover:border-[#202124]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[#F97316]">
                        {draft.topic}
                      </span>
                      <span className="rounded border border-[#E8E8E5] bg-[#FAFAF8] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#777777]">
                        Draft
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold text-[#202124] group-hover:text-[#F97316]">
                      {draft.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">
                      {draft.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
