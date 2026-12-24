"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Home,
  Layers,
  Mail,
  Moon,
  Rss,
  Search,
  Sun,
  Terminal,
} from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import type { PostMeta } from "@/lib/posts";

interface PaletteItem {
  id: string;
  group: "Navigate" | "Actions" | "Projects" | "Writing";
  label: string;
  hint?: string;
  keywords: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

export function openCommandPalette() {
  window.dispatchEvent(new CustomEvent("open-command-palette"));
}

export function CommandPalette({ posts }: { posts: PostMeta[] }) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [copied, setCopied] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  React.useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const copyEmail = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success(`Copied ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Could not copy email");
    }
    setOpen(false);
  }, []);

  const allItems = React.useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = [
      {
        id: "nav-home",
        group: "Navigate",
        label: "Home",
        hint: "/",
        keywords: "home top intro hero",
        icon: <Home className="h-3.5 w-3.5" />,
        onSelect: () => {
          router.push("/");
          setOpen(false);
        },
      },
      {
        id: "nav-work",
        group: "Navigate",
        label: "Selected Work",
        hint: "#work",
        keywords: "projects work portfolio builds",
        icon: <Terminal className="h-3.5 w-3.5" />,
        onSelect: () => {
          router.push("/#work");
          setOpen(false);
        },
      },
      {
        id: "nav-stack",
        group: "Navigate",
        label: "Stack & Craft",
        hint: "#stack",
        keywords: "tech stack tools skills languages frameworks",
        icon: <Layers className="h-3.5 w-3.5" />,
        onSelect: () => {
          router.push("/#stack");
          setOpen(false);
        },
      },
      {
        id: "nav-writing",
        group: "Navigate",
        label: "Writing",
        hint: "/writing",
        keywords: "blog essays articles notes writing",
        icon: <FileText className="h-3.5 w-3.5" />,
        onSelect: () => {
          router.push("/writing");
          setOpen(false);
        },
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Get in Touch",
        hint: "#contact",
        keywords: "contact email reach out hire",
        icon: <Mail className="h-3.5 w-3.5" />,
        onSelect: () => {
          router.push("/#contact");
          setOpen(false);
        },
      },
    ];

    const actionItems: PaletteItem[] = [
      {
        id: "action-theme",
        group: "Actions",
        label:
          resolvedTheme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode",
        hint: "Theme",
        keywords: "theme dark light mode appearance color",
        icon:
          resolvedTheme === "dark" ? (
            <Sun className="h-3.5 w-3.5" />
          ) : (
            <Moon className="h-3.5 w-3.5" />
          ),
        onSelect: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          setOpen(false);
        },
      },
      {
        id: "action-email",
        group: "Actions",
        label: `Copy email (${PROFILE.email})`,
        hint: "Clipboard",
        keywords: "copy email contact reach out",
        icon: copied ? (
          <Check className="h-3.5 w-3.5 text-[var(--status-green)]" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        ),
        onSelect: copyEmail,
      },
      {
        id: "action-resume",
        group: "Actions",
        label: "Open Resume",
        hint: "Google Drive",
        keywords: "resume cv pdf experience hire",
        icon: <FileText className="h-3.5 w-3.5" />,
        onSelect: () => {
          window.open(PROFILE.resumeUrl, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "action-rss",
        group: "Actions",
        label: "Open RSS Feed",
        hint: "/rss.xml",
        keywords: "rss xml feed subscribe",
        icon: <Rss className="h-3.5 w-3.5" />,
        onSelect: () => {
          window.open("/rss.xml", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      ...PROFILE.socials.map((s) => ({
        id: `social-${s.key}`,
        group: "Actions" as const,
        label: `Open ${s.label}`,
        hint: s.handle,
        keywords: `${s.label} ${s.handle} social link`,
        icon: <ArrowUpRight className="h-3.5 w-3.5" />,
        onSelect: () => {
          window.open(s.href, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      })),
    ];

    const projectItems: PaletteItem[] = PROJECTS.map((p) => ({
      id: `project-${p.id}`,
      group: "Projects",
      label: p.title,
      hint: `${p.category} · ${p.year}`,
      keywords: `${p.title} ${p.summary} ${p.category} ${p.stack.join(" ")}`,
      icon: <Code2 className="h-3.5 w-3.5" />,
      onSelect: () => {
        router.push(`/#work`);
        setOpen(false);
      },
    }));

    const writingItems: PaletteItem[] = posts.map((post) => ({
      id: `post-${post.slug}`,
      group: "Writing",
      label: post.title,
      hint: post.readingTime,
      keywords: `${post.title} ${post.summary} ${post.tags.join(" ")}`,
      icon: <FileText className="h-3.5 w-3.5" />,
      onSelect: () => {
        router.push(`/writing/${post.slug}`);
        setOpen(false);
      },
    }));

    return [...navItems, ...actionItems, ...projectItems, ...writingItems];
  }, [copied, copyEmail, posts, resolvedTheme, router, setTheme]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (prev) =>
          (prev - 1 + Math.max(filtered.length, 1)) %
          Math.max(filtered.length, 1)
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect();
    }
  };

  if (!open) return null;

  const groups: Array<PaletteItem["group"]> = [
    "Navigate",
    "Actions",
    "Projects",
    "Writing",
  ];

  let runningIndex = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-xs"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Jump to a section, project, article, or action..."
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[360px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center font-mono text-xs text-[var(--text-muted)]">
              No matches for &ldquo;{query}&rdquo;
            </div>
          ) : (
            groups.map((group) => {
              const items = filtered.filter((item) => item.group === group);
              if (items.length === 0) return null;

              return (
                <div key={group} className="mb-2 last:mb-0">
                  <div className="px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    {group}
                  </div>
                  <div className="space-y-0.5">
                    {items.map((item) => {
                      runningIndex += 1;
                      const currentIndex = runningIndex;
                      const isActive = currentIndex === activeIndex;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(currentIndex)}
                          onClick={item.onSelect}
                          className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                            isActive
                              ? "bg-[var(--accent-soft)] text-[var(--text)]"
                              : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={
                                isActive
                                  ? "text-[var(--accent)]"
                                  : "text-[var(--text-muted)]"
                              }
                            >
                              {item.icon}
                            </span>
                            <span className="truncate">{item.label}</span>
                          </span>
                          {item.hint && (
                            <span className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                              {item.hint}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer hints */}
        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 font-mono text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-3">
            <span>↑↓ navigate</span>
            <span>↵ select</span>
          </div>
          <span>{filtered.length} results</span>
        </div>
      </div>
    </div>
  );
}
