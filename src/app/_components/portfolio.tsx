/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  CaseSection,
  CaseStudy,
  PortfolioImage,
  profileLinks,
  projects,
} from "@/data/portfolio";

function SiteImage({
  image,
  className,
}: {
  image: PortfolioImage;
  className?: string;
}) {
  return (
    <figure className={className}>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        style={{
          objectFit: image.fit ?? "cover",
          objectPosition: image.position ?? "center",
        }}
      />
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}

export function SiteNav() {
  return (
    <nav className="siteNav" aria-label="Navegação principal">
      <Link className="brand" href="/">
        EDUARDO RAMALHO.
      </Link>
      <div className="navActions">
        <a
          className="navLink"
          href={profileLinks.linkedin}
          rel="noreferrer"
          target="_blank"
        >
          Linkedin
        </a>
        <a
          className="navLink navLinkPlain"
          href={profileLinks.resume}
          rel="noreferrer"
          target="_blank"
        >
          Currículo
        </a>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="siteFooter">
      <div className="footerInner">
        <div className="footerIntro">
          <p className="footerBrand">EDUARDO RAMALHO.</p>
          <a href={`mailto:${profileLinks.email}`}>{profileLinks.email}</a>
        </div>
        <div className="footerLinks" aria-label="Links externos">
          <a href={profileLinks.linkedin} rel="noreferrer" target="_blank">
            Linkedin
          </a>
          <a href={profileLinks.resume} rel="noreferrer" target="_blank">
            Currículo
          </a>
          <a href={profileLinks.behance} rel="noreferrer" target="_blank">
            Behance
          </a>
        </div>
      </div>
    </footer>
  );
}

export function HomePage() {
  return (
    <main className="portfolioSite portfolioHome" id="inicio">
      <SiteNav />
      <section className="homeHero" aria-label="Apresentação">
        <div className="homeHeroInner">
        <div className="heroCopy">
          <h1>
            Transformando sistemas complexos em{" "}
            <span>experiências simples</span>
          </h1>
          <p>
            Product Designer com mais de 5 anos de experiência em
            produtos digitais, atuando na construção de fluxos mais intuitivos,
            eficientes e funcionais.
          </p>
        </div>
        <img
          className="heroPortrait"
          src="https://framerusercontent.com/images/TkgWDTfutnbx4alma9PG7B1qOfk.svg?width=501&height=457"
          alt=""
          width="501"
          height="457"
        />
        </div>
      </section>

      <section className="projectsBand" id="projetos">
        <div className="projectsInner">
        <h2>Projetos</h2>
        <div className="projectGrid">
          {projects.map((project) => (
            <Link
              className="projectCard"
              href={`/${project.slug}`}
              key={project.slug}
            >
              <div className="projectThumb">
                <img
                  src={project.thumb.src}
                  alt={project.thumb.alt}
                  width={project.thumb.width}
                  height={project.thumb.height}
                  style={{
                    objectPosition: project.thumb.position ?? "center",
                  }}
                />
              </div>
              <div className="projectText">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </Link>
          ))}
        </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

function CaseMeta({ caseStudy }: { caseStudy: CaseStudy }) {
  const items = [
    ["PAPEL", caseStudy.role],
    ["PLATAFORMA", caseStudy.platform],
    ["ESCOPO", caseStudy.scope],
    ["ANO", caseStudy.year],
  ];

  return (
    <dl className="caseMeta">
      {items.map(([label, value]) => (
        <div className="metaItem" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SectionCards({ section }: { section: CaseSection }) {
  if (!section.cards?.length) {
    return null;
  }

  return (
    <div className="caseCards">
      {section.cards.map((card) => (
        <article className="caseInfoCard" key={`${card.label ?? ""}${card.title}`}>
          {card.label ? <span>{card.label}</span> : null}
          <h3>{card.title}</h3>
          <p>{card.body}</p>
        </article>
      ))}
    </div>
  );
}

function SectionStats({ section }: { section: CaseSection }) {
  if (!section.stats?.length) {
    return null;
  }

  return (
    <div className="caseStats">
      {section.stats.map((stat) => (
        <article key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
          <p>{stat.detail}</p>
        </article>
      ))}
    </div>
  );
}

function CaseSectionBlock({ section }: { section: CaseSection }) {
  return (
    <section className="caseSection">
      <div className="caseSectionInner">
        <p className="caseEyebrow">{section.eyebrow}</p>
        <h2>{section.title}</h2>
        {section.quote ? <blockquote>{section.quote}</blockquote> : null}
        {section.body?.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <SectionStats section={section} />
        <SectionCards section={section} />
        {section.media?.length ? (
          <div className="caseMediaStack">
            {section.media.map((image) => (
              <SiteImage
                className="caseMedia"
                image={image}
                key={`${image.src}${image.caption ?? ""}`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function CasePage({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <main className="portfolioSite caseSite">
      <SiteNav />
      <header className="caseHero">
        <div className="caseHeroInner">
          <Link className="backLink" href="/">
            <span aria-hidden="true">←</span>
            Voltar
          </Link>
          <h1>
            <span className="desktopTitle">{caseStudy.title}</span>
            <span className="mobileTitle">
              {caseStudy.mobileTitle ?? caseStudy.title}
            </span>
          </h1>
          <p>{caseStudy.summary}</p>
          <CaseMeta caseStudy={caseStudy} />
        </div>
      </header>

      <section className="heroMediaWrap">
        <SiteImage className="caseHeroMedia" image={caseStudy.hero} />
      </section>

      {caseStudy.sections.map((section) => (
        <CaseSectionBlock
          key={`${caseStudy.slug}-${section.eyebrow}-${section.title}`}
          section={section}
        />
      ))}
      <SiteFooter />
    </main>
  );
}
