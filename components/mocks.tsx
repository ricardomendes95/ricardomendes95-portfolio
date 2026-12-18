import type { Project } from "@/lib/content";
import { Term } from "./term";

/* Telas desenhadas de cada app (estáticas, decorativas): o assunto de cada projeto, não um painel genérico.
   Os dados são os do próprio app (comandos, campos e estados que ele mostra). */

function Win({ title, children, kind }: { title: string; children: React.ReactNode; kind: string }) {
  return (
    <div className={`mw ui ui-${kind}`} aria-hidden="true">
      <div className="mw__bar">
        <span className="d-win__dots">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span className="mw__title">{title}</span>
      </div>
      <div className="mw__body">{children}</div>
    </div>
  );
}

function Fornogest() {
  return (
    <Win title="FornoGest · PDV · Caixa 1" kind="pdv">
      <div className="mw-rows">
        <p><span>Pão francês</span><span>0,850 kg</span></p>
        <p><span>Bolo de rolo, fatia</span><span>2 un</span></p>
      </div>
      <p className="mw-foot"><span className="mw-chip">NFC-e autorizada</span></p>
    </Win>
  );
}

function Mesa() {
  const ch = [
    { n: "Mic USB", v: 72 },
    { n: "Headset", v: 54 },
    { n: "Master", v: 66 },
  ];
  return (
    <Win title="Mesa de Áudio Virtual" kind="mixer">
      <div className="mw-mix">
        {ch.map((c) => (
          <div className="mw-ch" key={c.n}>
            <span className="mw-meter">
              <i style={{ height: `${c.v}%` }}></i>
            </span>
            <span className="mw-ch__n">{c.n}</span>
          </div>
        ))}
        <div className="mw-mix__side">
          <span className="mw-chip">Ruído IA</span>
          <span className="mw-chip mw-chip--plain">Mic virtual</span>
        </div>
      </div>
    </Win>
  );
}

function Transcritor() {
  return (
    <Win title="reuniao.mp4 → reuniao.txt" kind="transcript">
      <div className="mw-doc">
        <p><b>00:00:04</b> Bom dia, vamos começar pela pauta de hoje.</p>
        <p><b>00:00:11</b> Primeiro ponto: o prazo da entrega.</p>
      </div>
    </Win>
  );
}

function Caiuai() {
  return (
    <Win title="Caiu aí? · agora" kind="speed">
      <div className="mw-stats">
        <p><small>Download</small><b>312 Mb/s</b></p>
        <p><small>Upload</small><b>98 Mb/s</b></p>
        <p><small>Ping</small><b>12 ms</b></p>
      </div>
      <p className="mw-foot"><span className="mw-chip">Conexão de volta</span></p>
    </Win>
  );
}

function Financas() {
  return (
    <div className="mp ui ui-chat" aria-hidden="true">
      <p className="mp__bubble">“gastei 32 reais no mercado”</p>
      <div className="mp__card">
        <p><span>Mercado</span><b>R$ 32,00</b></p>
        <small>Alimentação · hoje</small>
      </div>
    </div>
  );
}

function Rotalog() {
  return (
    <div className="mp ui ui-route" aria-hidden="true">
      <svg className="mp__route" viewBox="0 0 200 90" aria-hidden="true">
        <path d="M8 76 C 40 70, 46 30, 82 34 S 130 70, 150 46 S 180 14, 194 12" />
      </svg>
      <div className="mp__card">
        <p><span>Trajeto de moto</span><b>12,4 km</b></p>
        <small>Média 38 km/h · 19 min em movimento</small>
      </div>
    </div>
  );
}

export function ProjectMock({ project }: { project: Project }) {
  switch (project.slug) {
    case "fornogest":
      return <Fornogest />;
    case "mesa-de-audio-virtual":
      return <Mesa />;
    case "transcritor":
      return <Transcritor />;
    case "caiu-ai":
      return <Caiuai />;
    case "financas-por-voz":
      return <Financas />;
    case "rotalog":
      return <Rotalog />;
    default:
      return <Term project={project} compact />;
  }
}
