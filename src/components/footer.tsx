"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, Rss } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="w-full border-t border-[var(--border)]">
      <div className="relative mx-auto flex w-full max-w-[860px] flex-col gap-4 border-x border-[var(--border)] bg-[var(--bg)] px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[9px] -left-[6px] select-none font-mono text-xs leading-none text-[var(--text-muted)] opacity-60"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[9px] -right-[6px] select-none font-mono text-xs leading-none text-[var(--text-muted)] opacity-60"
        >
          +
        </span>

        <p className="font-mono text-xs text-[var(--text-muted)]">
          © {new Date().getFullYear()} {PROFILE.name}
          <span className="mx-2 opacity-40">·</span>
          {PROFILE.location}
        </p>

        <div className="flex items-center gap-5 font-mono text-xs text-[var(--text-muted)]">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--accent)]"
          >
            Resume
          </a>
          {PROFILE.socials.map((s) => (
            <a
              key={s.key}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--text)]"
            >
              {s.label.split(" ")[0]}
            </a>
          ))}
          <Link
            href="/rss.xml"
            target="_blank"
            aria-label="RSS feed"
            className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text)]"
          >
            <Rss className="h-3.5 w-3.5" />
          </Link>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
