import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import type { Block, CaseStudy, Figure } from "@/data/cases/types";
import { CompareImages } from "./compare-images";
import { CoverTransition } from "./page-transition";
import { ReadingProgress } from "./reading-progress";
import { Site } from "./site";
import { ZoomImage } from "./zoom-image";
import styles from "./case.module.css";

const cx = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(" ");

/** Converte **trecho** em destaque. */
function Inline({ text, as: Tag = "strong" }: { text: string; as?: "strong" | "em" }) {
  return text
    .split("**")
    .map((part, i) => (i % 2 ? <Tag key={i}>{part}</Tag> : part));
}

/** Parágrafos separados por linha em branco; linhas com "— " viram lista. */
function RichText({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cx(styles.text, className)}>
      {text.split("\n\n").map((group) => {
        const lines = group.split("\n");
        const intro = lines.filter((line) => !line.startsWith("—"));
        const items = lines.filter((line) => line.startsWith("—"));
        return (
          <div key={group}>
            {intro.map((line) => (
              <p key={line}>
                <Inline text={line} />
              </p>
            ))}
            {items.length > 0 && (
              <ul>
                {items.map((item) => (
                  <li key={item}>
                    <Inline text={item.replace(/^—\s*/, "")} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

function FigureBox({ figure }: { figure: Figure }) {
  const framed = figure.radius || figure.shadow;
  return (
    <figure
      className={cx(
        styles.figure,
        figure.size === "compact" && styles.compact,
        !framed && styles.plain,
        figure.rounded && styles.rounded,
        figure.tone === "sand" && styles.sand,
      )}
    >
      <div className={styles.images}>
        {figure.compare ? (
          <CompareImages before={figure.images[0]} after={figure.images[1]} />
        ) : (
          figure.images.map((image) => (
            <ZoomImage
              image={image}
              key={image.src}
              radius={figure.radius}
              shadow={figure.shadow}
            />
          ))
        )}
      </div>
      <figcaption className={styles.caption}>{figure.caption}</figcaption>
    </figure>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "heading":
      return <h2 className={styles.heading}>{block.text}</h2>;
    case "subheading":
      return (
        <h3 className={cx(styles.subheading, block.heavy && styles.heavy)}>
          {block.text}
        </h3>
      );
    case "text":
      return <RichText text={block.text} />;
    case "note":
      return <p className={cx(styles.caption, styles.note)}>{block.text}</p>;
    case "disclaimer":
      return <p className={styles.disclaimer}>{block.text}</p>;
    case "callout":
      return <RichText className={styles.callout} text={block.text} />;
    case "quote":
      return (
        <blockquote className={styles.quote}>
          {block.text}
        </blockquote>
      );
    case "divider":
      return <hr className={styles.divider} />;
    case "figure":
      return <FigureBox figure={block} />;
    case "figureRow":
      return (
        <div className={styles.figureRow}>
          {block.figures.map((figure) => (
            <FigureBox figure={figure} key={figure.caption} />
          ))}
        </div>
      );
    case "cards":
      return (
        <div className={cx(styles.cards, styles[block.variant])}>
          {block.items.map((card) => (
            <article key={card.body}>
              {card.label && <p className={styles.label}>{card.label}</p>}
              {card.title && <h3>{card.title}</h3>}
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      );
    case "stats":
      return (
        <dl className={styles.stats}>
          {block.items.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd className={styles.statValue}>{stat.value}</dd>
              <dd>{stat.detail}</dd>
            </div>
          ))}
        </dl>
      );
    case "matrix":
      return (
        <div className={styles.matrix}>
          {block.columns.map((column) => (
            <section key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      );
    case "table":
      return (
        <div className={styles.tableBox}>
          <table className={styles.table}>
            <thead>
              <tr>
                {block.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.reason}>
                  <td>
                    <span className={cx(styles.status, row.status === "blocked" ? styles.blocked : styles.waiting)}>
                      {row.status === "blocked" ? "Bloqueado" : "Pendente"}
                    </span>
                  </td>
                  <td>{row.reason}</td>
                  <td>{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.caption}>{block.caption}</p>
        </div>
      );
    case "findings":
      return (
        <ul className={styles.findings}>
          {block.items.map((item) => (
            <li key={item.text}>
              <span aria-hidden="true">{item.icon}</span>
              <p>
                <Inline text={item.text} />
              </p>
            </li>
          ))}
        </ul>
      );
  }
}

export function CasePage({ caseStudy }: { caseStudy: CaseStudy }) {
  const { title, phoneTitle, hero } = caseStudy;
  const plainTitle = title.replaceAll("**", "");
  const index = projects.findIndex(({ slug }) => slug === caseStudy.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <Site className={styles.page}>
      <ReadingProgress />
      <header className={styles.header}>
        <Link className={styles.back} href="/">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M10.25 6.75 4.75 12l5.5 5.25M19 12H4.75" />
          </svg>
          Voltar
        </Link>
        <div className={styles.intro}>
          <h1>
            <span className={cx(phoneTitle && styles.desktopOnly)}>
              <Inline as="em" text={title} />
            </span>
            {phoneTitle && (
              <span className={styles.phoneOnly}>
                <Inline as="em" text={phoneTitle} />
              </span>
            )}
          </h1>
          <p>{caseStudy.summary}</p>
        </div>
        <dl className={styles.meta}>
          {caseStudy.meta.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <section className={styles.result} aria-label="Resultado">
          <p className={styles.resultLabel}>RESULTADO</p>
          <p className={styles.resultValue}>{caseStudy.result.value}</p>
          <p>{caseStudy.result.detail}</p>
        </section>
      </header>

      <figure className={styles.hero}>
        {hero.image && (
          <CoverTransition slug={caseStudy.slug}>
            <Image
              className={styles.shadow}
              preload
              quality={85}
              sizes="(max-width: 699px) 160vw, 783px"
              src={hero.image.src}
              alt={hero.image.alt}
              width={hero.image.width}
              height={hero.image.height}
              style={{ objectPosition: hero.image.position }}
            />
          </CoverTransition>
        )}
        {hero.prototype === "pending" && (
          <div className={styles.pending}>
            <p className={styles.resultLabel}>PROTÓTIPO NAVEGÁVEL</p>
            <p>Em breve</p>
          </div>
        )}
        {hero.prototype && hero.prototype !== "pending" && (
          <iframe
            src={hero.prototype}
            title={`Protótipo no Figma: ${plainTitle}`}
            style={{ height: hero.prototypeHeight }}
            allowFullScreen
          />
        )}
        {hero.caption && (
          <figcaption className={styles.caption}>{hero.caption}</figcaption>
        )}
      </figure>

      {caseStudy.sections.map((section, i) => (
        <section className={styles.section} key={i}>
          {section.divider && <hr className={styles.sectionDivider} />}
          <div className={styles.content}>
            {section.blocks.map((block, j) => (
              <BlockView block={block} key={j} />
            ))}
          </div>
        </section>
      ))}

      <nav className={styles.next} aria-label="Próximo projeto">
        <Link href={`/${next.slug}`} data-track="Próximo projeto">
          <CoverTransition slug={next.slug}>
            <div className={styles.nextCover}>
              <Image
                src={next.thumb.src}
                alt=""
                width={next.thumb.width}
                height={next.thumb.height}
                quality={85}
                sizes="(max-width: 699px) 100vw, 480px"
                style={{ objectPosition: next.thumb.position }}
              />
            </div>
          </CoverTransition>
          <div>
            <p className={styles.resultLabel}>PRÓXIMO PROJETO</p>
            <p className={styles.nextTitle}>
              {next.title} <span aria-hidden="true">→</span>
            </p>
            <p>{next.description}</p>
          </div>
        </Link>
      </nav>
    </Site>
  );
}
