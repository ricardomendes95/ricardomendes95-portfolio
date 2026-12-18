import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "Ricardo Mendes (ricardomendes95), engenheiro de software full stack";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: "ricardomendes95",
    title: "Ricardo Mendes",
    line: "Engenheiro de software full stack: React, Next.js, Node.js, NestJS e IA aplicada. Projetos e downloads dos apps.",
  });
}
