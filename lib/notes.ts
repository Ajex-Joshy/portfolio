import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

export type NoteStatus = "published" | "draft";

export interface NoteFrontmatter {
  title: string;
  summary: string;
  topic: string;
  status: NoteStatus;
  date?: string;
  readingTime?: string;
}

export interface NoteEntry extends NoteFrontmatter {
  slug: string;
  content: string;
}

export function getAllNotes(): NoteEntry[] {
  if (!fs.existsSync(NOTES_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(NOTES_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const notes = files.map((file) => {
    const slug = file.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(NOTES_DIR, file), "utf-8");
    const { data, content } = matter(raw);

    return {
      slug,
      title: String(data.title ?? slug),
      summary: String(data.summary ?? ""),
      topic: String(data.topic ?? "Engineering"),
      status: data.status === "published" ? ("published" as const) : ("draft" as const),
      date: data.date ? String(data.date) : undefined,
      readingTime: data.readingTime ? String(data.readingTime) : undefined,
      content,
    };
  });

  // Published notes first, then drafts alphabetically
  return notes.sort((a, b) => {
    if (a.status !== b.status) {
      return a.status === "published" ? -1 : 1;
    }
    return a.title.localeCompare(b.title);
  });
}

export function getPublishedNotes(): NoteEntry[] {
  return getAllNotes().filter((n) => n.status === "published");
}

export function getDraftNotes(): NoteEntry[] {
  return getAllNotes().filter((n) => n.status === "draft");
}

export function getNoteBySlug(slug: string): NoteEntry | undefined {
  return getAllNotes().find((note) => note.slug === slug);
}
