import type { Project } from "@/lib/content";

/** Janela de terminal desenhada (estática). compact: o comando e linhas curtas, para caber num cartão. */
export function Term({ project, compact = false }: { project: Project; compact?: boolean }) {
  const cmd = project.command || `git clone ricardomendes95/${project.repo ?? project.slug}`;
  const lines = compact ? [project.stack.slice(0, 3).join(" · "), "pronto"] : project.highlights_pt;
  return (
    <div className="mt ui ui-term" aria-hidden="true">
      <div className="mt__bar">
        <span className="d-win__dots">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span className="mt__title">~/{project.slug}</span>
      </div>
      <div className="mt__body">
        <p className="mt__cmd">
          <span className="mt__cwd">$</span> {cmd}
        </p>
        {lines.map((h) => (
          <p className="mt__ok" key={h}>
            <span className="mt__tick">✓</span>
            <span>{h}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
