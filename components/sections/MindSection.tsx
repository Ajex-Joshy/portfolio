import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function MindSection() {
  return (
    <section id="mind" className="border-b border-[#E8E8E5] bg-[#FAFAF8]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
                The Mind
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#202124] sm:text-3xl">
                Beyond the code.
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#777777]">
              Three lenses I use when approaching a new system, product idea, or
              technical unknown.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 border-t border-[#E8E8E5] pt-10 md:grid-cols-3 md:gap-0">
          {profile.mindDimensions.map((dim, idx) => (
            <Reveal
              key={dim.number}
              delay={idx * 0.06}
              className={
                idx < profile.mindDimensions.length - 1
                  ? "md:border-r md:border-[#E8E8E5] md:pr-8"
                  : ""
              }
            >
              <div className={idx > 0 ? "md:pl-8" : ""}>
                <span className="font-mono text-xs text-[#F97316]">
                  {dim.number}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-[#202124]">
                  {dim.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">
                  {dim.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
