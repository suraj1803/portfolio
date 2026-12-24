"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import { toast } from "sonner";
import { GUTTER, SectionFrame } from "@/components/frame";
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
      <div className={`relative pt-14 pb-12 sm:pt-20 sm:pb-16 ${GUTTER}`}>
        <div
          aria-hidden="true"
          className="bg-dot-matrix hero-dot-mask pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 animate-fade-up">
          {/* Role + Location */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs text-[var(--text-muted)]">
            <p className="uppercase tracking-[0.08em]">{PROFILE.role}</p>
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          {/* Headline */}
          <h1 className="max-w-[720px] text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text)] sm:text-[3.5rem] sm:leading-[1.04]">
            {PROFILE.headlineLead}{" "}
            <em className="font-serif text-[1.08em] font-normal italic tracking-[-0.01em] text-[var(--accent)]">
              {PROFILE.headlineAccent}
            </em>{" "}
            {PROFILE.headlineTail}
          </h1>

          {/* Bio */}
          <p className="mt-6 max-w-[600px] text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px] sm:leading-[1.65]">
            {PROFILE.bio}
          </p>
        </div>
      </div>

      {/* Social & Email strip */}
      <div className="grid grid-cols-2 border-t border-[var(--border)] sm:grid-cols-4">
        {PROFILE.socials.map((social, idx) => (
          <a
            key={social.key}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center justify-between gap-3 border-[var(--border)] px-5 py-4 transition-colors hover:bg-[var(--surface-hover)] sm:px-6 ${
              idx % 2 === 0 ? "border-r" : "sm:border-r"
            } ${idx < 2 ? "border-b sm:border-b-0" : ""}`}
          >
            <div className="min-w-0">
              <div className="text-sm font-medium text-[var(--text)]">
                {social.label}
              </div>
              <div className="mt-0.5 truncate font-mono text-xs text-[var(--text-muted)]">
                {social.handle}
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
          </a>
        ))}

        <button
          type="button"
          onClick={handleCopyEmail}
          className="group flex items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-[var(--surface-hover)] sm:px-6"
        >
          <div className="min-w-0">
            <div className="text-sm font-medium text-[var(--text)]">Email</div>
            <div className="mt-0.5 truncate font-mono text-xs text-[var(--text-muted)]">
              {copied ? "Copied!" : "Click to copy"}
            </div>
          </div>
          {copied ? (
            <Check className="h-4 w-4 shrink-0 text-[var(--status-green)]" />
          ) : (
            <Copy className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]" />
          )}
        </button>
      </div>
    </SectionFrame>
  );
}
