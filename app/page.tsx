import Link from "next/link";
import { Logo } from "@/components/logo";
import {
  KIND_LABEL,
  SITE_URL,
  downloadProjects,
  featuredProjects,
  formatDate,
  formatMonth,
  otherProjects,
  profile,
  yearsOfExperience,
  type Experience,
  type Project,
} from "@/lib/content";
import { PLATFORM_LABEL, getReleases } from "@/lib/releases";
import { Arrow, Footer, JsonLd, MAIN_ACTION, Nav } from "@/components/chrome";
import { Icon, iconForStack } from "@/components/icon";
import { ProjectMock } from "@/components/mocks";
import { ProjectCover } from "@/components/shots";
import { DownloadRow } from "@/components/downloads";

export const revalidate = 3600;

const SKILL_GROUPS: { keys: string[]; title: string }[] = [
  { keys: ["frontend"], title: "Front-end" },
  { keys: ["backend"], title: "Back-end e dados" },
  { keys: ["desktop", "mobile"], title: "Desktop e mobile" },
  { keys: ["infra"], title: "Infra e testes" },
  { keys: ["ia"], title: "IA aplicada" },
];

/** Diagrama da stack: o centro e as ferramentas que uso em produção (diagrams/diagram.js, logos reais). */
const STACK_DIAGRAM = {
  layout: "hub",
  alt: "Ricardo Mendes trabalha com React, Next.js, Angular, Node.js, NestJS, Go, PostgreSQL e Claude Code.",
  center: { label: "Ricardo Mendes", icon: "ui:code-xml" },
  spokes: [
    { label: "React", icon: "react" },
    { label: "Next.js", icon: "nextjs" },
    { label: "Angular", icon: "angular" },
    { label: "Node.js", icon: "nodejs" },
    { label: "NestJS", icon: "nestjs" },
    { label: "Go", icon: "go" },
    { label: "PostgreSQL", icon: "postgres" },
    { label: "Claude Code", icon: "claude" },
  ],
};

export default async function Home() {
  const releases = await getReleases(downloadProjects);
  const years = yearsOfExperience();
  const windowRows = downloadProjects.slice(0, 6);
  const newest = downloadProjects
    .map((p) => ({ p, r: releases[p.slug] }))
    .filter((x) => x.r)
    .sort((a, b) => +new Date(b.r!.publishedAt) - +new Date(a.r!.publishedAt))[0];

  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: profile.name,
    alternateName: "ricardomendes95",
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    jobTitle: "Engenheiro de Software Sênior, Full Stack",
    description: profile.summary_pt,
    address: { "@type": "PostalAddress", addressLocality: "Caruaru", addressRegion: "PE", addressCountry: "BR" },
    sameAs: [profile.github_url, profile.linkedin_url],
    knowsAbout: Object.values(profile.skills_grouped).flat(),
    knowsLanguage: ["pt-BR", "en"],
    alumniOf: profile.education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
    worksFor: { "@type": "Organization", name: profile.experience[0].company },
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Ricardo Mendes · ricardomendes95",
        alternateName: ["ricardomendes95", "ricardomendes95-portfolio", "Ricardo Mendes portfólio"],
        inLanguage: "pt-BR",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: "Ricardo Mendes (ricardomendes95): engenheiro de software full stack",
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        dateModified: new Date().toISOString(),
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#lista-projetos`,
        name: "Projetos de Ricardo Mendes",
        itemListElement: [...featuredProjects, ...otherProjects].map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/projetos/${p.slug}`,
          name: p.name,
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      {/* type: software · deal: hero collage, nav-centre (nav-cards dealt; no photographs), close close-type,
          footer footer-statement, rhythm space, buttons tonal, mark dots, ground sky · palette green-black-bone ·
          type host · moment word-highlight (#sobre) */}
      <Nav />
      <main id="top">
        <section className="hero hero--collage" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">Ricardo Mendes, engenheiro full stack</h1>
                <p className="hero__lead">
                  {years} anos fazendo produto do requisito ao deploy com React, Next.js, Node.js e NestJS, em Caruaru, PE. Aqui estão
                  meus apps, com código e instaladores.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#downloads">
                    {MAIN_ACTION}
                    <Arrow />
                  </a>
                  <a className="btn btn--secondary" href="#projetos">
                    Ver os projetos
                  </a>
                </div>
                <p className="hero__proof">
                  Código no GitHub como{" "}
                  <a className="link" href={profile.github_url} rel="me">
                    ricardomendes95
                  </a>
                  .
                </p>
              </div>
              <div
                className="hero__art span-6 start-7"
                role="img"
                aria-label="Janela com a lista de releases dos apps de Ricardo Mendes, com a versão e a plataforma de cada um"
              >
                <div className="ly-piece ly-piece--main d-win" aria-hidden="true">
                  <div className="d-win__bar">
                    <span className="d-win__dots">
                      <i></i>
                      <i></i>
                      <i></i>
                    </span>
                    <span>github.com/ricardomendes95 · releases</span>
                  </div>
                  <div className="d-win__body">
                    <div className="d-side">
                      <span className="is-on">
                        <i></i>Releases
                      </span>
                      <span>
                        <i></i>Repositórios
                      </span>
                      <span>
                        <i></i>Projetos
                      </span>
                      <span className="d-side__label">Plataformas</span>
                      <span>
                        <i></i>Windows
                      </span>
                      <span>
                        <i></i>Android
                      </span>
                      <span>
                        <i></i>Linux
                      </span>
                    </div>
                    <div className="d-main">
                      <div className="d-main__head">
                        <h4>Últimas versões</h4>
                        <span className="d-btn">{downloadProjects.length} apps</span>
                      </div>
                      <div className="d-rows">
                        {windowRows.map((p) => {
                          const r = releases[p.slug];
                          const platform = r?.groups[0]?.platform;
                          return (
                            <div className="d-row" key={p.slug}>
                              <span className="d-thumb">
                                <Icon name={p.icons[0]} size={20} label="" />
                              </span>
                              <div>
                                <b>{p.name}</b>
                                <small>{KIND_LABEL[p.kind]}</small>
                              </div>
                              <span className="num">{r?.tag ?? "—"}</span>
                              <span className={r ? "d-chip" : "d-chip d-chip--low"}>{platform ? PLATFORM_LABEL[platform] : "Em breve"}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                {newest && (
                  <div className="ly-piece ly-piece--note d-card" aria-hidden="true" data-ly-steps="700">
                    <div className="d-card__row">
                      <h5>
                        {newest.p.name} {newest.r!.tag}
                      </h5>
                      <span className="d-chip" data-step data-step-at="3">
                        Publicado
                      </span>
                    </div>
                    <div className="d-note__line" data-step>
                      <i>✓</i>
                      <span>
                        Build para <b>{newest.r!.groups.map((g) => PLATFORM_LABEL[g.platform]).join(", ") || "release"}</b>
                      </span>
                    </div>
                    <div className="d-note__line" data-step>
                      <i>✓</i>
                      <span>
                        <b>{newest.r!.groups.reduce((n, g) => n + g.assets.length, 0)} arquivos</b> anexados ao release
                      </span>
                    </div>
                    <div className="d-note__line" data-step>
                      <i>✓</i>
                      <span>
                        Publicado em <b>{formatDate(newest.r!.publishedAt)}</b>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="projetos" aria-labelledby="projetos-h" style={{ ["--hm" as string]: 2 }}>
          <div className="wrap">
            <div className="section-head proj-head">
              <h2 id="projetos-h">
                Projetos próprios. <span className="muted">Apps que uso e mantenho.</span>
              </h2>
            </div>
            <div className="grid proj-grid">
              {featuredProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="downloads" aria-labelledby="downloads-h" style={{ ["--hm" as string]: 2 }}>
          <div className="wrap">
            <div className="grid dl-head">
              <h2 id="downloads-h" className="span-5">
                Downloads dos apps
              </h2>
              <p className="span-6 start-7">
                A última versão de cada app, lida dos releases do GitHub a cada hora. Escolha a plataforma e o arquivo baixa direto.
              </p>
            </div>
            <ul className="dl-list dl-grid">
              {downloadProjects.map((p) => (
                <DownloadRow key={p.slug} project={p} release={releases[p.slug]} />
              ))}
            </ul>
          </div>
        </section>

        <section className="section statement" id="sobre" data-moment="word-highlight" aria-label="Sobre">
          <div className="wrap">
            <p className="t-label">Sobre</p>
            <p className="mo-wh__text" role="group">
              Trabalho em sistemas de escala real, como uma rede com mais de 530 clínicas e uma plataforma com cerca de 30 mil cadastros
              por mês, e uso <strong>agentes de IA</strong> no dia a dia para testar, gravar evidências e revisar código.
            </p>
          </div>
        </section>

        <section className="section g2" id="experiencia" aria-labelledby="experiencia-h">
          <div className="wrap">
            <div className="group">
              <div className="section-head">
                <h2 id="experiencia-h">
                  Experiência. <span className="muted">De 2017 até hoje, sempre no time de produto.</span>
                </h2>
              </div>
              <div className="panel xp-panel">
                <div className="stage">
                  <div className="at-center xp-track-wrap">
                    <CareerTrack items={profile.experience} />
                  </div>
                </div>
              </div>
              <ol className="grid xp">
                {profile.experience.slice(0, 2).map((e) => (
                  <ExperienceItem key={e.company + e.start} e={e} />
                ))}
              </ol>
            </div>
            <ol className="grid xp" start={3}>
              {profile.experience.slice(2).map((e) => (
                <ExperienceItem key={e.company + e.start} e={e} />
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="outros" aria-labelledby="outros-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="outros-h">
                Outros projetos. <span className="muted">Clientes, igreja e o meu fluxo de trabalho.</span>
              </h2>
            </div>
            <div className="grid others-split">
              <ul className="span-5 others">
                {otherProjects.map((p) => (
                  <li key={p.slug}>
                    <Link className="others__row" href={`/projetos/${p.slug}`}>
                      {p.logo ? (
                        <Logo project={p} size={40} />
                      ) : (
                        <span className="ic-tile ic-tile--40">
                          <Icon name={p.icons[0]} size={24} label="" />
                        </span>
                      )}
                      <span className="others__text">
                        <b>{p.name}</b>
                        <span>{p.tagline_pt}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="panel others-panel span-6 start-7">
                <div className="stage">
                  <div className="at-rise others-term">
                    <RepoList items={otherProjects} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="stack" aria-labelledby="stack-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="stack-h">
                Stack de trabalho. <span className="muted">O que uso em produção hoje.</span>
              </h2>
            </div>
            <div className="grid stack-split">
              <dl className="span-5 stack-list">
                {SKILL_GROUPS.map((g) => {
                  const all = g.keys.flatMap((k) => profile.skills_grouped[k] ?? []);
                  return (
                    <div key={g.title}>
                      <dt>{g.title}</dt>
                      <dd>
                        {all.slice(0, 3).join(", ")}
                        {all.length > 3 && <span className="more">, {all.slice(3, 6).join(", ")}</span>}
                      </dd>
                    </div>
                  );
                })}
              </dl>
              <div className="panel stack-panel span-6 start-7">
                <div className="dg" data-diagram>
                  <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STACK_DIAGRAM) }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function ExperienceItem({ e }: { e: Experience }) {
  return (
    <li className="xp__item span-6">
      <small className="xp__when">
        {formatMonth(e.start)} a {formatMonth(e.end)}
        {e.type === "contrato" ? " · contrato" : ""}
      </small>
      <h3 className="t-card xp__company">{e.company}</h3>
      <p className="xp__role">{e.role}</p>
      <p className="xp__hi">{e.highlights_pt[0]}</p>
    </li>
  );
}

const PLACE: Record<string, string> = {
  elo: "at-corner",
  fornogest: "at-rise to-edge",
  "mesa-de-audio-virtual": "at-center",
  transcritor: "at-right",
  "caiu-ai": "at-rise",
  "financas-por-voz": "at-center",
  rotalog: "at-right",
  ccremote: "at-corner",
};

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Link className="card card--open proj-card span-3" href={`/projetos/${p.slug}`}>
      <span className="proj-card__thumb ic-tile ic-tile--56" aria-hidden="true">
        <Icon name={p.icons[0]} size={32} label="" />
      </span>
      <div className="panel">
        {p.screenshots[0] ? (
          <ProjectCover shot={p.screenshots[0]} />
        ) : (
          <div className="stage">
            <div className={`proj-place ${PLACE[p.slug] ?? "at-corner"}`}>
              <ProjectMock project={p} />
            </div>
          </div>
        )}
      </div>
      <h3 className="t-card proj-card__title">
        <span className="proj-card__name">
          <Logo project={p} size={40} />
          {p.name}
        </span>
        <span className="proj-card__icons">
          {p.icons.slice(0, 2).map((i) => (
            <Icon key={i} name={i} size={20} />
          ))}
        </span>
      </h3>
      <p>{p.tagline_pt}</p>
    </Link>
  );
}

/** A carreira em ordem, com a ferramenta principal de cada empresa (logos reais). */
function CareerTrack({ items }: { items: Experience[] }) {
  const icon: Record<string, string> = {
    "TV Asa Branca (afiliada Rede Globo)": "java",
    "JJE Soluções Tecnológicas": "vue",
    "Ti Cont.": "electron",
    COMEIA: "php",
    Sambatech: "nextjs",
    "TODOS Empreendimentos (grupo Cartão de TODOS)": "angular",
    "Ego Eimi LLC": "mongodb",
  };
  const short = (c: string) => c.replace(/ \(.*\)$/, "").replace(" Soluções Tecnológicas", "").replace(" Empreendimentos", "");
  const steps = items.slice().sort((a, b) => a.start.localeCompare(b.start));
  return (
    <div className="mw ui ui-timeline xp-track" aria-hidden="true">
      <div className="mw__bar">
        <span className="d-win__dots">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span className="mw__title">carreira · 2017 a hoje</span>
      </div>
      <ol className="xp-track__list">
        {steps.map((e) => (
          <li key={e.company + e.start} className={e.end ? "" : "is-now"}>
            <span className="xp-track__ic">
              <Icon name={icon[e.company] ?? iconForStack(e.stack[0]) ?? "github"} size={24} label="" />
            </span>
            <b>{short(e.company)}</b>
            <small>{e.start.slice(0, 4)}</small>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Terminal com a lista dos repositórios destes projetos (os nomes reais no GitHub). */
function RepoList({ items }: { items: Project[] }) {
  const repos = items.filter((p) => p.repo);
  return (
    <div className="mt ui ui-repos" aria-hidden="true">
      <div className="mt__bar">
        <span className="d-win__dots">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span className="mt__title">~/dev</span>
      </div>
      <div className="mt__body">
        <p className="mt__cmd">
          <span className="mt__cwd">$</span> gh repo list ricardomendes95
        </p>
        {repos.map((p) => (
          <p className="mt__repo" key={p.slug}>
            <span>ricardomendes95/{p.repo}</span>
            <span>{p.stack[0]}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
