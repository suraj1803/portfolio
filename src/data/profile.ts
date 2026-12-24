export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  key: "github" | "x" | "linkedin" | "resume";
}

export const PROFILE = {
  name: "Suraj",
  fullName: "Suraj",
  monogram: "S.",
  role: "Software Engineer & Builder",
  headlineLead: "Building thoughtful",
  headlineAccent: "systems & interfaces",
  headlineTail: "for the web and AI.",
  bio: "I design and engineer fast software — from developer tooling and backend systems to calm, tactile web applications. Currently exploring local-first architectures and practical AI workflows.",
  location: "India",
  timezone: "IST (UTC+5:30)",
  status: "Available for interesting work",
  email: "hello@suraj.dev",
  siteUrl: "https://suraj.dev",
  socials: [
    {
      label: "GitHub",
      handle: "github.com/suraj",
      href: "https://github.com",
      key: "github",
    },
    {
      label: "X / Twitter",
      handle: "@suraj",
      href: "https://x.com",
      key: "x",
    },
    {
      label: "LinkedIn",
      handle: "in/suraj",
      href: "https://linkedin.com",
      key: "linkedin",
    },
  ] as SocialLink[],
};
