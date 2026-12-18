import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Cartão de compartilhamento: nome, linha e o usuário do GitHub, na paleta do site. */
export function ogCard({ eyebrow, title, line }: { eyebrow: string; title: string; line: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#161c1a", color: "#e3e2da", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#9fc7b8" }}>
          <div style={{ display: "flex", flexWrap: "wrap", width: 40, gap: 4 }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} style={{ width: 18, height: 18, borderRadius: 9, background: i === 3 ? "#e3e2da" : "#9fc7b8" }} />
            ))}
          </div>
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2, fontWeight: 600 }}>{title}</div>
          <div style={{ fontSize: 32, lineHeight: 1.35, color: "#b9bdb5", maxWidth: 980 }}>{line}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#8e948d" }}>
          <span>github.com/ricardomendes95</span>
          <span>ricardomendes95-portfolio.vercel.app</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
