import "@fontsource/dm-mono/latin-500.css";
import "@fontsource/montserrat/latin-700.css";
import "@fontsource/mohave/latin-400-italic.css";
import "@fontsource/mohave/latin-500.css";
import "@fontsource/mohave/latin-700.css";
import "@fontsource/mohave/latin-700-italic.css";
import "@fontsource/open-sans/latin-400.css";
import "@fontsource/open-sans/latin-400-italic.css";
import "@fontsource/open-sans/latin-500.css";
import "@fontsource/open-sans/latin-500-italic.css";
import "@fontsource/open-sans/latin-600.css";
import "@fontsource/open-sans/latin-700.css";
import "@fontsource/open-sans/latin-800.css";
import "inter-ui/inter-variable-latin.css";
import Link from "next/link";
import { profileLinks } from "@/data/portfolio";
import { MobileMenu } from "./mobile-menu";
import { PageTransition } from "./page-transition";
import styles from "./site.module.css";

function ExternalLink({
  className,
  href,
  event,
  place,
  children,
}: {
  className?: string;
  href: string;
  /** Nome do evento nas métricas. */
  event: string;
  place: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className={className}
      href={href}
      rel="noreferrer"
      target="_blank"
      data-track={event}
      data-track-place={place}
    >
      {children}
    </a>
  );
}

export function SiteNav({ fixed = false }: { fixed?: boolean }) {
  const links = (
    <>
      <Link href="/#sobre" data-track="Sobre">Sobre</Link>
      <ExternalLink
        href={profileLinks.linkedin}
        event="Linkedin"
        place="menu"
      >
        Linkedin
      </ExternalLink>
      <ExternalLink
        href={profileLinks.resume}
        event="Currículo"
        place="menu"
      >
        Currículo
      </ExternalLink>
    </>
  );

  return (
    <nav
      className={fixed ? `${styles.nav} ${styles.navFixed}` : styles.nav}
      // Nome usado em globals.css; em CSS Modules ele seria alterado.
      style={{ viewTransitionName: "site-nav" }}
      aria-label="Navegação principal"
    >
      <Link className={styles.navBrand} href="/">
        EDUARDO RAMALHO.
      </Link>
      <div className={styles.navLinks}>{links}</div>
      <MobileMenu>{links}</MobileMenu>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerIntro}>
          <p>EDUARDO RAMALHO.</p>
          <a
            href={`mailto:${profileLinks.email}`}
            data-track="E-mail"
            data-track-place="rodapé"
          >
            {profileLinks.email}
          </a>
        </div>
        <div className={styles.footerLinks}>
          <ExternalLink
            href={profileLinks.linkedin}
            event="Linkedin"
            place="rodapé"
          >
            Linkedin
          </ExternalLink>
          <ExternalLink
            href={profileLinks.resume}
            event="Currículo"
            place="rodapé"
          >
            Currículo
          </ExternalLink>
          <ExternalLink
            href={profileLinks.behance}
            event="Behance"
            place="rodapé"
          >
            Behance
          </ExternalLink>
        </div>
      </div>
    </footer>
  );
}

export function Site({
  children,
  fixedNav,
  className = "",
}: {
  children: React.ReactNode;
  fixedNav?: boolean;
  className?: string;
}) {
  return (
    <PageTransition>
      <div className={`${styles.site} ${className}`}>
        <SiteNav fixed={fixedNav} />
        <main>{children}</main>
        <SiteFooter />
      </div>
    </PageTransition>
  );
}
