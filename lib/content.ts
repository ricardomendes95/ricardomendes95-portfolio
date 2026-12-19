import profileData from "@/content/profile.json";
import projectsData from "@/content/projects.json";

export const SITE_URL = "https://ricardomendes95-portfolio.vercel.app";
export const GITHUB_USER = "ricardomendes95";

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string | null;
  location?: string;
  type?: string;
  highlights_pt: string[];
  stack: string[];
};

export type Profile = {
  name: string;
  headline_pt: string;
  location: string;
  summary_pt: string;
  linkedin_url: string;
  github_url: string;
  experience: Experience[];
  education: { institution: string; course: string; start: string; end: string }[];
  languages: { language: string; level: string }[];
  skills_grouped: Record<string, string[]>;
};

export type ProjectKind = "desktop" | "android" | "web" | "local" | "cli" | "vscode";

export type Screenshot = { src: string; alt: string; width: number; height: number };

export type Logo = { src: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  repo: string | null;
  download_repo: string | null;
  tagline_pt: string;
  description_pt: string;
  highlights_pt: string[];
  stack: string[];
  icons: string[];
  command: string;
  kind: ProjectKind;
  featured: boolean;
  order: number;
  downloads: boolean;
  screenshots: Screenshot[];
  /** Logo oficial do app (null/ausente = o app não tem logo própria). */
  logo?: Logo;
  /** Regex: só os assets que casarem entram (null = todos). */
  asset_include: string | null;
  /** Regex: assets internos que não aparecem (ex.: audio-engine-*.exe). */
  asset_exclude: string | null;
};

export const profile = profileData as Profile;

export const projects = (projectsData.projects as Project[])
  .slice()
  .sort((a, b) => a.order - b.order);

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
export const downloadProjects = projects.filter((p) => p.downloads && p.download_repo);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function repoUrl(repo: string) {
  return `https://github.com/${GITHUB_USER}/${repo}`;
}

export const KIND_LABEL: Record<ProjectKind, string> = {
  desktop: "App desktop",
  android: "App Android",
  web: "Sistema web",
  local: "App web local",
  cli: "Ferramenta de linha de comando",
  vscode: "Extensão do VS Code",
};

/** Nome de exibição -> arquivo em /public/assets/icons (ícones reais, via icons.mjs). */
export const ICONS: Record<string, { file: string; alt: string; ink?: boolean; wide?: boolean }> = {
  react: { file: "react", alt: "React" },
  nextjs: { file: "nextjs", alt: "Next.js", ink: true },
  angular: { file: "angular", alt: "Angular" },
  nestjs: { file: "nestjs", alt: "NestJS" },
  nodejs: { file: "nodejs", alt: "Node.js" },
  typescript: { file: "typescript", alt: "TypeScript" },
  postgres: { file: "postgres", alt: "PostgreSQL" },
  docker: { file: "docker", alt: "Docker" },
  rust: { file: "rust", alt: "Rust", ink: true },
  go: { file: "go", alt: "Go", wide: true },
  electron: { file: "electron", alt: "Electron" },
  kotlin: { file: "kotlin", alt: "Kotlin" },
  python: { file: "python", alt: "Python" },
  android: { file: "android", alt: "Android" },
  prisma: { file: "prisma", alt: "Prisma", ink: true },
  claude: { file: "claude", alt: "Claude" },
  oracle: { file: "oracle", alt: "Oracle", wide: true },
  vue: { file: "vue", alt: "Vue.js" },
  java: { file: "java", alt: "Java" },
  php: { file: "php", alt: "PHP", wide: true },
  expo: { file: "expo", alt: "Expo", ink: true },
  supabase: { file: "supabase", alt: "Supabase" },
  firebase: { file: "firebase", alt: "Firebase" },
  sqlite: { file: "sqlite", alt: "SQLite", wide: true },
  "visual-studio-code": { file: "visual-studio-code", alt: "VS Code" },
  windows: { file: "windows", alt: "Windows" },
  linux: { file: "linux-tux", alt: "Linux" },
  apple: { file: "apple", alt: "macOS", ink: true },
  github: { file: "github", alt: "GitHub", ink: true },
  linkedin: { file: "linkedin", alt: "LinkedIn" },
  mongodb: { file: "mongodb", alt: "MongoDB" },
};

const MONTHS = ["jan.", "fev.", "mar.", "abr.", "maio", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."];

export function formatMonth(ym: string | null) {
  if (!ym) return "hoje";
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function yearsOfExperience() {
  const first = profile.experience[profile.experience.length - 1]?.start ?? "2017-12";
  const [y, m] = first.split("-").map(Number);
  const now = new Date();
  return Math.floor((now.getFullYear() * 12 + now.getMonth() - (y * 12 + m - 1)) / 12);
}
