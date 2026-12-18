import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#161c1a" }}>
        <div style={{ display: "flex", flexWrap: "wrap", width: 96, gap: 12 }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ width: 42, height: 42, borderRadius: 21, background: i === 3 ? "#e3e2da" : "#9fc7b8" }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
