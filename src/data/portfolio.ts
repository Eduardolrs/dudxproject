export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
};

export type Project = {
  /** Endereço da página: precisa ter o mesmo nome da pasta em src/app. */
  slug: string;
  title: string;
  description: string;
  thumb: PortfolioImage;
};

export const profileLinks = {
  linkedin: "https://www.linkedin.com/in/eduardolrs/",
  resume:
    "https://docs.google.com/document/d/1--mH6j1SnBERkCrTKRm7DYtjt8gl08O0voloxgSDS4o/edit?usp=sharing",
  behance: "https://www.behance.net/eduardolrs",
  email: "eduramalhod@gmail.com",
};

export const projects: Project[] = [
  {
    slug: "planejamento-diario",
    title: "Planejamento Diário de Performance",
    description:
      "Integrando definição de metas diárias ao fluxo operacional de uma plataforma mobile de vendas para o setor de bebidas.",
    thumb: {
      src: "/images/portfolio/planejamento-diario-thumb.png",
      alt: "Vendedor de uniforme segura um celular com as metas do dia abertas no aplicativo.",
      width: 1551,
      height: 1014,
    },
  },
  {
    slug: "gestao-de-pricing",
    title: "Painel de Gestão de Pricing e Margens",
    description:
      "Estruturando uma operação de precificação que dependia inteiramente de planilhas manuais e processos descentralizados.",
    thumb: {
      src: "/images/portfolio/gestao-de-pricing-thumb.png",
      alt: "Notebook com a tela de cadastro de usuários do painel de pricing.",
      width: 1659,
      height: 948,
      position: "center top",
    },
  },
  {
    slug: "vitrine-de-vagas",
    title: "Redesign da Vitrine de Vagas",
    description:
      "Repensando a experiência de busca de vagas para ampliar a base ativa e aumentar a conversão de cadastros na plataforma.",
    thumb: {
      src: "/images/portfolio/vitrine-de-vagas-thumb.jpg",
      alt: "Computador com a nova vitrine de vagas, cercado por outras telas do redesign.",
      width: 2800,
      height: 1885,
    },
  },
  {
    slug: "fluxo-de-candidatura",
    title: "Melhorando a qualidade das candidaturas",
    description:
      "Pesquisa, mapeamento e redesign de fluxo para otimizar o processo de demonstração de interesse em uma plataforma de recrutamento tech.",
    thumb: {
      src: "/images/portfolio/fluxo-de-candidatura-thumb.jpg",
      alt: "Notebook com o mapa da jornada do candidato na tela.",
      width: 1481,
      height: 941,
    },
  },
];
