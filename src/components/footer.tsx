"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, Check, Copy, Rss } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/profile";

export function Footer() {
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
    <footer className="w-full border-t border-[var(--border)]">
      <div className="relative mx-auto flex w-full max-w-[860px] flex-col gap-4 border-x border-[var(--border)] bg-[var(--bg)] px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-9">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[9px] -left-[6px] select-none font-mono text-[12px] leading-none text-[var(--text-muted)] opacity-60"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[9px] -right-[6px] select-none font-mono text-[12px] leading-none text-[var(--text-muted)] opacity-60"
        >
          +
        </span>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span aria-hidden="true" className="opacity-40">
            ·
          </span>
          <span>{PROFILE.location}</span>
          <span aria-hidden="true" className="opacity-40">
            ·
          </span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            {copied ? (
              <Check className="h-3 w-3 text-[var(--status-green)]" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
            <span>{PROFILE.email}</span>
          </button>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs text-[var(--text-muted)]">
          <Link
            href="/rss.xml"
            target="_blank"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
          >
            <Rss className="h-3 w-3" />
            <span>RSS</span>
          </Link>
          <a
            href="#top"
            className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
