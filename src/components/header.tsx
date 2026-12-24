"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Moon, Search, Sun } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { openCommandPalette } from "@/components/command-palette";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Stack", href: "/#stack" },
  { label: "Writing", href: "/writing" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[860px] items-center justify-between border-x border-[var(--border)] px-6 sm:px-9">
        {/* Monogram */}
        <Link
          href="/"
          aria-label={`${PROFILE.name} — Home`}
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface)] font-serif text-lg leading-none text-[var(--text)] transition-colors group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)]">
            {PROFILE.monogram}
          </span>
          <span className="hidden font-mono text-xs tracking-tight text-[var(--text-muted)] transition-colors group-hover:text-[var(--text)] sm:inline">
            {PROFILE.name.split(" ")[0].toLowerCase()}.studio
          </span>
        </Link>

        {/* Right Nav + Utilities */}
        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Primary" className="mr-1 flex items-center gap-1 sm:mr-2 sm:gap-2">
            {NAV_LINKS.map((link) => {
              const isWriting =
                link.href === "/writing" && pathname.startsWith("/writing");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors ${
                    isWriting
                      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <span
            aria-hidden="true"
            className="h-4 w-[1px] bg-[var(--border)]"
          />

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="ml-1 flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1 py-0.5 font-mono text-[10px] leading-none text-[var(--text-muted)]">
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
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )
            ) : (
              <span className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
