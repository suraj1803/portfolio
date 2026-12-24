"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import { toast } from "sonner";
import { SectionFrame } from "@/components/frame";
import { PROFILE } from "@/data/profile";

export function Hero() {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success(`Copied ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <SectionFrame
      id="intro"
      noTopBorder
      showCrosshairs={false}
      className="overflow-hidden"
    >
      {/* Main Hero Canvas */}
      <div className="relative px-6 pt-12 pb-10 sm:px-9 sm:pt-16 sm:pb-12">
        {/* Subtle architectural dot matrix */}
        <div
          aria-hidden="true"
          className="bg-dot-matrix hero-dot-mask pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 animate-fade-up">
          {/* Status + Location Row */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-green)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--status-green)]" />
              </span>
              <span>{PROFILE.status}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
              <MapPin className="h-3 w-3 text-[var(--accent)]" />
              <span>
                {PROFILE.location} · {PROFILE.timezone}
              </span>
            </div>
          </div>

          {/* Editorial Serif Display Headline */}
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {PROFILE.name} — {PROFILE.role}
          </p>

          <h1 className="max-w-2xl font-serif text-[2.75rem] leading-[1.06] tracking-[-0.015em] text-[var(--text)] sm:text-[3.75rem]">
            {PROFILE.headlineLead}{" "}
            <em className="italic text-[var(--accent)]">
              {PROFILE.headlineAccent}
            </em>{" "}
            {PROFILE.headlineTail}
          </h1>

          {/* Concise Bio */}
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {PROFILE.bio}
          </p>
        </div>
      </div>

      {/* Hairline-divided Social & Quick Contact Strip */}
      <div className="grid grid-cols-2 border-t border-[var(--border)] sm:grid-cols-4">
        {PROFILE.socials.map((social) => (
          <a
            key={social.key}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between border-r border-b border-[var(--border)] px-5 py-3.5 transition-colors last:border-r-0 hover:bg-[var(--surface-hover)] sm:border-b-0"
          >
            <div className="min-w-0">
              <div className="text-xs font-medium text-[var(--text)]">
                {social.label}
              </div>
              <div className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                {social.handle}
              </div>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
          </a>
        ))}

        {/* Copy Email Cell */}
        <button
          type="button"
          onClick={handleCopyEmail}
          className="group flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5 text-left transition-colors hover:bg-[var(--surface-hover)] sm:border-b-0"
        >
          <div className="min-w-0">
            <div className="text-xs font-medium text-[var(--text)]">Email</div>
            <div className="truncate font-mono text-[11px] text-[var(--text-muted)]">
              {PROFILE.email}
            </div>
          </div>
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0 text-[var(--status-green)]" />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]" />
          )}
        </button>
      </div>
    </SectionFrame>
  );
}
