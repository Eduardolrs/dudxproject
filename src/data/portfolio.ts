export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
};

/** Capa da Home: a retícula azul e a imagem original, no mesmo recorte. */
export type ProjectCover = {
  color: string;
  halftone: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  /** Endereço da página: precisa ter o mesmo nome da pasta em src/app. */
  slug: string;
  title: string;
  description: string;
  cover: ProjectCover;
  /** Usada em "próximo projeto", no fim dos cases. */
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
    slug: "migracao-de-ano-letivo",
    title: "Migração de Ano Letivo",
    description:
      "Redesign da jornada em que escolas preparam turmas, estudantes e cursos para o novo ano em uma plataforma educacional.",
    cover: {
      color: "/images/portfolio/capas/migracao-de-ano-letivo.jpg",
      halftone: "/images/portfolio/capas/migracao-de-ano-letivo-reticula.webp",
      alt: "Cartão com ilustração e o título É hora de ativar o novo ano letivo.",
      width: 1404,
      height: 1053,
    },
    thumb: {
      src: "/images/portfolio/migracao-de-ano-letivo-capa.png",
      alt: "Cartão com ilustração e o título É hora de ativar o novo ano letivo.",
      width: 1551,
      height: 1014,
    },
  },
  {
    slug: "planejamento-diario",
    title: "Planejamento Diário de Performance",
    description:
      "Integrando definição de metas diárias ao fluxo operacional de uma plataforma mobile de vendas para o setor de bebidas.",
    cover: {
      color: "/images/portfolio/capas/planejamento-diario.jpg",
      halftone: "/images/portfolio/capas/planejamento-diario-reticula.webp",
      alt: "Vendedor de uniforme segura um celular com as metas do dia abertas no aplicativo.",
      width: 1404,
      height: 1053,
    },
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
    cover: {
      color: "/images/portfolio/capas/gestao-de-pricing.jpg",
      halftone: "/images/portfolio/capas/gestao-de-pricing-reticula.webp",
      alt: "Notebook com a tela de cadastro de usuários do painel de pricing.",
      width: 1050,
      height: 1050,
    },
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
    cover: {
      color: "/images/portfolio/capas/vitrine-de-vagas.jpg",
      halftone: "/images/portfolio/capas/vitrine-de-vagas-reticula.webp",
      alt: "Computador com a nova vitrine de vagas, cercado por outras telas do redesign.",
      width: 1050,
      height: 1050,
    },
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
    cover: {
      color: "/images/portfolio/capas/fluxo-de-candidatura.jpg",
      halftone: "/images/portfolio/capas/fluxo-de-candidatura-reticula.webp",
      alt: "Notebook com o mapa da jornada do candidato na tela.",
      width: 1050,
      height: 1050,
    },
    thumb: {
      src: "/images/portfolio/fluxo-de-candidatura-thumb.jpg",
      alt: "Notebook com o mapa da jornada do candidato na tela.",
      width: 1481,
      height: 941,
    },
  },
];

export const about = {
  paragraphs: [
    "Comecei no design gráfico, preparando peças para impressão. Passei por agências, criei marcas e campanhas e coordenei um time de criação antes de migrar para produto.",
    "Desde então, trabalho com produtos digitais de educação, recrutamento tech e vendas. Hoje atuo na Iônica, plataforma educacional da FTD Educação, em jornadas de cadastro, acesso e gestão de usuários.",
    "Gosto de estar perto do time e de quem vai usar o produto. É essa conexão que mostra como a operação funciona de verdade e ajuda a criar projetos incríveis. Por isso, começo por entrevistas, regras de negócio e fluxos, e sigo até o protótipo testado com usuários.",
  ],
  facts: [
    {
      label: "FORMAÇÃO",
      values: ["Design Gráfico, IFPE", "MBA em Gestão de Projetos, USP/Esalq"],
    },
    { label: "CERTIFICAÇÃO", values: ["Design System Specialist, Meiuca"] },
    { label: "IDIOMA", values: ["Inglês avançado"] },
  ],
};
