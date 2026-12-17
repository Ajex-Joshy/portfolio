import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";

export const metadata: Metadata = {
  title: "All Work",
  description:
    "Complete archive of products, distributed systems, AI security platforms, and product experiments built by Ajex Joshy.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkArchivePage() {
  return (
    <div className="bg-[#FAFAF8]">
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#777777] transition-colors hover:text-[#202124]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>
      </div>
      <ProjectsShowcase mode="more" />
    </div>
  );
}
