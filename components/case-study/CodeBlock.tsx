"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { CodeExcerpt } from "@/data/projects";

export function CodeBlock({ excerpt }: { excerpt: CodeExcerpt }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(excerpt.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-[#2A2C30] bg-[#141517] text-neutral-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#181A1D] px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-medium text-neutral-200">
            {excerpt.title}
          </span>
          <span className="hidden font-mono text-[11px] text-neutral-500 sm:inline">
            {excerpt.filename}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-neutral-300 transition-colors hover:border-white/25 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Copy
            </>
          )}
        </button>
      </div>

      <p className="border-b border-white/10 px-4 py-2 text-xs text-neutral-400">
        {excerpt.description}
      </p>

      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-neutral-200">
        <code>{excerpt.code}</code>
      </pre>
    </div>
  );
}
