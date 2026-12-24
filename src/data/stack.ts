export interface StackGroup {
  code: string;
  label: string;
  note: string;
  items: string[];
}

export const STACK_GROUPS: StackGroup[] = [
  {
    code: "L01",
    label: "Languages",
    note: "Daily drivers for backend, systems, and web apps",
    items: ["TypeScript", "Go", "Rust", "C / C++", "JavaScript", "SQL"],
  },
  {
    code: "B02",
    label: "Backend & Data",
    note: "APIs, persistence, concurrency, and storage engines",
    items: ["Node.js", "PostgreSQL", "SQLite", "Redis", "REST APIs", "Docker"],
  },
  {
    code: "F03",
    label: "Frontend & Desktop",
    note: "Fast web and cross-platform desktop interfaces",
    items: [
      "React",
      "Next.js",
      "Electron",
      "Tauri",
      "Tailwind CSS",
      "HTML / CSS",
    ],
  },
  {
    code: "S04",
    label: "Systems & Tooling",
    note: "Linux workflow, shells, and developer ergonomics",
    items: ["Linux", "Git", "GitHub Actions", "Tmux", "Neovim", "Shell"],
  },
];
