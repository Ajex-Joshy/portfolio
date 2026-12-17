"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { navItems } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  onOpenCommandMenu?: () => void;
}

export function SiteHeader({ onOpenCommandMenu }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleOpenCmd = () => {
    if (onOpenCommandMenu) {
      onOpenCommandMenu();
    } else {
      window.dispatchEvent(new CustomEvent("open-command-menu"));
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200",
        scrolled
          ? "border-b border-[#E8E8E5] bg-[#FAFAF8]/90 backdrop-blur-md"
          : "border-b border-transparent bg-[#FAFAF8]/80 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-[0.14em] text-[#202124] uppercase"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center border border-[#202124] font-mono text-[11px] font-medium transition-colors group-hover:border-[#F97316] group-hover:bg-[#F97316] group-hover:text-white">
            {profile.monogram}
          </span>
          <span>{profile.name}</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === pathname ||
              (item.href !== "/" &&
                !item.href.startsWith("/#") &&
                pathname.startsWith(item.href));

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "editorial-link text-sm transition-colors",
                  isActive
                    ? "font-medium text-[#202124]"
                    : "text-[#777777] hover:text-[#202124]"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={handleOpenCmd}
            aria-label="Open command menu"
            className="inline-flex items-center gap-2 rounded-md border border-[#E8E8E5] bg-white px-2.5 py-1.5 font-mono text-xs text-[#777777] transition-colors hover:border-[#202124] hover:text-[#202124]"
          >
            <Search className="h-3.5 w-3.5" />
            <span>⌘K</span>
          </button>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={handleOpenCmd}
            aria-label="Open command menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E8E8E5] bg-white text-[#202124]"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E8E8E5] bg-white text-[#202124]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E8E8E5] bg-[#FAFAF8] px-5 py-5 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-[#E8E8E5] py-2.5 text-base font-medium text-[#202124]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#777777]">→</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
