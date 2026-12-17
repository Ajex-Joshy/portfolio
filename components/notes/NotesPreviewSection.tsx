import Link from "next/link";
import { ArrowRight, FileEdit } from "lucide-react";
import { getAllNotes } from "@/lib/notes";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function NotesPreviewSection() {
  const notes = getAllNotes();
  const published = notes.filter((n) => n.status === "published");
  const drafts = notes.filter((n) => n.status === "draft");

  return (
    <section id="notes" className="border-b border-[#E8E8E5] bg-[#FAFAF8]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
                Field Notes · Thinking
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#202124] sm:text-3xl">
                Notes from the process.
              </h2>
            </div>

            <Link
              href="/notes"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#202124] transition-colors hover:text-[#F97316]"
            >
              Open Field Notes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {published.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {published.slice(0, 4).map((note) => (
              <Link
                key={note.slug}
                href={`/notes/${note.slug}`}
                className="group rounded-lg border border-[#E8E8E5] bg-white p-6 transition-colors hover:border-[#202124]"
              >
                <div className="flex items-center justify-between font-mono text-xs text-[#777777]">
                  <span className="text-[#F97316]">{note.topic}</span>
                  {note.date && <span>{note.date}</span>}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#202124] group-hover:text-[#F97316]">
                  {note.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                  {note.summary}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="mt-10 rounded-xl border border-[#E8E8E5] bg-white p-7 sm:p-8">
              <div className="flex flex-col gap-3 border-b border-[#E8E8E5] pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <FileEdit className="h-4 w-4 text-[#F97316]" />
                  <p className="text-sm font-medium text-[#202124]">
                    Editorial Drafts in Progress
                  </p>
                </div>
                <span className="font-mono text-xs text-[#777777]">
                  No published articles yet · MDX-backed
                </span>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {drafts.map((draft) => (
                  <Link
                    key={draft.slug}
                    href={`/notes/${draft.slug}`}
                    className="group flex flex-col justify-between rounded-lg border border-[#E8E8E5] bg-[#FAFAF8] p-5 transition-colors hover:border-[#202124]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-[#F97316]">
                          {draft.topic}
                        </span>
                        <span className="rounded border border-[#E8E8E5] bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#777777]">
                          Editorial Draft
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
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
