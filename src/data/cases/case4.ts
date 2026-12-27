import type { CaseStudy } from "./types";

export const case4: CaseStudy = {
  slug: "fluxo-de-candidatura",
  title: "Otimização do **Fluxo de Candidatura**",
  summary: "Reestruturação do fluxo de demonstração de interesse, reduzindo candidaturas desalinhadas e melhorando a qualidade das conexões entre profissionais e empresas de tecnologia.",
  meta: [
    {
      label: "PAPEL",
      value: "Product Designer",
    },
    {
      label: "PLATAFORMA",
      value: "Web - Desktop",
    },
    {
      label: "ESCOPO",
      value: "Pesquisa → Protótipo",
    },
    {
      label: "ANO",
      value: "2023",
    },
  ],
  result: {
    value: "−59,7% de candidaturas",
    detail: "A queda era o objetivo: menos volume e mais qualidade. Recrutadores notaram menos candidaturas desalinhadas com as vagas.",
  },
  hero: {
    image: {
      src: "/images/portfolio/fluxo-de-candidatura-thumb.jpg",
      alt: "Notebook com o mapa da jornada do candidato na tela: etapas em colunas, com pontos de contato, ações, objetivos e variação de emoções em linhas.",
      width: 1481,
      height: 941,
    },
    caption: "Jornada do candidato - do primeiro contato com a vaga ao pós-candidatura",
  },
  sections: [
    {
      blocks: [
        {
          type: "heading",
          text: "Um fluxo subutilizado, com impacto direto na conversão",
        },
        {
          type: "text",
          text: `A plataforma conectava profissionais de tecnologia a empresas por meio de um mecanismo próprio de candidatura, chamado internamente de demonstração de interesse. O modelo propunha que candidatos sinalizassem interesse em vagas específicas, e as empresas acessariam esses perfis de forma ativa.

Na prática, o fluxo apresentava problemas críticos: grande parte das demonstrações nunca chegava às empresas, os candidatos não recebiam retorno sobre suas candidaturas, e os recrutadores se deparavam com candidatos fora do perfil esperado para as vagas.

A pergunta central que guiou o projeto foi: **as demonstrações de interesse estão sendo bem aproveitadas?**`,
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/fluxo-de-candidatura-before-1.jpg",
              alt: "Cartão de vaga na lista com o botão Criar perfil para demonstrar interesse ao lado de Ver detalhes.",
              width: 1134,
              height: 435,
            },
            {
              src: "/images/portfolio/fluxo-de-candidatura-before-2.jpg",
              alt: "O mesmo cartão com o botão Tenho interesse, que permitia se candidatar sem abrir a vaga.",
              width: 1134,
              height: 435,
            },
          ],
          caption: "Estado anterior - botão de interesse acessível diretamente na vitrine, sem exigir leitura dos detalhes da vaga",
        },
      ],
    },
    {
      blocks: [
        {
          type: "heading",
          text: "Entendendo o problema antes de propor soluções",
        },
        {
          type: "text",
          text: "O ponto de partida foi estruturar o que já era conhecido, o que precisava ser investigado e o que era apenas suposição. Para isso, utilizei uma Matriz CSD (Certezas, Suposições e Dúvidas) como ferramenta de alinhamento antes de qualquer pesquisa de campo.",
        },
        {
          type: "subheading",
          text: "Matriz CSD",
        },
        {
          type: "matrix",
          columns: [
            {
              title: "Certezas",
              items: [
                "Todo candidato espera algum retorno ao demonstrar interesse em uma vaga",
                "A maioria dos profissionais conhece a plataforma por vagas no LinkedIn",
                "Após o cadastro, o esforço para demonstrar interesse é quase nulo",
                "Alguns profissionais desconfiam da legitimidade da plataforma",
              ],
            },
            {
              title: "Suposições",
              items: [
                "O usuário espera saber que seu perfil foi visto pela empresa",
                "Há candidatos demonstrando interesse em lote sem ler os requisitos",
                "A insatisfação é amplificada pela expectativa criada no cadastro",
                "Vagas em páginas tech reforçam a ideia de candidatura tradicional",
              ],
            },
            {
              title: "Dúvidas",
              items: [
                "Os candidatos sabem que o processo seletivo começa ao demonstrar interesse?",
                "Os recrutadores visualizam as demonstrações de interesse?",
                "A falta de retorno é mais frustrante aqui do que em outras plataformas?",
                "Os profissionais preferem vagas que buscam ativamente seu perfil?",
              ],
            },
          ],
        },
        {
          type: "note",
          text: "Matriz CSD - base para priorização dos temas investigados nas entrevistas",
        },
        {
          type: "divider",
        },
        {
          type: "subheading",
          text: "Entrevistas semiestruturadas",
        },
        {
          type: "text",
          text: "Foram conduzidas entrevistas com 6 usuários ativos de diferentes áreas de tecnologia, backend, frontend, dados e produto, com perfis aprovados na plataforma. O roteiro explorou desde a origem do conhecimento da plataforma até as expectativas e frustrações ao longo do fluxo.",
        },
        {
          type: "cards",
          variant: "solid",
          items: [
            {
              title: "Feedback e Retorno",
              body: "\"Demonstrei interesse em várias vagas e não recebi retorno de nenhuma. Fiquei sem saber se alguém sequer abriu meu perfil.\"",
            },
            {
              title: "Comparação com outras plataformas",
              body: "\"Em outras plataformas eu pelo menos recebo uma confirmação de que a candidatura foi recebida. Aqui fico no escuro.\"",
            },
            {
              title: "Fluxo de autenticação",
              body: "\"Cliquei no botão, me mandaram pro cadastro. Fiz o cadastro, me mandaram pra home. Perdi a vaga que queria.\"",
            },
            {
              title: "Processo de cadastro",
              body: "\"O formulário pede muita coisa antes de você conseguir fazer qualquer coisa. Desisti antes de terminar.\"",
            },
          ],
        },
        {
          type: "divider",
        },
        {
          type: "subheading",
          text: "Jornada de demonstração de interesse",
        },
        {
          type: "text",
          text: "Para além das entrevistas, percorri cada etapa do fluxo como um candidato real, do primeiro contato com a vaga até o momento pós-candidatura. Esse exercício revelou atritos invisíveis nos dados quantitativos e tornou tangíveis os pontos de abandono.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/fluxo-de-candidatura-journey.jpg",
              alt: "Mapa com 17 etapas. A linha de emoção começa alta, cai no meio do percurso e volta a subir nas etapas finais.",
              width: 1585,
              height: 630,
            },
          ],
          caption: "Jornada do candidato",
        },
        {
          type: "divider",
        },
        {
          type: "subheading",
          text: "Fluxograma do estado atual",
        },
        {
          type: "text",
          text: "Com os pontos de atrito mapeados, documentei o fluxo de navegação completo, incluindo variações por status de perfil, estados do usuário (logado ou não) e os caminhos possíveis até a conclusão ou abandono da candidatura.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/fluxo-de-candidatura-current-flow.jpg",
              alt: "Fluxograma com muitas decisões e desvios entre login, cadastro e aprovação do perfil, e três saídas diferentes ao longo do caminho.",
              width: 1502,
              height: 665,
            },
          ],
          caption: "Fluxograma do estado atual - caminhos possíveis e pontos críticos de abandono",
        },
        {
          type: "divider",
        },
        {
          type: "subheading",
          text: "Geração de ideias",
        },
        {
          type: "text",
          text: "Com o mapeamento concluído, o time conduziu uma sessão de geração de ideias sem restrições de viabilidade técnica, explorando possíveis soluções para cada ponto de atrito identificado.",
        },
        {
          type: "cards",
          variant: "outline",
          items: [
            {
              body: "Ao tentar demonstrar interesse, direcionar para login ao invés de cadastro",
            },
            {
              body: "Após o login, devolver o candidato à página da vaga que originou o fluxo",
            },
            {
              body: "Remover o botão de interesse da vitrine, mantê-lo apenas no detalhe da vaga",
            },
            {
              body: "Bloquear candidatura de perfis com status incompleto ou início de carreira",
            },
            {
              body: "Adicionar validação de match de competências antes da candidatura",
            },
            {
              body: "Comunicar o status da demonstração de interesse ao candidato em tempo real",
            },
          ],
        },
        {
          type: "divider",
        },
        {
          type: "subheading",
          text: "Estresse das ideias via estrutura de hipóteses",
        },
        {
          type: "text",
          text: "As ideias foram refinadas por meio de uma estrutura de hipóteses, forçando cada uma a ser articulada com clareza antes de qualquer prototipagem. O modelo seguia quatro dimensões: o que acreditamos, como vamos verificar, o que vamos medir e quando saberemos que estamos certos.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/fluxo-de-candidatura-hypotheses.jpg",
              alt: "Quadro com uma ideia por coluna. As linhas registram o que acreditamos, como verificar, o que medir e quando estaremos certos.",
              width: 1820,
              height: 549,
            },
          ],
          caption: "Validação de ideias",
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "Mudanças implementadas",
        },
        {
          type: "subheading",
          text: "Melhorias na página de login",
        },
        {
          type: "text",
          text: "Com o fluxo passando a direcionar candidatos para o login, a página foi revisada para ampliar a visibilidade do cadastro, melhorar o contraste de textos e botões, e preservar a acessibilidade.",
        },
        {
          type: "figure",
          compare: true,
          images: [
            {
              src: "/images/portfolio/fluxo-de-candidatura-login-antes.jpg",
              alt: "Antes: textos em cinza-claro, botão Entrar de baixo contraste e link de cadastro quase invisível, fora do cartão.",
              width: 596,
              height: 667,
            },
            {
              src: "/images/portfolio/fluxo-de-candidatura-login-depois.jpg",
              alt: "Depois: textos escuros, botão Entrar azul-escuro e a opção Cadastrar grátis em destaque, dentro do cartão.",
              width: 596,
              height: 667,
            },
          ],
          caption: "Revisão da página de login - maior visibilidade do cadastro, contraste aprimorado e acessibilidade preservada",
        },
        {
          type: "divider",
        },
        {
          type: "subheading",
          text: "Novos estados do botão de interesse",
        },
        {
          type: "text",
          text: "Foram definidos quatro estados distintos para o botão na página de detalhe da vaga, de acordo com a situação do perfil do candidato. A ausência de feedback foi substituída por comunicação clara e orientação para o próximo passo.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/fluxo-de-candidatura-button-states.png",
              alt: "Quatro versões do botão: ativo, interesse já enviado, convite para tornar o perfil visível e bloqueado, com a explicação do motivo ao lado.",
              width: 915,
              height: 662,
            },
          ],
          caption: "Quatro estados do botão - cada situação com feedback claro e orientação para o próximo passo",
        },
        {
          type: "divider",
        },
        {
          type: "subheading",
          text: "Remoção do botão da vitrine de vagas",
        },
        {
          type: "text",
          text: "O botão foi removido da listagem, obrigando o candidato a acessar o detalhe antes de se candidatar. A mudança foi baseada em dados que confirmavam o comportamento de candidatura em lote sem leitura dos requisitos.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/fluxo-de-candidatura-after.jpg",
              alt: "Cartão de vaga na lista apenas com o botão Ver detalhes.",
              width: 1134,
              height: 435,
            },
          ],
          caption: "Estado posterior - botão de interesse removido da vitrine, candidato direcionado ao detalhe antes de se candidatar",
        },
        {
          type: "subheading",
          text: "Demonstrações de interesse no painel dos recrutadores",
        },
        {
          type: "text",
          text: "Foi adicionado um alternador no painel interno de gestão de vagas, permitindo que recrutadores alternassem entre candidatos recomendados e perfis que demonstraram interesse. Após feedback, o termo \"candidaturas\" foi substituído por \"interessados\", eliminando a ambiguidade sobre o estágio do candidato no processo.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/fluxo-de-candidatura-recruiter-panel.jpg",
              alt: "Antes, uma lista única de recomendados. Depois, duas abas separam recomendados e candidaturas, e uma medalha identifica quem foi recomendado.",
              width: 1500,
              height: 743,
            },
          ],
          caption: "Painel de recrutadores - alternador entre recomendados e interessados, com renomeação para eliminar ambiguidade sobre o estágio do candidato",
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "O que mudou após as implementações",
        },
        {
          type: "text",
          text: "**Redução de 59,7% no total de candidaturas pós-implementação**",
        },
        {
          type: "text",
          text: "O acompanhamento pós-implementação revelou resultados expressivos. A redução no volume total de candidaturas foi esperada e desejada, o objetivo era aumentar a qualidade, não o número. Os recrutadores reportaram uma diminuição perceptível nas candidaturas desalinhadas com os requisitos das vagas.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/fluxo-de-candidatura-results.jpg",
              alt: "Gráfico de linha de agosto de 2022 a julho de 2023. O volume tem pico em janeiro, cai até abril e se mantém baixo nos meses seguintes.",
              width: 2009,
              height: 583,
            },
          ],
          caption: "Queda no volume de demonstrações de interesse após as implementações - candidaturas com maior qualidade e alinhamento",
          radius: 4,
          shadow: true,
        },
        {
          type: "text",
          text: `Esse projeto reforçou um aprendizado importante: volume alto de candidaturas não significa um fluxo saudável. Em contextos de recrutamento especializado, a qualidade da conexão entre candidato e vaga é mais valiosa do que a quantidade de interações registradas.

Também foi um exercício de equilibrar interesses de dois lados distintos, candidatos que precisavam de mais clareza e feedback, e empresas que precisavam de candidaturas mais qualificadas, dentro de um mesmo fluxo.`,
        },
        {
          type: "disclaimer",
          text: "Algumas informações visuais e identificadores foram adaptados para preservar a confidencialidade do projeto.",
        },
      ],
    },
  ],
};
