"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

const emptySubscribe = () => () => {};

export function SiteFooter() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#E8E8E5] bg-[#FAFAF8]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        {/* Hobby / Side-Quest Projects */}
        {profile.footer.hobbyProjects.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E8E5] pb-6">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#777777]">
              {profile.footer.hobbyProjectsLabel}
            </span>

            <div className="flex flex-wrap items-center gap-4">
              {profile.footer.hobbyProjects.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E8E8E5] bg-white px-3 py-1.5 font-mono text-xs text-[#202124] transition-colors hover:border-[#F97316] hover:text-[#F97316]"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#777777]" />
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#202124]">
              {profile.footer.credit}
            </p>
            <p className="font-mono text-xs text-[#777777]">
              © {year} {profile.name} · {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-[#777777]">
            <Link
              href={profile.socials.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#202124]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={profile.socials.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#202124]"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={profile.socials.email.href}
              className="inline-flex items-center gap-1 transition-colors hover:text-[#202124]"
            >
              Email
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E8E8E5] bg-white px-3 py-1.5 font-mono text-xs text-[#202124] transition-colors hover:border-[#202124]"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
