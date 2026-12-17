"use client";

import { useState } from "react";
import { skillCategories } from "@/data/skills";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function ToolboxSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedCategory);

  return (
    <section id="toolbox" className="border-b border-[#E8E8E5] bg-[#FAFAF8]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
                Technical Toolbox
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#202124] sm:text-3xl">
                Tools I work with.
              </h2>
            </div>

            {/* Subtle category filter */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={cn(
                  "rounded-md border px-2.5 py-1 font-mono text-xs transition-colors",
                  selectedCategory === "all"
                    ? "border-[#202124] bg-[#202124] text-white"
                    : "border-[#E8E8E5] bg-white text-[#777777] hover:border-[#202124] hover:text-[#202124]"
                )}
              >
                All
              </button>
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "rounded-md border px-2.5 py-1 font-mono text-xs transition-colors",
                    selectedCategory === cat.id
                      ? "border-[#202124] bg-[#202124] text-white"
                      : "border-[#E8E8E5] bg-white text-[#777777] hover:border-[#202124] hover:text-[#202124]"
                  )}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-lg border border-[#E8E8E5] bg-white p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-[#202124]">
                      {category.title}
                    </h3>
                    <span className="font-mono text-[11px] text-[#777777]">
                      {category.items.length}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#777777]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E8E8E5] pt-4">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-[#E8E8E5] bg-[#FAFAF8] px-2.5 py-1 font-mono text-xs text-[#202124] transition-colors hover:border-[#F97316]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
