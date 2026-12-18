import { ICONS } from "@/lib/content";

/** Logo real de uma ferramenta (SVG local em /assets/icons, obtido com icons.mjs). */
export function Icon({ name, size = 24, label }: { name: string; size?: number; label?: string }) {
  const icon = ICONS[name];
  if (!icon) return null;
  const cls = ["ic", `ic-${size}`, icon.ink ? "ic-ink" : "", icon.wide ? "ic-wide" : ""].filter(Boolean).join(" ");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={cls} src={`/assets/icons/${icon.file}.svg`} alt={label ?? icon.alt} width={size} height={size} loading="lazy" decoding="async" />
  );
}

const STACK_TO_ICON: Record<string, string> = {
  Angular: "angular",
  NestJS: "nestjs",
  Oracle: "oracle",
  "Next.js": "nextjs",
  "Next.js 16": "nextjs",
  React: "react",
  "React 19": "react",
  TypeScript: "typescript",
  "Node.js": "nodejs",
  PostgreSQL: "postgres",
  Docker: "docker",
  Go: "go",
  MongoDB: "mongodb",
  Java: "java",
  "Spring Boot": "java",
  Electron: "electron",
  PHP: "php",
  "Vue.js": "vue",
  "Claude Code": "claude",
  "Anthropic API": "claude",
  Rust: "rust",
  Python: "python",
  Kotlin: "kotlin",
  Prisma: "prisma",
  Supabase: "supabase",
  Firestore: "firebase",
  SQLite: "sqlite",
  "React Native": "react",
  "Expo SDK 54": "expo",
};

export function iconForStack(name: string) {
  return STACK_TO_ICON[name];
}
