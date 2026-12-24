"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { toast } from "sonner";
import { SectionFrame, SectionHeader } from "@/components/frame";
import { PROFILE } from "@/data/profile";

export function ContactSection() {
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
    <SectionFrame id="contact">
      <SectionHeader
        index="04"
        title="Get in Touch"
        subtitle="Open to full-stack & backend roles, interesting systems problems, or just a good engineering chat."
      />

      <div className="flex flex-col justify-between gap-6 px-6 py-8 sm:flex-row sm:items-center sm:px-9 sm:py-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            Direct Email
          </p>
          <h3 className="mt-2 font-serif text-2xl leading-snug text-[var(--text)] sm:text-[1.75rem]">
            Building something interesting?{" "}
            <em className="italic text-[var(--text-secondary)]">
              Let&apos;s talk.
            </em>
          </h3>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Email is the fastest way to reach me. I usually reply within a day.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2.5 font-mono text-xs text-[var(--accent)] transition-opacity hover:opacity-85"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Send email</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[var(--status-green)]" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copied ? "Copied" : PROFILE.email}</span>
          </button>
        </div>
      </div>
    </SectionFrame>
  );
}
