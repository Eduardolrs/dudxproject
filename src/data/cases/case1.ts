import type { CaseStudy } from "./types";

export const case1: CaseStudy = {
  slug: "planejamento-diario",
  title: "**Planejamento** Diário de Performance",
  summary: "Integrando definição de metas diárias ao fluxo operacional de uma plataforma mobile de vendas para o setor de bebidas.",
  meta: [
    {
      label: "PAPEL",
      value: "Product Designer",
    },
    {
      label: "PLATAFORMA",
      value: "Aplicativo vendas",
    },
    {
      label: "ESCOPO",
      value: "Pesquisa → Protótipo",
    },
    {
      label: "ANO",
      value: "2025",
    },
  ],
  result: {
    value: "Adesão total",
    detail: "O planejamento saiu do formulário externo e passou a fazer parte do aplicativo usado todos os dias, com mais controle e acompanhamento pela gestão.",
  },
  hero: {
    prototype: "https://embed.figma.com/proto/MmZYrWgXBCnDkI7MyNgrlJ/03--Copy---Copy-?node-id=2132-3728&viewport=459%2C72%2C0.33&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2132%3A3728&page-id=2132%3A3112&embed-host=share",
    caption: "Plataforma mobile de vendas - fluxo de planejamento diário",
  },
  sections: [
    {
      blocks: [
        {
          type: "heading",
          text: "Um processo importante, mas desconectado da rotina digital",
        },
        {
          type: "text",
          text: "Antes de iniciar a rotina de vendas, vendedores precisavam acessar um formulário externo para registrar metas relacionadas a indicadores de desempenho do dia. As informações eram utilizadas pela operação para acompanhamento de performance e análise dos resultados.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/planejamento-diario-form.png",
              alt: "Formulário online com perguntas sobre centro de distribuição, matrícula e planejamento, fora do aplicativo de vendas.",
              width: 518,
              height: 364,
            },
          ],
          caption: "Formulário externo",
          size: "compact",
          radius: 18,
          shadow: true,
        },
        {
          type: "text",
          text: `Apesar da importância do processo, o fluxo possuía limitações importantes:
— O preenchimento acontecia fora do aplicativo principal;
— Não existia acompanhamento integrado das metas;
— Supervisores e gestores não possuíam um fluxo estruturado dentro da plataforma;
— O processo adicionava atrito logo no início da jornada operacional do vendedor.`,
        },
        {
          type: "quote",
          text: "O desafio não era apenas digitalizar um formulário existente, mas transformar uma tarefa operacional paralela em parte natural do fluxo diário de trabalho.",
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "Entendendo o processo e os perfis envolvidos",
        },
        {
          type: "text",
          text: `O primeiro passo foi analisar a estrutura do formulário utilizado anteriormente para entender como as metas eram registradas e quais regras precisariam ser consideradas dentro da experiência mobile.

Além do preenchimento realizado pelos vendedores, o fluxo também precisava contemplar supervisores e gerentes, cada um com necessidades diferentes dentro da rotina operacional.`,
        },
        {
          type: "figureRow",
          figures: [
            {
              images: [
                {
                  src: "/images/portfolio/planejamento-diario-flow.png",
                  alt: "Do início do dia, todos passam pelo formulário externo. O fluxo se divide entre vendedor, supervisor e gestor e termina no início das visitas.",
                  width: 1917,
                  height: 1389,
                },
              ],
              caption: "Estrutura do fluxo atual e ramificação por perfil de usuário",
            },
            {
              images: [
                {
                  src: "/images/portfolio/planejamento-diario-profiles.png",
                  alt: "Vendedor acompanha metas e rota, supervisor acompanha metas e equipe, e gestor acompanha metas gerais.",
                  width: 2594,
                  height: 1137,
                },
              ],
              caption: "Perfis de usuário e suas necessidades específicas dentro da plataforma",
            },
          ],
        },
        {
          type: "text",
          text: `Durante esse mapeamento, alguns requisitos tiveram impacto direto na construção da experiência:
— Permitir metas acima da quantidade prevista de clientes;
— Possibilitar não responder o formulário, desde que houvesse justificativa;
— Exibir indicadores específicos apenas para vendedores;
— Adaptar o fluxo para diferentes perfis dentro dos aplicativos.

Ao mesmo tempo, era necessário **garantir que o processo permanecesse rápido e simples**, já que acontecia antes do início das visitas comerciais.`,
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "Quatro pontos que direcionaram as decisões do projeto",
        },
        {
          type: "cards",
          variant: "numbered",
          items: [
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
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "Definindo a experiência",
        },
        {
          type: "text",
          text: `Com os requisitos estruturados, comecei a explorar como a funcionalidade poderia existir dentro do ecossistema atual do aplicativo sem parecer um fluxo isolado da experiência principal.

Para isso, foi realizado um benchmark interno focado em identificar padrões já utilizados dentro do produto, garantindo maior consistência visual e comportamental entre a nova funcionalidade e o restante da plataforma.

A análise ajudou a identificar:
— Componentes reutilizáveis;
— Estruturas de navegação existentes;
— Padrões visuais já consolidados;
— Comportamentos recorrentes dentro do app.

A partir disso, foram desenvolvidos fluxos e wireframes de baixa fidelidade **para validar hierarquia das informações, estrutura das telas e comportamento do fluxo** antes da construção do protótipo final.`,
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/planejamento-diario-sketches.png",
              alt: "Três telas à mão, em sequência: informar quantidade de clientes, escolher indicadores e definir o compromisso de cada um.",
              width: 700,
              height: 379,
            },
          ],
          caption: "Esboços iniciais em papel - Exploração livre de estrutura",
          size: "compact",
          radius: 18,
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/planejamento-diario-wireframe.png",
              alt: "Cinco telas em cinza: preenchimento das metas em duas etapas de rolagem, confirmação do planejamento, justificativa e confirmação da justificativa.",
              width: 2963,
              height: 1236,
            },
          ],
          caption: "Wireframe de baixa fidelidade - Validação de hierarquia",
          radius: 18,
        },
        {
          type: "text",
          text: `As primeiras explorações focaram principalmente em reduzir esforço de preenchimento e tornar os indicadores mais rápidos de visualizar durante o início da rotina operacional.

Ao longo das validações, as telas foram refinadas para melhorar:
— Leitura das metas;
— Hierarquia das informações;
— Visibilidade do progresso;
— Clareza dos estados de erro e exceção.

Além dos caminhos principais, o protótipo também contemplou cenários alternativos, como justificativas de não preenchimento e diferenças entre os aplicativos de vendas e gestão.`,
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "Uma experiência integrada ao fluxo operacional",
        },
        {
          type: "text",
          text: "A solução integrou o planejamento diário diretamente ao fluxo operacional dos aplicativos, permitindo que metas fossem definidas e acompanhadas sem necessidade de ferramentas externas.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/planejamento-diario-prototype-1.png",
              alt: "Quatro telas do aplicativo: metas do dia com resumo de clientes, compromisso por indicador, planejamento concluído e lista para escolher seis indicadores.",
              width: 3396,
              height: 1622,
            },
          ],
          caption: "Protótipo de alta fidelidade",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/planejamento-diario-prototype-2.png",
              alt: "Quatro telas do aplicativo: seis indicadores selecionados, justificativa por motivo pronto, justificativa em texto livre e confirmação do registro.",
              width: 3396,
              height: 1622,
            },
          ],
          caption: "Protótipo de alta fidelidade",
        },
        {
          type: "text",
          text: `O novo fluxo passou a:
— Centralizar o preenchimento dentro do app;
— Facilitar acompanhamento das metas ao longo do dia;
— Estruturar o processo para diferentes perfis;
— Melhorar consolidação das informações operacionais;
— Tornar o ritual diário mais integrado à experiência principal.

O resultado foi uma experiência mais conectada à rotina operacional dos usuários, reduzindo a fragmentação do processo e aproximando acompanhamento e execução dentro do mesmo ecossistema.`,
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "O que ficou desse projeto",
        },
        {
          type: "quote",
          text: "Mais do que transformar um formulário em interface mobile, o desafio esteve em integrar comportamento, contexto operacional e regras de negócio dentro de uma experiência rápida e compatível com a rotina dos usuários.",
        },
        {
          type: "text",
          text: `Esse projeto reforçou como funcionalidades aparentemente simples podem gerar impacto significativo quando fazem parte de fluxos operacionais recorrentes. O resultado foi uma experiência mais conectada à rotina dos usuários, reduzindo a fragmentação do processo e aproximando acompanhamento e execução dentro do mesmo ecossistema.

Também foi um exercício importante de equilíbrio entre simplicidade de uso, necessidades operacionais e consistência dentro de um ecossistema já existente.`,
        },
        {
          type: "disclaimer",
          text: "Algumas informações visuais e identificadores foram adaptados para preservar a confidencialidade do projeto.",
        },
      ],
    },
  ],
};
