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
    note: "Daily drivers for web, systems, and scripting",
    items: ["TypeScript", "JavaScript", "Python", "Go", "Rust", "SQL"],
  },
  {
    code: "F02",
    label: "Frontend & Craft",
    note: "Accessible, fast, typography-first interfaces",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "HTML / CSS",
      "Framer Motion",
      "Figma",
    ],
  },
  {
    code: "B03",
    label: "Backend & Data",
    note: "APIs, storage engines, and reliable infrastructure",
    items: ["Node.js", "FastAPI", "PostgreSQL", "Redis", "SQLite", "Docker"],
  },
  {
    code: "A04",
    label: "AI & Tooling",
    note: "Retrieval, evaluation, and developer workflows",
    items: [
      "PyTorch",
      "Qdrant",
      "OpenAI / Gemini APIs",
      "Git",
      "Linux",
      "Neovim",
    ],
  },
];
