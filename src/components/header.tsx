"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowUpRight, Moon, Search, Sun } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { openCommandPalette } from "@/components/command-palette";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Stack", href: "/#stack" },
  { label: "Writing", href: "/writing" },
  { label: "Contact", href: "/#contact" },
];

function SignatureLogo() {
  return (
    <svg
      viewBox="0 0 132 40"
      fill="none"
      aria-hidden="true"
      className="h-7 w-auto text-[var(--text)] transition-colors group-hover:text-[var(--accent)]"
    >
      {/* Flowing calligraphic "Suraj" signature */}
      <path
        d="M28 11.5C24.5 7 15.5 7.5 13 12.5C10.8 16.8 18.5 19.2 22.8 21.8C27.2 24.4 25.5 31 18.5 32C12.8 32.8 8.5 29.5 7 26.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 23.5C31.5 27.5 33.8 29.5 36.8 28.5C39.5 27.6 41.5 24.2 42.5 21.5C41.8 25.5 42.5 28.8 45.2 28.5C47.5 28.2 49.5 25.2 51 21.8C52 19.6 54.5 19.5 55.5 21.2C56.2 22.5 55.2 26.8 57.5 28.2C59.5 29.4 62.5 27.2 64.5 24.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M74.5 21.5C71.2 19.8 66.2 22.2 65.5 25.8C64.9 28.6 67.8 29.6 70.5 28.2C73 26.8 74.8 23.8 75.5 21.5C75.2 25.2 76 28.4 78.8 28.4C81.8 28.4 85.2 24.8 87.2 21.5C86.2 27.5 85 33.5 81.2 36.2C78.8 37.8 75.8 36.8 76.2 34.2C76.6 31.8 81.5 29.5 89.5 27.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Warm amber accent dot on 'j' & subtle ink underline flourish */}
      <circle cx="88.5" cy="14.5" r="1.75" fill="var(--accent)" />
      <path
        d="M22 35.5C48 33.2 82 32.2 118 30.8"
        stroke="var(--accent)"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[860px] items-center justify-between border-x border-[var(--border)] px-6 sm:px-10">
        {/* Handwritten Signature Logo */}
        <Link
          href="/"
          aria-label={`${PROFILE.name} — Home`}
          className="group -ml-1 flex items-center py-1"
        >
          <SignatureLogo />
        </Link>

        {/* Right Nav + Utilities */}
        <div className="flex items-center gap-2">
          <nav
            aria-label="Primary"
            className="mr-2 hidden items-center gap-0.5 sm:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/writing" && pathname.startsWith("/writing");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                    isActive
                      ? "text-[var(--text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
          </nav>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="flex h-8 items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[13px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[11px] leading-none text-[var(--text-muted)] sm:inline">
              ⌘K
            </kbd>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle color theme"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
