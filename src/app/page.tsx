/* eslint-disable @next/next/no-img-element */
export default function Home() {
  return (
    <main className="site" id="inicio">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=DM+Mono:wght@500&family=Fraunces:opsz,wght@9..144,500&family=Montserrat:wght@700&family=Open+Sans:wght@400;500;700&display=swap");

        .site {
          --ink: #1a1714;
          --body: #262626;
          --blue: #0c4199;
          --paper: #fafafa;
          --warm: #f5f5f0;
          background: var(--paper);
          color: var(--ink);
          min-height: 100vh;
          overflow: clip;
        }

        .nav {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          width: 100%;
          height: 64px;
          padding: 0 46px 0 21px;
          background: #fff;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
        }

        .brand {
          font-family: Montserrat, Arial, sans-serif;
          font-size: 16px;
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: 0.12em;
          white-space: nowrap;
        }

        .navActions {
          display: flex;
          align-items: center;
          gap: 34px;
          min-width: 0;
        }

        .navLink {
          font-family: "DM Mono", monospace;
          font-size: 12px;
          font-weight: 500;
          text-decoration: underline;
          white-space: nowrap;
        }

        .navLink:first-of-type {
          text-decoration: underline;
        }

        .navLink:last-of-type {
          text-decoration: none;
        }

        .hero {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          width: 100%;
          min-height: 562px;
          padding: 140px 20px 60px;
        }

        .heroCopy {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 495px;
        }

        .title {
          max-width: 100%;
          font-family: Fraunces, Georgia, serif;
          font-size: 46px;
          font-weight: 500;
          line-height: 1.2;
          letter-spacing: 0.07em;
          text-wrap: balance;
        }

        .title span,
        .sectionTitle {
          color: var(--blue);
        }

        .intro {
          font-family: "Open Sans", Arial, sans-serif;
          font-size: 24px;
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: 0.04em;
          color: var(--body);
        }

        .portrait {
          width: 407px;
          aspect-ratio: 1.12431;
          border-radius: 135px;
          object-fit: contain;
        }

        .projects {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          width: 100%;
          padding: 40px;
          background: var(--warm);
          overflow: hidden;
        }

        .sectionTitle {
          width: 946px;
          max-width: 100%;
          font-family: Fraunces, Georgia, serif;
          font-size: 46px;
          font-weight: 500;
          line-height: 1.2;
          letter-spacing: 0.07em;
        }

        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          width: 960px;
          max-width: 100%;
        }

        .project {
          display: flex;
          flex-direction: column;
          gap: 20px;
          min-width: 0;
        }

        .thumb {
          display: grid;
          place-items: center;
          aspect-ratio: 1;
          width: 100%;
          border-radius: 20px;
          background: #f5f5f5;
          overflow: hidden;
        }

        .thumb img {
          width: 100%;
          height: 100%;
          border-radius: 16px;
          object-fit: cover;
        }

        .placeholderIcon {
          width: 96px;
          height: 96px;
          border-radius: 6px;
          background: #fff;
        }

        .projectText {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
        }

        .projectTitle {
          font-family: "Open Sans", Arial, sans-serif;
          font-size: 24px;
          font-weight: 700;
          line-height: 1;
          letter-spacing: 0;
          color: var(--blue);
        }

        .projectText p {
          font-family: "Open Sans", Arial, sans-serif;
          font-size: 18px;
          line-height: 1.3;
          letter-spacing: 0;
          color: var(--ink);
          text-wrap: balance;
        }

        .empty .projectTitle {
          color: #1a1714;
        }

        .empty p {
          width: 320px;
          max-width: 100%;
          font-size: 22px;
          color: #999;
        }

        .footer {
          display: flex;
          width: 100%;
          min-height: 190px;
          padding: 34px 20px;
          background: var(--ink);
          border-top: 1px solid #eee;
          color: #fff;
        }

        .footerInner {
          display: flex;
          gap: 56px;
          width: 960px;
          max-width: 100%;
          margin: 0 auto;
        }

        .footerBrand {
          flex: 1;
          font-family: Montserrat, Arial, sans-serif;
          font-size: 18px;
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: 0.12em;
        }

        .footerCol {
          display: flex;
          flex-direction: column;
          gap: 18px;
          min-width: 110px;
          font-family: "Open Sans", Arial, sans-serif;
          font-size: 15px;
          font-weight: 500;
          line-height: 1;
          color: #999;
        }

        .footerCol strong {
          color: #fff;
          font-weight: 500;
        }

        @media (max-width: 1199.98px) {
          .nav {
            padding: 0 20px;
          }

          .navActions {
            gap: 18px;
          }

          .hero {
            align-items: flex-start;
            flex-direction: column;
            min-height: auto;
            padding: 93px 20px 51px;
          }

          .heroCopy {
            order: 2;
            gap: 25px;
            width: 100%;
          }

          .title {
            font-size: 46px;
            line-height: 1;
          }

          .intro {
            font-size: 24px;
            line-height: 1.4;
          }

          .portrait {
            order: 1;
            width: 195px;
          }

          .projects {
            padding: 20px;
          }

          .grid {
            grid-template-columns: 1fr;
          }

          .footer {
            min-height: 300px;
          }

          .footerInner {
            flex-direction: column;
            gap: 30px;
          }
        }
      `}</style>

      <nav className="nav" aria-label="Navegacao principal">
        <a className="brand" href="#inicio">
          EDUARDO RAMALHO.
        </a>
        <div className="navActions">
          <a
            className="navLink"
            href="https://www.linkedin.com/in/eduardolrs/"
            rel="noreferrer"
            target="_blank"
          >
            Linkedin
          </a>
          <a className="navLink" href="#curriculo">
            Currículo
          </a>
        </div>
      </nav>

      <section className="hero">
        <div className="heroCopy">
          <h1 className="title">
            Transformando sistemas complexos em{" "}
            <span>experiências simples</span>
          </h1>
          <p className="intro">
            Senior Product Designer com mais de 5 anos de experiência em
            produtos digitais, atuando na construção de fluxos mais intuitivos,
            eficientes e funcionais.
          </p>
        </div>
        <img
          className="portrait"
          src="https://framerusercontent.com/images/CKrN0vh57Fmw88MVN6IRZFt8k5Q.svg?width=554&height=494"
          alt=""
        />
      </section>

      <section className="projects" id="projetos">
        <h2 className="sectionTitle">Projetos</h2>
        <div className="grid">
          <a className="project" href="#projetos">
            <div className="thumb">
              <img
                src="https://framerusercontent.com/images/7uc8a6sXDQSynBwntwZhreIoDNo.png?width=1551&height=1014"
                alt=""
              />
            </div>
            <div className="projectText">
              <h3 className="projectTitle">
                Planejamento Diário de Performance
              </h3>
              <p>
                Integrando definição de metas diárias ao fluxo operacional de
                uma plataforma mobile de vendas para o setor de bebidas.
              </p>
            </div>
          </a>

          <article className="project empty">
            <div className="thumb">
              <div className="placeholderIcon" />
            </div>
            <div className="projectText">
              <h3 className="projectTitle">Feature title.</h3>
              <p>This is a feature description spanning a couple of lines.</p>
            </div>
          </article>
        </div>
      </section>

      <footer className="footer" id="curriculo">
        <div className="footerInner">
          <div className="footerBrand">EDUARDO RAMALHO.</div>
          <div className="footerCol">
            <strong>Subtitle</strong>
            <span>Link</span>
            <span>Link</span>
            <span>Link</span>
          </div>
          <div className="footerCol">
            <strong>Subtitle</strong>
            <span>Link</span>
            <span>Link</span>
            <span>Link</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
