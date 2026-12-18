import Image from "next/image";
import type { Screenshot } from "@/lib/content";
import styles from "./shots.module.css";

/** Capa do cartão na home: a primeira captura de tela do projeto, cortada pelo topo. */
export function ProjectCover({ shot }: { shot: Screenshot }) {
  return (
    <div className={styles.box}>
      <Image
        className={styles.cover}
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 25vw"
        loading="lazy"
      />
    </div>
  );
}

const MIN_RATIO = 0.6;

/** Faixa de capturas na página do projeto. */
export function ShotGallery({
  shots,
  name,
}: {
  shots: Screenshot[];
  name: string;
}) {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="telas-h">
      <div className="wrap">
        <h2 id="telas-h">Telas do {name}</h2>
        <ul className={styles.strip}>
          {shots.map((s, i) => {
            const ratio = Math.max(s.width / s.height, MIN_RATIO);
            return (
              <li
                key={s.src}
                className={styles.item}
                style={{ aspectRatio: String(ratio) }}
              >
                <a
                  className={styles.link}
                  href={s.src}
                  target="_blank"
                  rel="noopener"
                >
                  <Image
                    className={styles.img}
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes={`${Math.round(440 * ratio)}px`}
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
