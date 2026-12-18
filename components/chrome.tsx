import Link from "next/link";
import { profile } from "@/lib/content";
import { Icon } from "./icon";

export const MAIN_ACTION = "Baixar os apps";

export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

/** base = "" na home (links #id), "/" nas páginas internas. */
export function Nav({ base = "" }: { base?: string }) {
  const to = (id: string) => `${base}#${id}`;
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Pular para o conteúdo
        </a>
        <Link className="nav__logo" href={base ? "/" : "#top"}>
          <span className="mark" data-mark="dots" aria-hidden="true"></span>Ricardo Mendes
        </Link>
        <nav className="nav__links" aria-label="Principal">
          <div className="nav__item">
            <a className="nav__link" href={to("projetos")}>Projetos</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={to("experiencia")}>Experiência</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={to("stack")}>Stack</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={to("outros")}>Outros projetos</a>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={to("downloads")}>
            {MAIN_ACTION}
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Abrir o menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export function Footer({ base = "" }: { base?: string }) {
  const to = (id: string) => `${base}#${id}`;
  return (
    <footer className="footer closing footer--statement" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Os apps na última versão publicada</h2>
            <p className="t-small muted">Instaladores para Windows, Linux, Android e VS Code, lidos dos releases do GitHub.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href={to("downloads")}>
            {MAIN_ACTION}
            <Arrow />
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <Link className="nav__logo" href={base ? "/" : "#top"}>
                <span className="mark" data-mark="dots" aria-hidden="true"></span>Ricardo Mendes
              </Link>
              <p className="footer__lede">Engenheiro de software full stack em Caruaru, PE.</p>
            </div>
            <div className="span-2 footer__col">
              <h3>Portfólio</h3>
              <ul>
                <li><a href={to("projetos")}>Projetos</a></li>
                <li><a href={to("downloads")}>Downloads</a></li>
                <li><a href={to("outros")}>Outros projetos</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Currículo</h3>
              <ul>
                <li><a href={to("sobre")}>Sobre</a></li>
                <li><a href={to("experiencia")}>Experiência</a></li>
                <li><a href={to("stack")}>Stack</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Perfis</h3>
              <ul>
                <li><a href={profile.github_url} rel="me">GitHub</a></li>
                <li><a href={profile.linkedin_url} rel="me">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Ricardo Mendes</span>
            <div className="socials">
              <a href={profile.github_url} aria-label="GitHub de Ricardo Mendes" rel="me">
                <Icon name="github" size={20} label="" />
              </a>
              <a href={profile.linkedin_url} aria-label="LinkedIn de Ricardo Mendes" rel="me">
                <Icon name="linkedin" size={20} label="" />
              </a>
            </div>
            <span>Nomes e logos de produtos são marcas dos seus donos.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
