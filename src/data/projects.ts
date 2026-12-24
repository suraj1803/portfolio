export type ProjectCategory = "All" | "Systems" | "Full-Stack";

export interface ProjectLink {
  label: string;
  href: string;
  type: "github" | "live" | "demo";
}

export interface Project {
  id: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  /** Visual motif for featured spotlight preview card */
  motif?: "waveform" | "grid";
  metric?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Systems",
  "Full-Stack",
];

export const PROJECTS: Project[] = [
  {
    id: "hyperdm",
    title: "HyperDM",
    year: "2026",
    category: "Systems",
    featured: true,
    summary:
      "High-speed cross-platform desktop download manager inspired by IDM, featuring a Rust work-stealing segmentation engine, Tauri v2 UI, and Manifest V3 browser extension.",
    highlights: [
      "IDM-style dynamic file segmentation with up to 16 HTTP/1.1 connections and on-the-fly work-stealing to eliminate slow-tail stalls.",
      "Zero-copy positioned disk I/O (write_all_at / seek_write) writing directly to exact byte offsets without post-download concatenation.",
      "Loopback HTTP bridge (127.0.0.1) for Chrome/Firefox download interception, system tray controls, and built-in yt-dlp + ffmpeg remuxing.",
    ],
    stack: ["Rust", "Tauri v2", "TypeScript", "React", "Manifest V3"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/suraj1803/HyperDm",
        type: "github",
      },
      {
        label: "Releases",
        href: "https://github.com/suraj1803/HyperDm/releases",
        type: "live",
      },
    ],
    motif: "waveform",
    metric: "16x TCP · Rust",
  },
  {
    id: "mdapp",
    title: "mdapp",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    summary:
      "Inkdrop-inspired local-first Markdown note-taking desktop application built with Electron, React 19, CodeMirror 6, and an embedded SQLite database.",
    highlights: [
      "Local-first persistence backed by SQLite in the Electron main process with automated database unit tests.",
      "CodeMirror 6 Markdown editor paired with live GitHub-Flavored Markdown preview and syntax highlighting.",
      "Built with Electron-Vite, TypeScript, React 19, and Tailwind CSS v4 for fast, distraction-free writing.",
    ],
    stack: [
      "TypeScript",
      "Electron",
      "React 19",
      "SQLite",
      "CodeMirror 6",
      "Tailwind CSS",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/suraj1803/mdapp",
        type: "github",
      },
    ],
    motif: "grid",
    metric: "Electron · SQLite",
  },
];
