export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  key: "github" | "x" | "linkedin" | "resume";
}

export const PROFILE = {
  name: "Suraj Biswas",
  fullName: "Suraj Biswas",
  monogram: "S.",
  role: "Full-Stack & Backend Engineer",
  headlineLead: "Building reliable",
  headlineAccent: "backends & full-stack",
  headlineTail: "software.",
  bio: "Full-stack and backend engineer focused on fast APIs, concurrency & storage systems, and responsive desktop and web applications. I care about clean architecture, predictable performance, and software that feels effortless to use.",
  location: "West Bengal, India",
  timezone: "IST (UTC+5:30)",
  status: "Open to full-stack & backend roles",
  email: "hello@suraj.dev",
  siteUrl: "https://suraj.dev",
  socials: [
    {
      label: "GitHub",
      handle: "github.com/suraj1803",
      href: "https://github.com/suraj1803",
      key: "github",
    },
    {
      label: "X / Twitter",
      handle: "@SurajBiswas1803",
      href: "https://x.com/SurajBiswas1803",
      key: "x",
    },
    {
      label: "LinkedIn",
      handle: "in/suraj1803",
      href: "https://linkedin.com",
      key: "linkedin",
    },
  ] as SocialLink[],
};
