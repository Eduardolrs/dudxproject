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
import { PageTransition } from "./page-transition";
import styles from "./site.module.css";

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

export function SiteNav({ fixed = false }: { fixed?: boolean }) {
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
      <div className={styles.navLinks}>
        <Link href="/#sobre">Sobre</Link>
        <ExternalLink href={profileLinks.linkedin}>Linkedin</ExternalLink>
        <ExternalLink href={profileLinks.resume}>Currículo</ExternalLink>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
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
