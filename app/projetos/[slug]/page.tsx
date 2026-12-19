import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KIND_LABEL, SITE_URL, getProject, profile, projects, repoUrl } from "@/lib/content";
import { PLATFORM_LABEL, getLatestRelease } from "@/lib/releases";
import { Arrow, Footer, JsonLd, Nav } from "@/components/chrome";
import { Icon } from "@/components/icon";
import { Logo } from "@/components/logo";
import { Term } from "@/components/term";
import { DownloadRow } from "@/components/downloads";
import { ShotGallery } from "@/components/shots";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.name}: ${p.tagline_pt.replace(/\.$/, "")}`;
  return {
    title,
    description: `${p.description_pt.split(". ")[0]}. Projeto de Ricardo Mendes (ricardomendes95).`,
    alternates: { canonical: `/projetos/${p.slug}` },
    openGraph: { type: "article", url: `/projetos/${p.slug}`, title: `${title} | Ricardo Mendes`, description: p.tagline_pt },
    twitter: { card: "summary_large_image", title: `${p.name} | Ricardo Mendes (ricardomendes95)`, description: p.tagline_pt },
  };
}

const OS: Record<string, string> = {
  desktop: "Windows",
  android: "Android",
  web: "Web",
  local: "Windows, Linux",
  cli: "Linux",
  vscode: "Windows, macOS, Linux (VS Code)",
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const release =
    p.downloads && p.download_repo ? await getLatestRelease(p.download_repo, { include: p.asset_include, exclude: p.asset_exclude }) : null;
  const url = `${SITE_URL}/projetos/${p.slug}`;
  const downloadUrls = release?.groups.flatMap((g) => g.assets.map((a) => a.url)) ?? [];
  const platforms = release?.groups.map((g) => PLATFORM_LABEL[g.platform]).join(", ");

  const app =
    p.kind === "web"
      ? {
          "@type": "WebApplication",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
        }
      : {
          "@type": "SoftwareApplication",
          applicationCategory: p.kind === "vscode" ? "DeveloperApplication" : "UtilitiesApplication",
          operatingSystem: platforms || OS[p.kind],
          ...(downloadUrls.length ? { downloadUrl: downloadUrls, softwareVersion: release!.tag } : {}),
          ...(release ? { releaseNotes: release.pageUrl, datePublished: release.publishedAt } : {}),
          offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
        };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...app,
        "@id": `${url}#app`,
        name: p.name,
        ...(p.logo ? { image: `${SITE_URL}${p.logo.src}` } : {}),
        description: p.description_pt,
        url,
        inLanguage: "pt-BR",
        author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: profile.name, url: SITE_URL, sameAs: [profile.github_url, profile.linkedin_url] },
        keywords: p.stack.join(", "),
      },
      ...(p.repo
        ? [
            {
              "@type": "SoftwareSourceCode",
              "@id": `${url}#code`,
              name: p.name,
              ...(p.logo ? { image: `${SITE_URL}${p.logo.src}` } : {}),
              codeRepository: repoUrl(p.repo),
              programmingLanguage: p.stack,
              author: { "@id": `${SITE_URL}/#person` },
              targetProduct: { "@id": `${url}#app` },
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ricardo Mendes", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Projetos", item: `${SITE_URL}/#projetos` },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Nav base="/" />
      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero-split">
              <div className="hero-copy span-5">
                <nav aria-label="Trilha">
                  <ol className="crumbs">
                    <li>
                      <Link href="/">Início</Link>
                    </li>
                    <li>
                      <Link href="/#projetos">Projetos</Link>
                    </li>
                    <li aria-current="page">{p.name}</li>
                  </ol>
                </nav>
                <h1 id="hero-h" className="proj-h1">
                  <Logo project={p} size={56} priority />
                  {p.name}
                </h1>
                <p className="t-lead">{p.tagline_pt}</p>
                <div className="btn-row">
                  {p.downloads ? (
                    <a className="btn btn--primary" href="#baixar">
                      Baixar o {p.name}
                      <Arrow />
                    </a>
                  ) : null}
                  {p.repo ? (
                    <a className={p.downloads ? "btn btn--secondary" : "btn btn--primary"} href={repoUrl(p.repo)}>
                      Ver o código no GitHub
                    </a>
                  ) : null}
                </div>
              </div>
              <div className="hero-visual proj-hero__art span-6 start-7" role="img" aria-label={`Terminal com o ${p.name} em uso`}>
                <Term project={p} />
              </div>
            </div>
          </div>
        </section>

        {p.screenshots.length ? <ShotGallery shots={p.screenshots} name={p.name} /> : null}

        <section className="section" id="baixar" aria-labelledby="baixar-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-6 stack-5">
                <h2 id="baixar-h">O que o {p.name} faz</h2>
                <p className="proj-desc">{p.description_pt}</p>
                <ul className="proj-facts">
                  {p.highlights_pt.map((h) => (
                    <li key={h}>
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                      </svg>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <p className="t-label">{KIND_LABEL[p.kind]} · {p.stack.join(" · ")}</p>
                <div className="ic-chip-row">
                  {p.icons.map((i) => (
                    <span className="ic-tile ic-tile--48" key={i}>
                      <Icon name={i} size={28} />
                    </span>
                  ))}
                </div>
              </div>
              <div className="span-6 start-7 stack-5">
                <h3 className="t-card">Downloads</h3>
                {p.downloads && p.download_repo ? (
                  <div className="dl-win">
                    <div className="dl-win__bar" aria-hidden="true">
                      <span className="d-win__dots">
                        <i></i>
                        <i></i>
                        <i></i>
                      </span>
                      <span>{p.download_repo} · releases/latest</span>
                    </div>
                    <ul className="dl-list dl-list--single">
                      <DownloadRow project={p} release={release} linkName={false} />
                    </ul>
                  </div>
                ) : (
                  <p>
                    {p.kind === "web"
                      ? `O ${p.name} roda no navegador e não tem instalador.`
                      : p.kind === "local"
                      ? `O ${p.name} roda no próprio PC a partir do código e não tem instalador.`
                      : `O ${p.name} ainda não tem instalador publicado.`}{" "}
                    {p.repo ? (
                      <a className="link" href={repoUrl(p.repo)}>
                        Ver o repositório no GitHub
                      </a>
                    ) : (
                      "O código é privado."
                    )}
                  </p>
                )}
                <p>
                  <Link className="link" href="/#projetos">
                    Ver todos os projetos
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
