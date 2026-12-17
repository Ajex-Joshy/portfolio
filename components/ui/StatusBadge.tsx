import type { ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: ProjectStatus;
  dark?: boolean;
  className?: string;
}

export function StatusBadge({ status, dark = false, className }: StatusBadgeProps) {
  const isLiveOrBuilding = status === "Live" || status === "Currently Building";

  const colorClasses = (() => {
    if (status === "Currently Building") {
      return dark
        ? "border-orange-500/40 bg-orange-500/10 text-orange-300"
        : "border-orange-500/35 bg-orange-50 text-orange-700";
    }
    if (status === "Live") {
      return dark
        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
        : "border-emerald-600/30 bg-emerald-50 text-emerald-800";
    }
    if (status === "Completed") {
      return dark
        ? "border-white/15 bg-white/5 text-neutral-200"
        : "border-[#D5D5D0] bg-[#F3F3F0] text-[#202124]";
    }
    if (status === "MVP") {
      return dark
        ? "border-amber-400/35 bg-amber-500/10 text-amber-200"
        : "border-amber-600/30 bg-amber-50 text-amber-800";
    }
    return dark
      ? "border-white/10 bg-white/5 text-neutral-400"
      : "border-[#E8E8E5] bg-[#F3F3F0] text-[#777777]";
  })();

  const dotColor =
    status === "Live"
      ? "bg-emerald-500"
      : status === "Currently Building"
        ? "bg-[#F97316]"
        : "";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider",
        colorClasses,
        className
      )}
    >
      {isLiveOrBuilding && (
        <span className="relative flex h-1.5 w-1.5">
          <span
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
              dotColor
            )}
          />
          <span
            className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", dotColor)}
          />
        </span>
      )}
      {status}
    </span>
  );
}
