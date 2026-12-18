import { OG_SIZE, ogCard } from "@/lib/og";
import { KIND_LABEL, getProject, projects } from "@/lib/content";

export const alt = "Projeto de Ricardo Mendes (ricardomendes95)";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug)!;
  return ogCard({ eyebrow: `${KIND_LABEL[p.kind]} · Ricardo Mendes`, title: p.name, line: p.tagline_pt });
}
