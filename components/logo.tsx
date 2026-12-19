import Image from "next/image";
import type { Project } from "@/lib/content";

/** Logo oficial do app. Sem logo cadastrada, não renderiza nada. */
export function Logo({ project, size, priority = false }: { project: Project; size: number; priority?: boolean }) {
  if (!project.logo) return null;
  return (
    <Image
      className="proj-logo"
      src={project.logo.src}
      width={project.logo.width}
      height={project.logo.height}
      alt={`Logo do ${project.name}`}
      style={{ width: size, height: size }}
      loading={priority ? "eager" : "lazy"}
      priority={priority}
    />
  );
}
