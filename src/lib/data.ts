export type Locale = "en" | "ru";

export type ProjectMeta = {
  slug: string;
  name: string;
  tags: string[];
  links: { label: string; href: string }[];
};

export const projectMeta: ProjectMeta[] = [
  {
    slug: "vcf-phylo-platform",
    name: "vcf-phylo-platform",
    tags: ["Docker", "Orchestration", "FastAPI", "Python"],
    links: [
      { label: "GitHub", href: "https://github.com/Aldeimeter/vcf-phylo-platform" },
    ],
  },
  {
    slug: "n8n-ollama-wiki-agent",
    name: "n8n-ollama-wiki-agent",
    tags: ["Ansible", "Terraform", "IaC", "Self-hosted"],
    links: [
      { label: "GitHub", href: "https://github.com/Aldeimeter/n8n-ollama-wiki-agent" },
    ],
  },
  {
    slug: "typecrab",
    name: "typecrab",
    tags: ["Rust", "TUI", "Web"],
    links: [
      { label: "GitHub", href: "https://github.com/admtrv/typecrab" },
      { label: "Live demo", href: "https://admtrv.github.io/typecrab/" },
    ],
  },
  {
    slug: "slash",
    name: "slash",
    tags: ["React Native", "Expo", "Bun", "TypeScript"],
    links: [
      { label: "GitHub", href: "https://github.com/justAnArthur/slash" },
      { label: "Backend", href: "https://github.com/justAnArthur/slash-backend" },
      { label: "Mobile", href: "https://github.com/justAnArthur/slash-mobile" },
    ],
  },
];

export const skills = [
  "Docker",
  "Ansible",
  "Linux",
  "n8n",
  "PostgreSQL",
  "Python",
  "TypeScript",
  "Rust",
  "FastAPI",
  "Next.js",
  "React Native",
];

export const socials = {
  github: "https://github.com/Aldeimeter",
  telegram: "https://t.me/aldeimeter",
  email: "aldeimeter666@gmail.com",
};
