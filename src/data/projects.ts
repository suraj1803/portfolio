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
  /** Visual motif or cover image for project icon */
  motif?: "waveform" | "grid" | "bars";
  image?: string;
  previewImage?: string;
  previewLabel?: string;
  previewHref?: string;
  metric?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Systems",
  "Full-Stack",
];

export const PROJECTS: Project[] = [
  {
    id: "quillmark",
    title: "QuillMark",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    summary:
      "Inkdrop-inspired local-first Markdown note-taking desktop application built with Electron, React 19, CodeMirror 6, and an embedded SQLite database.",
    highlights: [
      "Local-first persistence backed by SQLite in the Electron main process with automated database unit tests.",
      "CodeMirror 6 Markdown editor with Vim mode, smart list continuation, and live GitHub-Flavored Markdown preview.",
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
    image: "/images/projects/mdapp.jpg",
    previewImage: "/images/mdapp-demo.gif",
    previewLabel: "Demo & write-up",
    previewHref: "/writing/how-i-built-quillmark",
    metric: "Electron · SQLite",
  },
  {
    id: "myfitness",
    title: "MyFitness",
    year: "2026",
    category: "Full-Stack",
    featured: true,
    summary:
      "Mobile-first workout and seven-day diet tracker with muscle-by-muscle weekly planning, server-side session & per-exercise rest timers, streak analytics, and a MongoDB RAG nutrition assistant.",
    highlights: [
      "Express + MongoDB backend with httpOnly JWT cookie auth, Zod validation, structured Pino logging, and Vitest + Supertest coverage.",
      "React 18 + Vite + TypeScript frontend powered by TanStack Query, Recharts analytics, and mobile-first 360px layouts.",
      "Built-in retrieval-grounded diet assistant using cosine similarity over MongoDB chunks with daily per-user rate limits.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Express",
      "MongoDB",
      "TanStack Query",
      "Tailwind CSS",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/suraj1803/myfitness",
        type: "github",
      },
      {
        label: "Live App",
        href: "https://myfitness-app-swart.vercel.app/workout",
        type: "live",
      },
    ],
    motif: "bars",
    image: "/images/projects/myfitness.jpg",
    metric: "Express · MongoDB",
  },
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
    image: "/images/projects/hyperdm.jpg",
    metric: "16x TCP · Rust",
  },
];
