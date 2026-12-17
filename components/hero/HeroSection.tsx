import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E8E8E5] bg-[#FAFAF8]">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        {/* Top editorial meta bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E8E5] pb-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
            {profile.introLabel}
          </p>

          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#202124]">
            <MapPin className="h-3.5 w-3.5 text-[#F97316]" />
            <span>{profile.location}</span>
          </p>
        </div>

        {/* Main asymmetric hero grid */}
        <div className="mt-10 grid items-center gap-10 sm:grid-cols-12 sm:gap-8 lg:gap-14">
          {/* Left: Bold Editorial Statement & Actions */}
          <div className="sm:col-span-7">
            <h1 className="space-y-2 text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#202124] sm:text-4xl lg:text-[3.15rem]">
              <span className="block">
                An <span className="font-semibold">Engineer</span>{" "}
                <span className="font-normal text-[#555555]">by craft.</span>
              </span>

              <span className="block">
                A <span className="font-semibold">Generalist</span>{" "}
                <span className="font-normal text-[#555555]">by mentality.</span>
              </span>

              <span className="block">
                A{" "}
                <span className="relative inline-block text-[#F97316]">
                  Builder
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 140 12"
                    fill="none"
                    className="absolute -bottom-1 left-0 h-2.5 w-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 8.5C36 3.5 96 2.5 138 7"
                      stroke="#F97316"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                <span className="font-normal text-[#202124]">by instinct.</span>
              </span>
            </h1>

            {/* CTAs & Socials */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="#work"
                className="inline-flex items-center gap-2 rounded-md bg-[#202124] px-5 py-3 text-sm font-medium text-[#FAFAF8] transition-colors hover:bg-[#F97316]"
              >
                View Selected Work
                <ArrowDownRight className="h-4 w-4" />
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-[#D5D5D0] bg-white px-5 py-3 text-sm font-medium text-[#202124] transition-colors hover:border-[#202124]"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Right: Expressive Brush Stroke + Ink Scatter + Cutout Portrait */}
          <div className="sm:col-span-5">
            <figure className="relative mx-auto max-w-md sm:ml-auto sm:mr-0">
              <div className="relative aspect-[4/4.4] w-full">
                {/* Organic Brush, Ink Lines & Paint Scatter Backdrop */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 460"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                >
                  {/* Sweeping warm orange brush stroke */}
                  <path
                    d="M44 268C78 164 168 86 296 78C346 75 378 96 368 128C354 172 288 186 254 228C220 270 304 294 358 274C386 264 396 296 352 332C282 388 148 394 74 344C38 320 28 298 44 268Z"
                    fill="#F97316"
                    fillOpacity="0.88"
                  />

                  {/* Secondary dry-brush texture streak */}
                  <path
                    d="M66 142C126 98 214 68 314 64"
                    stroke="#F97316"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeOpacity="0.32"
                  />
                  <path
                    d="M92 382C176 410 272 396 356 346"
                    stroke="#F97316"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeOpacity="0.4"
                  />

                  {/* Expressive charcoal ink sketch arcs */}
                  <path
                    d="M28 206C62 112 162 42 292 46C358 48 402 94 398 162"
                    stroke="#202124"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeDasharray="6 8"
                    strokeOpacity="0.5"
                  />
                  <path
                    d="M36 336C88 408 228 438 346 376"
                    stroke="#202124"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeOpacity="0.65"
                  />
                  <path
                    d="M324 52L376 96M352 44L394 80"
                    stroke="#202124"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeOpacity="0.45"
                  />

                  {/* Paint scatter & ink flecks */}
                  <circle cx="56" cy="112" r="5" fill="#F97316" />
                  <circle cx="40" cy="128" r="2.5" fill="#202124" />
                  <circle cx="76" cy="88" r="2" fill="#F97316" />
                  <circle cx="348" cy="58" r="4" fill="#F97316" fillOpacity="0.85" />
                  <circle cx="378" cy="126" r="6" fill="#202124" fillOpacity="0.8" />
                  <circle cx="394" cy="144" r="2.5" fill="#F97316" />
                  <circle cx="386" cy="242" r="4.5" fill="#F97316" />
                  <circle cx="372" cy="258" r="2" fill="#202124" />
                  <circle cx="24" cy="252" r="3.5" fill="#202124" fillOpacity="0.7" />
                  <circle cx="36" cy="366" r="4" fill="#F97316" />
                  <circle cx="340" cy="396" r="3" fill="#202124" fillOpacity="0.6" />
                  <path
                    d="M312 38C316 34 323 36 320 42C318 46 309 42 312 38Z"
                    fill="#202124"
                    fillOpacity="0.75"
                  />
                  <path
                    d="M64 388C69 384 74 389 70 394C66 398 60 391 64 388Z"
                    fill="#F97316"
                  />
                </svg>

                {/* Cutout Portrait layered above the brush & scatter */}
                <Image
                  src={profile.avatarUrl}
                  alt={profile.avatarAlt}
                  fill
                  sizes="(max-width: 768px) 90vw, 440px"
                  priority
                  className="relative z-10 object-contain object-bottom drop-shadow-[0_12px_20px_rgba(32,33,36,0.12)]"
                />
              </div>

              <figcaption className="relative z-10 flex items-baseline justify-between border-t border-[#202124] pt-3">
                <span className="text-sm font-semibold text-[#202124]">
                  {profile.name}
                </span>
                <Link
                  href={profile.socials.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-mono text-[11px] uppercase tracking-wider text-[#777777] hover:text-[#202124]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
