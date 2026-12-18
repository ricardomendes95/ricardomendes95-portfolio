import Link from "next/link";
import { Nav } from "@/components/chrome";

export default function NotFound() {
  return (
    <>
      <Nav base="/" />
      <main id="top">
        <section className="section" aria-labelledby="nf-h">
          <div className="wrap stack-5">
            <h1 id="nf-h">Página não encontrada</h1>
            <p>
              <Link className="link" href="/">
                Voltar para o portfólio
              </Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
