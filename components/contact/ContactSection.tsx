"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus("error");
      setFeedback("Please fill out all fields before sending.");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as { message?: string; error?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            `Could not send message automatically. You can email me directly at ${profile.email}.`
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message sent. Thank you for reaching out.");
      setForm({ name: "", email: "", subject: "", message: "", honeypot: "" });
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while sending. You can email me directly at ${profile.email}.`
      );
    }
  };

  return (
    <section id="contact" className="bg-[#FAFAF8]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Intro & Direct Channels */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#777777]">
                  Contact
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#202124] sm:text-4xl">
                  {profile.contact.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#555555] sm:text-base">
                  {profile.contact.description}
                </p>
              </div>

              <div className="space-y-3 border-t border-[#E8E8E5] pt-6">
                <Link
                  href={profile.socials.email.href}
                  className="flex items-center justify-between rounded-lg border border-[#E8E8E5] bg-white px-4 py-3 text-sm transition-colors hover:border-[#202124]"
                >
                  <span className="flex items-center gap-2.5 font-medium text-[#202124]">
                    <Mail className="h-4 w-4 text-[#F97316]" />
                    {profile.email}
                  </span>
                  <span className="font-mono text-xs text-[#777777]">Email</span>
                </Link>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href={profile.socials.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-[#E8E8E5] bg-white px-4 py-3 text-sm text-[#202124] transition-colors hover:border-[#202124]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4 text-[#777777]" />
                  </Link>

                  <Link
                    href={profile.socials.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-[#E8E8E5] bg-white px-4 py-3 text-sm text-[#202124] transition-colors hover:border-[#202124]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4 text-[#777777]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="rounded-xl border border-[#E8E8E5] bg-white p-6 sm:p-8 lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-field">Website</label>
                  <input
                    id="website-field"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-[#777777]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-md border border-[#E8E8E5] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#202124] placeholder:text-[#9A9A95] focus:border-[#202124] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-[#777777]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="mt-1.5 w-full rounded-md border border-[#E8E8E5] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#202124] placeholder:text-[#9A9A95] focus:border-[#202124] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-wider text-[#777777]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Product collaboration, engineering role, or idea"
                    className="mt-1.5 w-full rounded-md border border-[#E8E8E5] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#202124] placeholder:text-[#9A9A95] focus:border-[#202124] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-[#777777]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me a bit about what you're building or exploring..."
                    className="mt-1.5 w-full resize-y rounded-md border border-[#E8E8E5] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#202124] placeholder:text-[#9A9A95] focus:border-[#202124] focus:bg-white focus:outline-none"
                  />
                </div>

                {status === "error" && feedback && (
                  <p
                    role="alert"
                    className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
                  >
                    {feedback}
                  </p>
                )}

                {status === "success" && feedback && (
                  <p
                    role="status"
                    className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{feedback}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="font-mono text-[11px] text-[#777777]">
                    Direct reply to {profile.email}
                  </p>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center gap-2 rounded-md bg-[#202124] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#F97316] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
