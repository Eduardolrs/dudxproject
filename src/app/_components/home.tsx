/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { CoverTransition } from "./page-transition";
import { Site } from "./site";
import styles from "./home.module.css";

export function HomePage() {
  return (
    <Site fixedNav>
      <section className={styles.hero} aria-label="Apresentação">
        <div className={styles.heroCopy}>
          <h1>
            <span className={styles.heroLead}>
              Transformando sistemas complexos em
            </span>{" "}
            <span className={styles.heroAccent}>experiências simples</span>
          </h1>
          <p>
            Product Designer com mais de 5 anos de experiência em produtos
            digitais, atuando na construção de fluxos mais intuitivos,
            eficientes e funcionais.
          </p>
        </div>
        <img
          className={styles.portrait}
          src="/images/portfolio/hero-portrait.svg"
          alt="Retrato de Eduardo Ramalho sorrindo, de barba e cabelo curto, em pontilhado azul."
          width={407}
          height={362}
        />
      </section>

      <section className={styles.projects} id="projetos">
        <h2>Projetos</h2>
        <div className={styles.grid}>
          {projects.map(({ slug, title, description, thumb }) => (
            <Link className={styles.card} href={`/${slug}`} key={slug}>
              <CoverTransition slug={slug}>
                <div className={styles.cover}>
                  <Image
                    src={thumb.src}
                    alt={thumb.alt}
                    width={thumb.width}
                    height={thumb.height}
                    quality={85}
                    sizes="(max-width: 699px) 160vw, (max-width: 999px) 80vw, 510px"
                    style={{ objectPosition: thumb.position }}
                  />
                  <span className={styles.cta} aria-hidden="true">
                    Ver projeto →
                  </span>
                </div>
              </CoverTransition>
              <div className={styles.cardText}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Site>
  );
}
