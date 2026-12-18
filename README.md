# ricardomendes95-portfolio

Portfólio e currículo de Ricardo Mendes (GitHub [ricardomendes95](https://github.com/ricardomendes95)): projetos, experiência e downloads dos apps lidos dos releases do GitHub.

## Stack

- Next.js (App Router) + TypeScript, ISR de 1 hora (`revalidate = 3600`) para os releases.
- Kit de design em `public/assets` (arquivos copiados sem edição; não altere) e o CSS da página em `public/site.css`.
- Tailwind v4 com o prefixo `tw:` (para não colidir com as classes do kit).
- Fontes com `next/font` (Host Grotesk e JetBrains Mono).

## Conteúdo

- `content/profile.json`: dados do currículo.
- `content/projects.json`: projetos, ordem, destaque e regras de download (`download_repo`, `asset_include`, `asset_exclude`).
- `lib/releases.ts`: lê `releases/latest` na API do GitHub e agrupa os arquivos por plataforma.

## Variáveis de ambiente

- `GITHUB_TOKEN` (opcional): aumenta o limite da API do GitHub no build e na revalidação.
- `GOOGLE_SITE_VERIFICATION`: código do Google Search Console (vira a meta `google-site-verification`).

## Comandos

```bash
npm run dev        # desenvolvimento
npm run build      # build de produção
npm run start      # servidor de produção
npm run indexnow   # depois do deploy: envia as URLs do sitemap ao IndexNow
```

## SEO

Metadados por página, Open Graph gerado, JSON-LD (Person, WebSite, ProfilePage, SoftwareApplication, BreadcrumbList), `sitemap.xml`, `robots.txt`, manifest e chave do IndexNow em `public/`. Relatórios do Lighthouse em `docs/lighthouse/`.
