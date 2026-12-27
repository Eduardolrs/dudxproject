/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Block, CaseStudy, Figure } from "@/data/cases/types";
import { Site } from "./site";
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
        {figure.images.map((image) => (
          <img
            className={cx(figure.shadow && styles.shadow)}
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            style={{ borderRadius: figure.radius }}
          />
        ))}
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
        <blockquote className={cx(styles.quote, block.serif && styles.serif)}>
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

  return (
    <Site className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.back} href="/">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M10.25 6.75 4.75 12l5.5 5.25M19 12H4.75" />
          </svg>
          Voltar
        </Link>
        <div className={styles.intro}>
          <h1
            className={cx(
              caseStudy.phoneTitleFont === "display" && styles.displayTitle,
            )}
          >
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
      </header>

      <figure className={styles.hero}>
        {hero.image && (
          <img
            className={styles.shadow}
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            style={{ objectPosition: hero.image.position }}
          />
        )}
        {hero.prototype && (
          <iframe
            src={hero.prototype}
            title={`Protótipo no Figma: ${plainTitle}`}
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
      {caseStudy.closingDivider && <hr className={styles.sectionDivider} />}
    </Site>
  );
}
