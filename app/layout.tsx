import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { Host_Grotesk, JetBrains_Mono } from "next/font/google";
import { SITE_URL, profile } from "@/lib/content";
import "./globals.css";

const host = Host_Grotesk({ subsets: ["latin"], weight: "variable", variable: "--nf-host", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--nf-mono", display: "swap", preload: false });

const description =
  "Ricardo Mendes (ricardomendes95), engenheiro de software full stack em Caruaru, PE: React, Next.js, Node.js, NestJS e IA aplicada. Projetos, experiência e downloads dos apps.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ricardo Mendes (ricardomendes95): engenheiro de software full stack",
    template: "%s | Ricardo Mendes (ricardomendes95)",
  },
  description,
  applicationName: "Ricardo Mendes · Portfólio",
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  keywords: [
    "ricardomendes95",
    "Ricardo Mendes",
    "Ricardo Mendes desenvolvedor",
    "engenheiro de software",
    "desenvolvedor full stack",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "TypeScript",
    "Caruaru",
  ],
  alternates: { canonical: "/", languages: { "pt-BR": "/" } },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: "/",
    siteName: "Ricardo Mendes · ricardomendes95",
    title: "Ricardo Mendes (ricardomendes95): engenheiro de software full stack",
    description,
    firstName: "Ricardo",
    lastName: "Mendes",
    username: "ricardomendes95",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ricardo Mendes (ricardomendes95)",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  other: { "site-kind": "software", "page-type": "software" },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#161c1a",
  colorScheme: "dark",
};

// Sistema de design (design-taste-frontend), copiado sem edição para public/assets; o CSS da página vem por último.
const KIT_CSS = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/assets/ui/base.css",
  "/assets/diagrams/diagram.css",
  "/site.css",
];

// Paleta green-black-bone e par Host Grotesk + JetBrains Mono, como start.mjs imprimiu; as fontes vêm do next/font.
const ROOT_TOKENS = `:root{--p-bg:#161c1a;--p-surface:#1f2725;--p-ink:#e3e2da;--p-muted:#8e948d;--p-accent:#9fc7b8;--p-accent-ink:#161c1a;--p-action:#9fc7b8;--p-action-ink:#161c1a;--p-inv-bg:#e3e2da;--p-inv-surface:#d3d2cb;--p-inv-ink:#161c1a;--p-inv-muted:#555a55;--p-inv-accent:#161c1a;--p-inv-accent-ink:#e3e2da;--p-inv-action:#161c1a;--p-inv-action-ink:#e3e2da;--font-display:var(--nf-host),"Host Grotesk",system-ui,sans-serif;--font-text:var(--nf-host),"Host Grotesk",system-ui,sans-serif;--font-mono:var(--nf-mono),"JetBrains Mono",ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;--display-weight:500;--display-tracking:-0.035em;--display-tracking-xl:-0.04em}`;

const ENTER = `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      data-type="software"
      data-radius="sharp"
      data-ground="sky"
      data-buttons="tonal"
      data-motion=""
      className={`${host.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {KIT_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: ROOT_TOKENS }} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      </head>
      <body suppressHydrationWarning>
        {children}
        {/* o kit mexe no DOM (máscaras do h1, ícones, diagramas): roda depois da hidratação do React */}
        <Script src="/assets/system.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/motion/motion.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/layout/layout.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/diagrams/mount.js" type="module" strategy="afterInteractive" />
      </body>
    </html>
  );
}
