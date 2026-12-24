"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { toast } from "sonner";
import { GUTTER, SectionFrame, SectionHeader } from "@/components/frame";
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

      <div
        className={`flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between sm:py-12 ${GUTTER}`}
      >
        <div className="max-w-[420px]">
          <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em] text-[var(--text)]">
            Building something interesting?{" "}
            <em className="font-serif text-[1.08em] font-normal italic tracking-normal text-[var(--accent)]">
              Let&apos;s talk.
            </em>
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-muted)]">
            Email is the fastest way to reach me. I usually reply within a day.
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[var(--accent)] px-4 text-sm font-medium text-[#0e0e0d] transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4 shrink-0" />
            <span>Send email</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-4 font-mono text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[var(--status-green)]" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span>{copied ? "Copied!" : PROFILE.email}</span>
          </button>
        </div>
      </div>
    </SectionFrame>
  );
}
