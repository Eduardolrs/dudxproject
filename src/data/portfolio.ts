export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  fit?: "cover" | "contain";
  position?: string;
};

export type Project = {
  slug: "case1" | "case2" | "case3" | "case4";
  title: string;
  description: string;
  thumb: PortfolioImage;
};

export type CaseSection = {
  eyebrow: string;
  title: string;
  body?: string[];
  quote?: string;
  cards?: Array<{
    label?: string;
    title: string;
    body: string;
  }>;
  stats?: Array<{
    value: string;
    label: string;
    detail: string;
  }>;
  media?: PortfolioImage[];
};

export type CaseStudy = {
  slug: Project["slug"];
  title: string;
  mobileTitle?: string;
  summary: string;
  role: string;
  platform: string;
  scope: string;
  year: string;
  hero: PortfolioImage;
  sections: CaseSection[];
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
    slug: "case1",
    title: "Planejamento Diário de Performance",
    description:
      "Integrando definição de metas diárias ao fluxo operacional de uma plataforma mobile de vendas para o setor de bebidas.",
    thumb: {
      src: "https://framerusercontent.com/images/7uc8a6sXDQSynBwntwZhreIoDNo.png?scale-down-to=1024&width=1551&height=1014",
      alt: "Telas mobile do planejamento diario de performance",
      width: 1551,
      height: 1014,
    },
  },
  {
    slug: "case2",
    title: "Painel de Gestão de Pricing e Margens",
    description:
      "Estruturando uma operação de precificação que dependia inteiramente de planilhas manuais e processos descentralizados.",
    thumb: {
      src: "https://framerusercontent.com/images/yThnjifHAwxzyb3UqW58mzNko.png?scale-down-to=1024&width=1659&height=948",
      alt: "Telas do painel de gestao de pricing e margens",
      width: 1659,
      height: 948,
      position: "center top",
    },
  },
  {
    slug: "case3",
    title: "Redesign da Vitrine de Vagas",
    description:
      "Repensando a experiência de busca de vagas para ampliar a base ativa e aumentar a conversão de cadastros na plataforma.",
    thumb: {
      src: "https://framerusercontent.com/images/BBnxhhzH5kbAz5lsniQrFHE30cQ.jpg?scale-down-to=1024&width=2800&height=1885",
      alt: "Interface redesenhada da vitrine de vagas",
      width: 2800,
      height: 1885,
    },
  },
  {
    slug: "case4",
    title: "Melhorando a qualidade das candidaturas",
    description:
      "Pesquisa, mapeamento e redesign de fluxo para otimizar o processo de demonstração de interesse em uma plataforma de recrutamento tech.",
    thumb: {
      src: "https://framerusercontent.com/images/NUpJIOnsEcu3ZyqxNOe5vPEvrLc.jpg?scale-down-to=1024&width=1481&height=941",
      alt: "Fluxo de candidatura em plataforma de recrutamento tech",
      width: 1481,
      height: 941,
    },
  },
];

export const caseStudies: Record<Project["slug"], CaseStudy> = {
  case1: {
    slug: "case1",
    title: "Planejamento Diário de Performance",
    summary:
      "Integrando definição de metas diárias ao fluxo operacional de uma plataforma mobile de vendas para o setor de bebidas.",
    role: "Product Designer",
    platform: "Aplicativo vendas",
    scope: "Pesquisa -> Protótipo",
    year: "2025",
    hero: {
      src: "/images/portfolio/case1-thumb.png",
      alt: "Plataforma mobile de vendas com fluxo de planejamento diário",
      width: 1551,
      height: 1014,
      caption: "Plataforma mobile de vendas - fluxo de planejamento diário",
    },
    sections: [
      {
        eyebrow: "— Contexto",
        title: "Um processo importante, mas desconectado da rotina digital",
        body: [
          "Antes de iniciar a rotina de vendas, vendedores precisavam acessar um formulário externo para registrar metas relacionadas a indicadores de desempenho do dia. As informações eram utilizadas pela operação para acompanhamento de performance e análise dos resultados.",
          "Apesar da importância do processo, o fluxo possuía limitações importantes: o preenchimento acontecia fora do aplicativo principal, não existia acompanhamento integrado das metas, supervisores e gestores não possuíam um fluxo estruturado dentro da plataforma e o processo adicionava atrito logo no início da jornada operacional do vendedor.",
          "O desafio não era apenas digitalizar um formulário existente, mas transformar uma tarefa operacional paralela em parte natural do fluxo diário de trabalho.",
        ],
        media: [
          {
            src: "/images/portfolio/case1-form.png",
            alt: "Formulario externo usado antes da nova experiencia",
            width: 518,
            height: 364,
            caption: "Formulário externo",
            fit: "contain",
          },
        ],
      },
      {
        eyebrow: "— Pesquisa",
        title: "Entendendo o processo e os perfis envolvidos",
        body: [
          "O primeiro passo foi analisar a estrutura do formulário utilizado anteriormente para entender como as metas eram registradas e quais regras precisariam ser consideradas dentro da experiência mobile.",
          "Além do preenchimento realizado pelos vendedores, o fluxo também precisava contemplar supervisores e gerentes, cada um com necessidades diferentes dentro da rotina operacional.",
          "Durante esse mapeamento, alguns requisitos tiveram impacto direto na construção da experiência: permitir metas acima da quantidade prevista de clientes, possibilitar não responder o formulário com justificativa, exibir indicadores específicos apenas para vendedores e adaptar o fluxo para diferentes perfis dentro dos aplicativos.",
        ],
        media: [
          {
            src: "/images/portfolio/case1-flow.png",
            alt: "Estrutura do fluxo atual e ramificacao por perfil",
            width: 1917,
            height: 1389,
            caption: "Estrutura do fluxo atual e ramificação por perfil de usuário",
          },
          {
            src: "/images/portfolio/case1-profiles.png",
            alt: "Perfis de usuario e suas necessidades",
            width: 2594,
            height: 1137,
            caption: "Perfis de usuário e suas necessidades específicas dentro da plataforma",
          },
        ],
      },
      {
        eyebrow: "— Descobertas",
        title: "Quatro pontos que direcionaram as decisões do projeto",
        cards: [
          {
            label: "01",
            title: "Tarefa paralela desconectada",
            body: "O formulário era tratado como etapa à parte da rotina. O preenchimento fora do app principal desconectava o processo do fluxo operacional diário.",
          },
          {
            label: "02",
            title: "Baixa carga cognitiva no início do dia",
            body: "O usuário precisava registrar informações rapidamente, sem excesso de etapas ou complexidade logo no começo da jornada operacional.",
          },
          {
            label: "03",
            title: "Experiências distintas por perfil",
            body: "Vendedores precisavam ver informações de rota e clientes. Gestores, apenas acompanhar e registrar metas operacionais.",
          },
          {
            label: "04",
            title: "Cenários de exceção reais",
            body: "O fluxo precisava contemplar situações como não preenchimento mediante justificativa obrigatória, parte do processo real.",
          },
        ],
      },
      {
        eyebrow: "— Processo",
        title: "Definindo a experiência",
        body: [
          "Com os requisitos estruturados, comecei a explorar como a funcionalidade poderia existir dentro do ecossistema atual do aplicativo sem parecer um fluxo isolado da experiência principal.",
          "Foi realizado um benchmark interno focado em identificar padrões já utilizados dentro do produto, garantindo maior consistência visual e comportamental entre a nova funcionalidade e o restante da plataforma.",
          "A partir disso, foram desenvolvidos fluxos e wireframes de baixa fidelidade para validar hierarquia das informações, estrutura das telas e comportamento do fluxo antes da construção do protótipo final.",
        ],
        media: [
          {
            src: "/images/portfolio/case1-sketches.png",
            alt: "Esbocos iniciais em papel",
            width: 700,
            height: 379,
            caption: "Esboços iniciais em papel - Exploração livre de estrutura",
          },
          {
            src: "/images/portfolio/case1-wireframe.png",
            alt: "Wireframe de baixa fidelidade",
            width: 2963,
            height: 1236,
            caption: "Wireframe de baixa fidelidade - Validação de hierarquia",
          },
        ],
      },
      {
        eyebrow: "— Solução",
        title: "Uma experiência integrada ao fluxo operacional",
        body: [
          "A solução integrou o planejamento diário diretamente ao fluxo operacional dos aplicativos, permitindo que metas fossem definidas e acompanhadas sem necessidade de ferramentas externas.",
          "O novo fluxo passou a centralizar o preenchimento dentro do app, facilitar acompanhamento das metas ao longo do dia, estruturar o processo para diferentes perfis, melhorar consolidação das informações operacionais e tornar o ritual diário mais integrado à experiência principal.",
        ],
        media: [
          {
            src: "/images/portfolio/case1-prototype-1.png",
            alt: "Protótipo de alta fidelidade do planejamento diario",
            width: 3396,
            height: 1622,
            caption: "Protótipo de alta fidelidade",
          },
          {
            src: "/images/portfolio/case1-prototype-2.png",
            alt: "Estados adicionais do prototipo de planejamento diario",
            width: 3396,
            height: 1622,
            caption: "Cenários alternativos e diferenças entre perfis",
          },
        ],
      },
      {
        eyebrow: "— Impacto",
        title: "O que ficou desse projeto",
        quote:
          "Mais do que transformar um formulário em interface mobile, o desafio esteve em integrar comportamento, contexto operacional e regras de negócio dentro de uma experiência rápida e compatível com a rotina dos usuários.",
        body: [
          "Esse projeto reforçou como funcionalidades aparentemente simples podem gerar impacto significativo quando fazem parte de fluxos operacionais recorrentes.",
          "Também foi um exercício importante de equilíbrio entre simplicidade de uso, necessidades operacionais e consistência dentro de um ecossistema já existente.",
          "Algumas informações visuais e identificadores foram adaptados para preservar a confidencialidade do projeto.",
        ],
      },
    ],
  },
  case2: {
    slug: "case2",
    title: "Gestão de Pricing e Margens para uma Indústria Nacional de Grande Porte",
    mobileTitle: "Painel Admin para Gestão de Pricing e Margens",
    summary:
      "Estruturação de um painel administrativo voltado ao controle centralizado de políticas de preço, com foco em rastreabilidade, importação validada de dados e redução de dependência operacional de planilhas manuais.",
    role: "UX Designer",
    platform: "Painel Pricing",
    scope: "Pesquisa -> Wireframe",
    year: "2025",
    hero: {
      src: "/images/portfolio/case2-hero.png",
      alt: "Painel administrativo de pricing",
      width: 1536,
      height: 1024,
      caption:
        "Centralizando operações críticas de pricing através de um painel focado em controle, rastreabilidade e gestão operacional.",
    },
    sections: [
      {
        eyebrow: "— Contexto",
        title: "Pricing gerenciado à mão, com alto risco operacional",
        body: [
          "A operação de precificação era conduzida inteiramente por planilhas distribuídas entre equipes. Não havia fonte única de verdade: cada área mantinha sua própria versão dos dados, o que gerava divergências frequentes e dificultava qualquer forma de auditoria.",
          "Com produtos de alta rotatividade e validade reduzida, qualquer atraso na atualização de preços se traduzia em impacto direto sobre a operação comercial. O volume de validações manuais e trocas por e-mail criava um ciclo de retrabalho constante, sem registro consolidado das alterações realizadas.",
        ],
        media: [
          {
            src: "/images/portfolio/case2-flow-current.png",
            alt: "Mapeamento do fluxo operacional atual",
            width: 892,
            height: 248,
            caption: "Mapeamento do fluxo operacional atual e pontos de decisão críticos",
            fit: "contain",
          },
        ],
      },
      {
        eyebrow: "— Descobertas",
        title: "Quatro tensões que estruturaram o escopo do projeto",
        body: [
          "O projeto não se tratava apenas de criar um painel administrativo. O verdadeiro desafio estava em diagnosticar e traduzir um fluxo operacional fragmentado em uma experiência que fosse funcional, auditável e escalável.",
        ],
        cards: [
          {
            label: "01",
            title: "Informação descentralizada",
            body: "Múltiplas versões de dados coexistiam em arquivos distintos. Não havia uma base única para consulta, o que obrigava o time a cruzar fontes manualmente a cada atualização.",
          },
          {
            label: "02",
            title: "Ausência de histórico auditável",
            body: "Alterações de preço e margem não eram registradas de forma rastreável. Identificar quem mudou o quê, e quando, era praticamente impossível sem investigação manual.",
          },
          {
            label: "03",
            title: "Processos dependentes de intervenção humana",
            body: "Importações, validações e comunicações de atualização dependiam de ações manuais recorrentes, tornando o fluxo lento e vulnerável a falhas.",
          },
          {
            label: "04",
            title: "Regras regionais sem suporte estrutural",
            body: "As políticas de preço variavam por estado, canal e tipo de cliente. O sistema precisava acomodar essa variabilidade sem sacrificar controle, clareza ou rastreabilidade.",
          },
        ],
      },
      {
        eyebrow: "— Pesquisa",
        title: "Mapeando a operação antes de qualquer decisão de interface",
        body: [
          "O discovery começou longe do Figma. Conduzi entrevistas com stakeholders de pricing e operação para entender como o processo funcionava na prática: regras regionais, hierarquias de aprovação, dependências entre equipes e critérios de auditoria.",
          "O painel era uma ferramenta de decisão, não só de registro. Alterações de preço tinham impacto direto na operação comercial. A interface precisava transmitir controle e segurança, não apenas apresentar dados.",
        ],
        media: [
          {
            src: "/images/portfolio/case2-flow-platform.png",
            alt: "Fluxos operacionais da plataforma",
            width: 891,
            height: 250,
            caption:
              "Fluxos operacionais desenvolvidos para reduzir ambiguidades e organizar decisões críticas",
            fit: "contain",
          },
        ],
      },
      {
        eyebrow: "— Processo",
        title: "Fluxogramas como instrumento de alinhamento técnico",
        body: [
          "Com base no que foi aprendido nas entrevistas, desenvolvi fluxogramas detalhados para cada módulo do sistema. Esse trabalho antecedeu qualquer decisão visual; o objetivo era transformar as regras operacionais em lógica navegável antes de pensar em telas.",
          "O mapeamento revelou dependências não documentadas, validações ausentes na especificação original e cenários de exceção com impacto direto na experiência do operador.",
        ],
      },
      {
        eyebrow: "— Solução",
        title: "Wireframes como contrato entre design, produto e engenharia",
        body: [
          "Os wireframes foram desenvolvidos após os fluxos estarem validados. A prioridade era definir comportamento e hierarquia de informação, não aparência.",
          "A tela de entrada foi projetada para eliminar fricção de navegação. Cada card representa um módulo do sistema com descrição funcional clara e chamada para ação direta.",
          "A importação em lote foi estruturada com validação antes do processamento, retorno de erros linha a linha e decisão clara entre corrigir ou prosseguir com linhas válidas.",
        ],
        media: [
          {
            src: "/images/portfolio/case2-dashboard.png",
            alt: "Wireframe do dashboard inicial",
            width: 958,
            height: 906,
            caption: "Wireframe — Dashboard inicial com os 4 cards de navegação",
          },
          {
            src: "/images/portfolio/case2-import-modal.png",
            alt: "Modal de importacao com estados de feedback",
            width: 1440,
            height: 772,
            caption: "Wireframe — Modal de importação com drag & drop e estados de feedback",
          },
          {
            src: "/images/portfolio/case2-history-1.png",
            alt: "Historico de importacoes",
            width: 1440,
            height: 851,
            caption: "Histórico de importações com rastreabilidade por arquivo",
          },
          {
            src: "/images/portfolio/case2-history-2.png",
            alt: "Historico de leitura com filtros",
            width: 1440,
            height: 851,
            caption: "Wireframe — Histórico de leitura com tabela completa e filtros avançados",
          },
        ],
      },
      {
        eyebrow: "— Impacto",
        title: "Do caos de planilhas a uma operação com controle real",
        body: [
          "O projeto substituiu um conjunto de processos paralelos e não rastreáveis por um sistema centralizado com responsabilidades claras por ação.",
          "A operação ganhou base única de importação validada, rastreabilidade por usuário, horário e status, redução de retrabalho com feedback automático e auditorias internas viabilizadas com histórico centralizado.",
          "Algumas informações visuais e identificadores foram adaptados para preservar a confidencialidade do projeto.",
        ],
      },
    ],
  },
  case3: {
    slug: "case3",
    title: "Redesign da Vitrine de Vagas",
    summary:
      "Repensando a experiência de busca de vagas para ampliar a base ativa e aumentar a conversão de cadastros na plataforma.",
    role: "Product Designer",
    platform: "Web - Desktop e Mobile",
    scope: "Pesquisa -> Redesign",
    year: "2023",
    hero: {
      src: "/images/portfolio/case3-thumb.jpg",
      alt: "Redesign da vitrine de vagas em desktop",
      width: 2800,
      height: 1885,
      caption: "Redesign da vitrine de vagas - Desktop",
    },
    sections: [
      {
        eyebrow: "— Contexto",
        title: "Um produto funcional, mas com potencial inexplorado",
        body: [
          "O marketplace é uma plataforma brasileira de recrutamento especializada em tecnologia que conecta empresas a profissionais da área desde 2015.",
          "Apesar da solidez do produto, a página de vitrine de vagas apresentava pontos de atrito que limitavam a conversão de novos usuários. O objetivo era redesenhar a experiência de navegação e busca com foco no crescimento da base ativa e na ampliação da base convidada.",
        ],
      },
      {
        eyebrow: "— Dados de acesso",
        title: "Os números revelavam onde o problema estava",
        body: [
          "Antes de partir para qualquer solução, os dados quantitativos já sinalizavam pontos críticos. A taxa de rejeição era o maior indicador de que algo precisava mudar, especialmente no mobile.",
        ],
        stats: [
          {
            value: "7.335",
            label: "Acessos totais",
            detail: "10-17 de Maio · 41% de rejeição",
          },
          {
            value: "4.988",
            label: "Acessos desktop",
            detail: "39% de rejeição",
          },
          {
            value: "2.347",
            label: "Acessos mobile",
            detail: "47% de rejeição",
          },
        ],
      },
      {
        eyebrow: "— Investigação",
        title: "Entendendo o comportamento real dos usuários",
        body: [
          "A investigação combinou análise heurística da plataforma existente, dados via Hotjar e benchmarking com plataformas concorrentes.",
          "Os dados apontaram um padrão claro: a página é escaneada, não lida. Cabeçalhos grandes consumiam espaço valioso, no mobile a rolagem iniciava diretamente nos filtros e tags de tecnologia eram os filtros mais utilizados.",
        ],
        cards: [
          {
            title: "Cabeçalho desnecessariamente grande",
            body: "A parte superior concentrava toda a atenção, mas o conteúdo relevante só aparecia após muito scroll.",
          },
          {
            title: "Mobile com rolagem problemática",
            body: "No primeiro acesso, a rolagem ia direto ao filtro, e o usuário precisava subir para ver qualquer vaga.",
          },
          {
            title: "Filtros insuficientes",
            body: "Faltavam senioridade, palavra-chave e tipo de vaga, opções muito demandadas.",
          },
          {
            title: "Cartões com inconsistências",
            body: "Alinhamentos irregulares e áreas que simulavam clique sem executar ação prejudicavam a confiança.",
          },
        ],
        media: [
          {
            src: "/images/portfolio/case3-hotjar.jpg",
            alt: "Analise da plataforma e mapas de calor",
            width: 1000,
            height: 623,
            caption: "Análise da plataforma, vídeos de navegação e mapas de calor (Hotjar)",
          },
        ],
      },
      {
        eyebrow: "— Interface anterior",
        title: "O estado da plataforma antes do redesign",
        body: [
          "A versão original da vitrine já tinha informações relevantes, mas a hierarquia visual não favorecia a tomada de decisão rápida. O cabeçalho ocupava grande parte do viewport e os cartões não ofereciam contexto suficiente para qualificar a oportunidade sem abri-la.",
        ],
        media: [
          {
            src: "/images/portfolio/case3-previous-desktop.png",
            alt: "Interface anterior da vitrine de vagas",
            width: 2042,
            height: 1283,
            caption: "Interface anterior - versão desktop da vitrine de vagas",
          },
          {
            src: "/images/portfolio/case3-old-interface.png",
            alt: "Estado anterior da plataforma",
            width: 2399,
            height: 1262,
            caption: "Detalhes da experiência anterior",
          },
        ],
      },
      {
        eyebrow: "— Processo",
        title: "De wireframes a protótipos navegáveis",
        body: [
          "Com os problemas mapeados, o processo seguiu por wireframes de baixa fidelidade, validação técnica e prototipagem em alta para desktop e mobile.",
          "Após a prototipagem, usuários participaram de sessões individuais de teste via videochamada, navegando por cenários reais de busca.",
        ],
        cards: [
          {
            title: "Geral",
            body: "Reduzir cabeçalho, reestruturar hierarquia de informação, sinalizar filtros ativos e adicionar indicador de vaga nova.",
          },
          {
            title: "Mobile",
            body: "Reposicionar resultado abaixo dos filtros, explorar bottom sheets, organizar alinhamentos e revisar paginação.",
          },
          {
            title: "Novos filtros",
            body: "Incluir nível de experiência, palavra-chave e tipo de vaga.",
          },
          {
            title: "Ordenação",
            body: "Disponibilizar classificação por recência, relevância e faixa salarial.",
          },
        ],
        media: [
          {
            src: "/images/portfolio/case3-flows.jpg",
            alt: "Fluxos percorridos durante testes de usabilidade",
            width: 1500,
            height: 1065,
            caption: "Fluxos percorridos durante os testes de usabilidade - desktop e mobile",
          },
        ],
      },
      {
        eyebrow: "— Impacto",
        title: "O que os testes revelaram sobre o protótipo",
        body: [
          "As sessões confirmaram hipóteses e trouxeram ajustes importantes: faixa salarial via slider foi bem recebida, o filtro de palavra-chave precisava de direcionamento, data de publicação era relevante, o botão Demonstrar Interesse gerava confusão, tecnologias múltiplas eram esperadas e localização deveria funcionar sem dependências.",
        ],
      },
      {
        eyebrow: "— Solução",
        title: "Uma vitrine mais eficiente, para desktop e mobile",
        body: [
          "O redesign final incorporou os aprendizados dos testes e entregou uma experiência mais direta e consistente nas duas plataformas.",
          "As principais mudanças foram a redução do cabeçalho, novo painel de filtros com sliders, reorganização dos cartões de vaga e indicação de vagas novas.",
        ],
        media: [
          {
            src: "/images/portfolio/case3-thumb.jpg",
            alt: "Versao desktop redesenhada",
            width: 2800,
            height: 1885,
            caption: "Versão desktop redesenhada",
          },
          {
            src: "/images/portfolio/case3-redesign-mobile.png",
            alt: "Versao mobile redesenhada",
            width: 1453,
            height: 938,
            caption: "Versão mobile redesenhada",
          },
          {
            src: "/images/portfolio/case3-signups.jpg",
            alt: "Evolucao dos cadastros mensais",
            width: 2513,
            height: 910,
            caption: "Evolução dos cadastros mensais - abr-out 2022",
          },
        ],
      },
      {
        eyebrow: "— Reflexão",
        title: "O que ficou desse projeto",
        body: [
          "Esse projeto mostrou como melhorias na experiência de busca podem gerar impacto direto em métricas de negócio. A combinação de dados quantitativos do Hotjar com testes de usabilidade permitiu tomar decisões embasadas em comportamento real.",
          "Também foi um exercício de equilíbrio entre necessidades de usuários com diferentes perfis de busca e a manutenção da consistência e simplicidade da interface.",
          "Algumas informações visuais e identificadores foram adaptados para preservar a confidencialidade do projeto.",
        ],
      },
    ],
  },
  case4: {
    slug: "case4",
    title: "Otimização do Fluxo de Candidatura",
    summary:
      "Reestruturação do fluxo de demonstração de interesse, reduzindo candidaturas desalinhadas e melhorando a qualidade das conexões entre profissionais e empresas de tecnologia.",
    role: "Product Designer",
    platform: "Web - Desktop",
    scope: "Pesquisa -> Protótipo",
    year: "2023",
    hero: {
      src: "/images/portfolio/case4-thumb.jpg",
      alt: "Fluxo de otimizacao de candidatura",
      width: 1481,
      height: 941,
      caption: "Otimização do fluxo de candidatura",
    },
    sections: [
      {
        eyebrow: "— Contexto",
        title: "Um fluxo subutilizado, com impacto direto na conversão",
        body: [
          "A plataforma conectava profissionais de tecnologia a empresas por meio de um mecanismo próprio de candidatura chamado demonstração de interesse.",
          "Na prática, grande parte das demonstrações nunca chegava às empresas, candidatos não recebiam retorno e recrutadores se deparavam com candidatos fora do perfil esperado.",
          "A pergunta central que guiou o projeto foi: as demonstrações de interesse estão sendo bem aproveitadas?",
        ],
        media: [
          {
            src: "/images/portfolio/case4-before.jpg",
            alt: "Estado anterior do botao de interesse na vitrine",
            width: 1134,
            height: 435,
            caption:
              "Estado anterior - botão de interesse acessível diretamente na vitrine, sem exigir leitura dos detalhes da vaga",
          },
        ],
      },
      {
        eyebrow: "— Pesquisa",
        title: "Entendendo o problema antes de propor soluções",
        body: [
          "O ponto de partida foi estruturar o que já era conhecido, o que precisava ser investigado e o que era apenas suposição. Para isso, utilizei uma Matriz CSD como ferramenta de alinhamento antes de qualquer pesquisa de campo.",
          "Foram conduzidas entrevistas com 6 usuários ativos de diferentes áreas de tecnologia, com perfis aprovados na plataforma.",
        ],
        cards: [
          {
            title: "Feedback e Retorno",
            body: "Demonstrei interesse em várias vagas e não recebi retorno de nenhuma. Fiquei sem saber se alguém sequer abriu meu perfil.",
          },
          {
            title: "Comparação com outras plataformas",
            body: "Em outras plataformas eu pelo menos recebo uma confirmação de que a candidatura foi recebida. Aqui fico no escuro.",
          },
          {
            title: "Fluxo de autenticação",
            body: "Cliquei no botão, me mandaram pro cadastro. Fiz o cadastro, me mandaram pra home. Perdi a vaga que queria.",
          },
          {
            title: "Processo de cadastro",
            body: "O formulário pede muita coisa antes de você conseguir fazer qualquer coisa. Desisti antes de terminar.",
          },
        ],
        media: [
          {
            src: "/images/portfolio/case4-csd.jpg",
            alt: "Matriz CSD",
            width: 1134,
            height: 435,
            caption: "Matriz CSD - base para priorização dos temas investigados nas entrevistas",
          },
        ],
      },
      {
        eyebrow: "— Jornada de demonstração de interesse",
        title: "Do primeiro contato com a vaga ao pós-candidatura",
        body: [
          "Percorri cada etapa do fluxo como um candidato real, do primeiro contato com a vaga até o momento pós-candidatura. Esse exercício revelou atritos invisíveis nos dados quantitativos.",
          "Com os pontos de atrito mapeados, documentei o fluxo de navegação completo, incluindo variações por status de perfil, estados do usuário e caminhos possíveis até conclusão ou abandono.",
        ],
        media: [
          {
            src: "/images/portfolio/case4-journey.jpg",
            alt: "Jornada do candidato",
            width: 1585,
            height: 630,
            caption: "Jornada do candidato",
          },
          {
            src: "/images/portfolio/case4-current-flow.jpg",
            alt: "Fluxograma do estado atual",
            width: 1502,
            height: 665,
            caption: "Fluxograma do estado atual - caminhos possíveis e pontos críticos de abandono",
          },
        ],
      },
      {
        eyebrow: "— Geração de ideias",
        title: "Hipóteses antes da prototipagem",
        body: [
          "Com o mapeamento concluído, o time conduziu uma sessão de geração de ideias sem restrições de viabilidade técnica, explorando possíveis soluções para cada ponto de atrito identificado.",
          "As ideias foram refinadas por meio de uma estrutura de hipóteses, articulando o que acreditávamos, como verificaríamos, o que mediríamos e quando saberíamos que estávamos certos.",
        ],
        media: [
          {
            src: "/images/portfolio/case4-ideas.jpg",
            alt: "Geração de ideias",
            width: 1820,
            height: 549,
            caption: "Geração de ideias",
          },
          {
            src: "/images/portfolio/case4-validation.jpg",
            alt: "Validacao de ideias",
            width: 1409,
            height: 667,
            caption: "Validação de ideias",
          },
        ],
      },
      {
        eyebrow: "— Soluções",
        title: "Mudanças implementadas",
        body: [
          "Com o fluxo passando a direcionar candidatos para o login, a página foi revisada para ampliar a visibilidade do cadastro, melhorar o contraste e preservar a acessibilidade.",
          "Foram definidos quatro estados distintos para o botão na página de detalhe da vaga, de acordo com a situação do perfil do candidato.",
          "O botão foi removido da listagem, obrigando o candidato a acessar o detalhe antes de se candidatar.",
          "No painel dos recrutadores, foi adicionado um alternador entre candidatos recomendados e perfis que demonstraram interesse.",
        ],
        media: [
          {
            src: "/images/portfolio/case4-login.png",
            alt: "Revisao da pagina de login",
            width: 915,
            height: 662,
            caption:
              "Revisão da página de login - maior visibilidade do cadastro, contraste aprimorado e acessibilidade preservada",
          },
          {
            src: "/images/portfolio/case4-button-states.jpg",
            alt: "Quatro estados do botao de interesse",
            width: 1134,
            height: 435,
            caption: "Quatro estados do botão - cada situação com feedback claro",
          },
          {
            src: "/images/portfolio/case4-after.jpg",
            alt: "Estado posterior da vitrine de vagas",
            width: 1500,
            height: 743,
            caption:
              "Estado posterior - botão removido da vitrine, candidato direcionado ao detalhe antes de se candidatar",
          },
          {
            src: "/images/portfolio/case4-recruiter-panel.jpg",
            alt: "Painel de recrutadores",
            width: 2009,
            height: 583,
            caption:
              "Painel de recrutadores - alternador entre recomendados e interessados",
          },
        ],
      },
      {
        eyebrow: "— Impacto",
        title: "O que mudou após as implementações",
        quote: "Redução de 59,7% no total de candidaturas pós-implementação",
        body: [
          "A redução no volume total de candidaturas foi esperada e desejada: o objetivo era aumentar a qualidade, não o número. Recrutadores reportaram diminuição perceptível nas candidaturas desalinhadas com os requisitos das vagas.",
          "Esse projeto reforçou que volume alto de candidaturas não significa um fluxo saudável. Em recrutamento especializado, a qualidade da conexão entre candidato e vaga é mais valiosa do que a quantidade de interações registradas.",
          "Algumas informações visuais e identificadores foram adaptados para preservar a confidencialidade do projeto.",
        ],
      },
    ],
  },
};
