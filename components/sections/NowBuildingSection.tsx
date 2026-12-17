import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function NowBuildingSection() {
  const { title, subtitle, updatedLabel, items } = profile.nowBuilding;

  return (
    <section id="now" className="border-b border-[#E8E8E5] bg-[#FAFAF8]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Journal Header */}
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E8E5] bg-white px-3 py-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F97316]" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#202124]">
                  Currently exploring
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[#202124] sm:text-3xl">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                {subtitle}
              </p>
              <p className="mt-4 font-mono text-xs text-[#777777]">
                {updatedLabel}
              </p>
            </div>

            {/* Right Engineering Journal Entries */}
            <div className="divide-y divide-[#E8E8E5] border-y border-[#E8E8E5] lg:col-span-8">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#F97316]">
                        0{idx + 1}
                      </span>
                      <h3 className="text-base font-semibold text-[#202124]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#555555] sm:pl-6">
                      {item.note}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                    <span className="rounded border border-[#E8E8E5] bg-white px-2 py-0.5 font-mono text-[11px] text-[#777777]">
                      {item.tag}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#777777]">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
