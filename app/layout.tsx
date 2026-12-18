import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { Host_Grotesk, JetBrains_Mono } from "next/font/google";
import { SITE_URL, profile } from "@/lib/content";
import "./globals.css";
// Sistema de design (design-taste-frontend), copiado sem edição para public/assets, na ordem do kit; o CSS da página
// vem por último. Importados aqui (e não por <link>), o Next junta tudo num só arquivo com hash e cache imutável:
// uma requisição bloqueante no lugar de nove, o que tira centenas de ms do FCP e do LCP no 4G lento.
import "../public/assets/system.css";
import "../public/assets/ui/cards.css";
import "../public/assets/motion/motion.css";
import "../public/assets/backgrounds/backgrounds.css";
import "../public/assets/layout/layout.css";
import "../public/assets/icons/icon.css";
import "../public/assets/ui/base.css";
import "../public/assets/diagrams/diagram.css";
import "../public/site.css";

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


// Paleta green-black-bone e par Host Grotesk + JetBrains Mono, como start.mjs imprimiu; as fontes vêm do next/font.
const ROOT_TOKENS = `:root{--p-bg:#161c1a;--p-surface:#1f2725;--p-ink:#e3e2da;--p-muted:#8e948d;--p-accent:#9fc7b8;--p-accent-ink:#161c1a;--p-action:#9fc7b8;--p-action-ink:#161c1a;--p-inv-bg:#e3e2da;--p-inv-surface:#d3d2cb;--p-inv-ink:#161c1a;--p-inv-muted:#555a55;--p-inv-accent:#161c1a;--p-inv-accent-ink:#e3e2da;--p-inv-action:#161c1a;--p-inv-action-ink:#e3e2da;--font-display:var(--nf-host),"Host Grotesk",system-ui,sans-serif;--font-text:var(--nf-host),"Host Grotesk",system-ui,sans-serif;--font-mono:var(--nf-mono),"JetBrains Mono",ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;--display-weight:500;--display-tracking:-0.035em;--display-tracking-xl:-0.04em}`;

// A entrada do herói é CSS puro (site.css, "Entrada do herói"): o texto sai pintado no HTML do servidor e só sobe,
// sem esperar JS nem a hidratação. Por isso m-enter-done vem junto com m-enter: o motion.js do kit vê a marca
// passada, não esconde nem mascara o h1 e só marca o herói como entrado.
const ENTER = `document.documentElement.classList.add('m-enter','m-enter-done','mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)`;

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
        <style dangerouslySetInnerHTML={{ __html: ROOT_TOKENS }} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
      </head>
      <body suppressHydrationWarning>
        {children}
        {/* o kit mexe no DOM (ícones, diagramas, o momento do #sobre): roda depois da hidratação, no ocioso após o load,
            para não disputar banda com o CSS e o texto do herói (o LCP) */}
        <Script src="/assets/system.js" type="module" strategy="lazyOnload" />
        <Script src="/assets/motion/motion.js" type="module" strategy="lazyOnload" />
        <Script src="/assets/layout/layout.js" type="module" strategy="lazyOnload" />
        <Script src="/assets/diagrams/mount.js" type="module" strategy="lazyOnload" />
      </body>
    </html>
  );
}
