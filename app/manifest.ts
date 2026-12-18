import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ricardo Mendes (ricardomendes95)",
    short_name: "ricardomendes95",
    description: "Portfólio e currículo de Ricardo Mendes, engenheiro de software full stack, com os downloads dos apps.",
    start_url: "/",
    display: "standalone",
    lang: "pt-BR",
    background_color: "#161c1a",
    theme_color: "#161c1a",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
