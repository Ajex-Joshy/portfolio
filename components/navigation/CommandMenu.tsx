"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Compass,
  FolderKanban,
  Mail,
  Search,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

interface CommandAction {
  id: string;
  group: "Navigation" | "Selected Work" | "Connect";
  label: string;
  hint?: string;
  href: string;
  external?: boolean;
  icon: "nav" | "project" | "github" | "linkedin" | "mail";
}

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const navActions: CommandAction[] = [
      { id: "nav-home", group: "Navigation", label: "Home", hint: "/", href: "/", icon: "nav" },
      { id: "nav-work", group: "Navigation", label: "Selected Work", hint: "#work", href: "/#work", icon: "nav" },
      { id: "nav-about", group: "Navigation", label: "About", hint: "/about", href: "/about", icon: "nav" },
      { id: "nav-journey", group: "Navigation", label: "Journey", hint: "#journey", href: "/#journey", icon: "nav" },
      { id: "nav-toolbox", group: "Navigation", label: "Technical Toolbox", hint: "#toolbox", href: "/#toolbox", icon: "nav" },
      { id: "nav-notes", group: "Navigation", label: "Field Notes", hint: "/notes", href: "/notes", icon: "nav" },
      { id: "nav-contact", group: "Navigation", label: "Contact", hint: "#contact", href: "/#contact", icon: "nav" },
    ];

    const projectActions: CommandAction[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Selected Work",
      label: `${p.order} · ${p.name}`,
      hint: p.status,
      href: `/work/${p.slug}`,
      icon: "project",
    }));

    const connectActions: CommandAction[] = [
      {
        id: "conn-github",
        group: "Connect",
        label: "Visit GitHub",
        hint: profile.socials.github.handle,
        href: profile.socials.github.href,
        external: true,
        icon: "github",
      },
      {
        id: "conn-linkedin",
        group: "Connect",
        label: "Visit LinkedIn",
        hint: profile.socials.linkedin.handle,
        href: profile.socials.linkedin.href,
        external: true,
        icon: "linkedin",
      },
      {
        id: "conn-email",
        group: "Connect",
        label: "Send an email",
        hint: profile.email,
        href: profile.socials.email.href,
        external: true,
        icon: "mail",
      },
    ];

    return [...navActions, ...projectActions, ...connectActions];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q)) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const closeMenu = () => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (prev) {
            setQuery("");
            setActiveIndex(0);
            return false;
          }
          return true;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      }
    };

    const onCustomOpen = () => {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-menu", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-menu", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 10);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const execute = (action: CommandAction) => {
    closeMenu();
    if (action.external) {
      window.open(action.href, "_blank", "noopener,noreferrer");
    } else {
      router.push(action.href);
    }
  };

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filtered[activeIndex];
      if (target) execute(target);
    }
  };

  if (!open) return null;

  const renderIcon = (icon: CommandAction["icon"]) => {
    switch (icon) {
      case "project":
        return <FolderKanban className="h-4 w-4 text-[#F97316]" />;
      case "github":
        return <Code2 className="h-4 w-4 text-[#777777]" />;
      case "linkedin":
        return <Briefcase className="h-4 w-4 text-[#777777]" />;
      case "mail":
        return <Mail className="h-4 w-4 text-[#777777]" />;
      default:
        return <Compass className="h-4 w-4 text-[#777777]" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#202124]/40 px-4 pt-20 backdrop-blur-xs sm:pt-28"
      onClick={closeMenu}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-lg border border-[#E8E8E5] bg-[#FAFAF8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleListKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-[#E8E8E5] bg-white px-4 py-3">
          <Search className="h-4 w-4 text-[#777777]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a section, case study, or link..."
            className="w-full bg-transparent text-sm text-[#202124] placeholder:text-[#9A9A95] focus:outline-none"
          />
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close command menu"
            className="rounded p-1 text-[#777777] hover:bg-[#F3F3F0] hover:text-[#202124]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[#777777]">
              No matching destinations for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((action, idx) => (
              <button
                key={action.id}
                type="button"
                onClick={() => execute(action)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={cn(
                  "flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm transition-colors",
                  idx === activeIndex
                    ? "bg-white text-[#202124] shadow-xs ring-1 ring-[#E8E8E5]"
                    : "text-[#202124] hover:bg-white/60"
                )}
              >
                <span className="flex items-center gap-3">
                  {renderIcon(action.icon)}
                  <span className="font-medium">{action.label}</span>
                </span>
                <span className="flex items-center gap-2 font-mono text-xs text-[#777777]">
                  {action.hint}
                  {action.external && <ArrowUpRight className="h-3.5 w-3.5" />}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E8E8E5] bg-[#F3F3F0]/60 px-4 py-2 font-mono text-[11px] text-[#777777]">
          <span>↑↓ navigate · ↵ select</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
