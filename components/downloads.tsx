import Link from "next/link";
import { formatDate, type Project } from "@/lib/content";
import { PLATFORM_ICON, formatSize, releasesPage, type Release } from "@/lib/releases";
import { Icon } from "./icon";
import { Logo } from "./logo";

/** Uma linha por app: nome, versão e um botão por instalador, agrupado por plataforma. */
export function DownloadRow({ project, release, linkName = true }: { project: Project; release: Release | null; linkName?: boolean }) {
  const repo = project.download_repo!;
  const hasAssets = !!release && release.groups.length > 0;
  return (
    <li className="dl-row">
      <div className="dl-row__app">
        <span className="dl-row__icons">
          {project.logo ? <Logo project={project} size={32} /> : null}
          {project.logo ? null : project.icons.slice(0, 1).map((i) => (
            <span className="ic-tile ic-tile--32" key={i}>
              <Icon name={i} size={20} label="" />
            </span>
          ))}
        </span>
        <span className="dl-row__name">
          {linkName ? (
            <Link className="dl-row__link" href={`/projetos/${project.slug}`}>
              {project.name}
            </Link>
          ) : (
            <b>{project.name}</b>
          )}
          <small className="dl-row__meta">
            {release ? (
              <>
                {release.tag} · {formatDate(release.publishedAt)}
              </>
            ) : (
              "Primeiro release em breve"
            )}
          </small>
        </span>
      </div>
      <div className="dl-row__btns">
        {hasAssets ? (
          release!.groups.flatMap((g) =>
            g.assets.map((a) => (
              <a
                key={a.url}
                className="btn btn--secondary dl-btn"
                href={a.url}
                aria-label={`Baixar ${project.name} ${release!.tag} para ${a.label} (${formatSize(a.size)})`}
              >
                <Icon name={PLATFORM_ICON[g.platform]} size={16} label="" />
                {a.label}
                <small className="dl-btn__size">{formatSize(a.size)}</small>
              </a>
            )),
          )
        ) : (
          <a className="btn btn--secondary dl-btn" href={release?.pageUrl ?? releasesPage(repo)}>
            <Icon name="github" size={16} label="" />
            Ver os releases no GitHub
          </a>
        )}
      </div>
    </li>
  );
}
