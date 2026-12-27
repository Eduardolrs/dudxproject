/* eslint-disable @next/next/no-img-element */
import "@fontsource/dm-mono/latin-500.css";
import "@fontsource/montserrat/latin-700.css";
import "@fontsource/mohave/latin-500.css";
import "@fontsource/mohave/latin-700.css";
import "@fontsource/open-sans/latin-400.css";
import "@fontsource/open-sans/latin-500.css";
import "@fontsource/open-sans/latin-700.css";
import "inter-ui/inter-variable-latin.css";
import Link from "next/link";
import { profileLinks, projects } from "@/data/portfolio";
import styles from "./home.module.css";

function ExternalLink({
  className,
  href,
  children,
}: {
  className?: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a className={className} href={href} rel="noreferrer" target="_blank">
      {children}
    </a>
  );
}

export function HomePage() {
  return (
    <div className={styles.page}>
      <nav className={styles.nav} aria-label="Navegação principal">
        <Link className={styles.navBrand} href="/">
          EDUARDO RAMALHO.
        </Link>
        <div className={styles.navLinks}>
          <ExternalLink href={profileLinks.linkedin}>Linkedin</ExternalLink>
          <ExternalLink href={profileLinks.resume}>Currículo</ExternalLink>
        </div>
      </nav>

      <main>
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
            alt="Retrato de Eduardo Ramalho"
            width={407}
            height={362}
          />
        </section>

        <section className={styles.projects} id="projetos">
          <h2>Projetos</h2>
          <div className={styles.grid}>
            {projects.map(({ slug, title, description, thumb }) => (
              <Link className={styles.card} href={`/${slug}`} key={slug}>
                <img
                  src={thumb.src}
                  alt={thumb.alt}
                  width={thumb.width}
                  height={thumb.height}
                  style={{ objectPosition: thumb.position }}
                />
                <div className={styles.cardText}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerIntro}>
            <p>EDUARDO RAMALHO.</p>
            <a href={`mailto:${profileLinks.email}`}>{profileLinks.email}</a>
          </div>
          <div className={styles.footerLinks}>
            <ExternalLink href={profileLinks.linkedin}>Linkedin</ExternalLink>
            <ExternalLink href={profileLinks.resume}>Currículo</ExternalLink>
            <ExternalLink href={profileLinks.behance}>Behance</ExternalLink>
          </div>
        </div>
      </footer>
    </div>
  );
}
