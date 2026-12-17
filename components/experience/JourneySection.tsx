import { experience, technicalEducation } from "@/data/experience";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function JourneySection() {
  return (
    <section id="journey" className="border-b border-[#E8E8E5] bg-[#FAFAF8]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
                Experience · The Journey
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#202124] sm:text-3xl">
                The journey so far.
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#777777]">
              Independent engineering, early-stage venture building, and technical
              coordination.
            </p>
          </div>
        </Reveal>

        {/* Editorial Timeline */}
        <div className="mt-12 divide-y divide-[#E8E8E5] border-y border-[#E8E8E5]">
          {experience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <div className="grid gap-6 py-8 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#F97316]">
                      0{idx + 1}
                    </span>
                    <span className="rounded border border-[#E8E8E5] bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#777777]">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[#202124]">
                    {item.organization}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#555555]">
                    {item.role}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#777777]">
                    {item.period}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-4 md:col-span-8">
                  <p className="text-sm leading-relaxed text-[#555555]">
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.focus.map((f) => (
                      <span
                        key={f}
                        className="rounded-md border border-[#E8E8E5] bg-white px-2.5 py-1 text-xs text-[#202124]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Technical Education & Learning Experiences */}
        <Reveal>
          <div className="mt-14">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
              Technical Education & Learning
            </p>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {technicalEducation.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-lg border border-[#E8E8E5] bg-white p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#F97316]">
                      {edu.area}
                    </span>
                    <span className="font-mono text-[11px] text-[#777777]">
                      {edu.period}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-[#202124]">
                    {edu.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                    {edu.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#E8E8E5] pt-3 text-xs text-[#555555]">
                    {edu.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-[#F97316]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
