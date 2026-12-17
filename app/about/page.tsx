import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { JourneySection } from "@/components/experience/JourneySection";
import { ToolboxSection } from "@/components/skills/ToolboxSection";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.name} — ${profile.role}. ${profile.brandStatement}`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAFAF8]">
      <section className="border-b border-[#E8E8E5] bg-white">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#777777] transition-colors hover:text-[#202124]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>

          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F97316]">
                About · {profile.name}
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#202124] sm:text-4xl">
                {profile.brandStatement}
              </h1>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#555555]">
                {profile.introduction.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <aside className="space-y-4 border-t border-[#E8E8E5] pt-6 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E8E8E5] bg-[#F3F3F0]">
                <Image
                  src={profile.avatarUrl}
                  alt={profile.avatarAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  priority
                  className="object-cover object-top"
                />
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#777777]">
                  Positioning
                </p>
                <p className="mt-1 text-sm font-medium text-[#202124]">
                  {profile.role}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#777777]">
                  Location
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#202124]">
                  <MapPin className="h-3.5 w-3.5 text-[#F97316]" />
                  {profile.location}
                </p>
              </div>

              <div className="space-y-2 border-t border-[#E8E8E5] pt-4 text-sm">
                <Link
                  href={profile.socials.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-[#202124] hover:text-[#F97316]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={profile.socials.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-[#202124] hover:text-[#F97316]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={profile.socials.email.href}
                  className="flex items-center justify-between text-[#202124] hover:text-[#F97316]"
                >
                  <span>{profile.email}</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <JourneySection />
      <ToolboxSection />
    </div>
  );
}
