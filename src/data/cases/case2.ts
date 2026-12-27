import type { CaseStudy } from "./types";

export const case2: CaseStudy = {
  slug: "gestao-de-pricing",
  title: "**Gestão de Pricing e Margens** para uma Indústria Nacional de Grande Porte",
  phoneTitle: "**Painel Admin** para Gestão de Pricing e Margens",
  summary: "Estruturação de um painel administrativo voltado ao controle centralizado de políticas de preço, com foco em rastreabilidade, importação validada de dados e redução de dependência operacional de planilhas manuais.",
  meta: [
    {
      label: "PAPEL",
      value: "UX Designer",
    },
    {
      label: "PLATAFORMA",
      value: "Painel Pricing",
    },
    {
      label: "ESCOPO",
      value: "Pesquisa → Wireframe",
    },
    {
      label: "ANO",
      value: "2025",
    },
  ],
  result: {
    value: "Validado antes de construir",
    detail: "Pesquisa, fluxos e wireframes ganharam visibilidade e foram validados antes da alta fidelidade e do desenvolvimento.",
  },
  hero: {
    image: {
      src: "/images/portfolio/gestao-de-pricing-hero.png",
      alt: "Notebook em uma mesa escura com a tela de cadastro de usuários do painel: busca, filtros e tabela com status de cada pessoa.",
      width: 1536,
      height: 1024,
    },
    caption: "Centralizando operações críticas de pricing através de um painel focado em controle, rastreabilidade e gestão operacional.",
  },
  sections: [
    {
      blocks: [
        {
          type: "heading",
          text: "Pricing gerenciado à mão, com alto risco operacional",
        },
        {
          type: "text",
          text: `A operação de precificação era conduzida inteiramente por planilhas distribuídas entre equipes. Não havia fonte única de verdade: cada área mantinha sua própria versão dos dados, o que gerava divergências frequentes e dificultava qualquer forma de auditoria.

A situação se agravava pelo fator tempo. Com produtos de alta rotatividade e validade reduzida, qualquer atraso na atualização de preços se traduzia em impacto direto sobre a operação comercial. O volume de validações manuais e trocas por e-mail criava um ciclo de retrabalho constante, sem registro consolidado das alterações realizadas.`,
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/gestao-de-pricing-flow-current.png",
              alt: "Sete etapas em sequência: pesquisa de mercado, planilhas, validação manual, troca de e-mails, atualização manual e conferência individual, até o risco de inconsistência, em vermelho.",
              width: 892,
              height: 248,
            },
          ],
          caption: "Mapeamento do fluxo operacional atual e pontos de decisão críticos",
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "Quatro tensões que estruturaram o escopo do projeto",
        },
        {
          type: "text",
          text: "O projeto não se tratava apenas de criar um painel administrativo. O verdadeiro desafio estava em diagnosticar e traduzir um fluxo operacional fragmentado em uma experiência que fosse funcional, auditável e escalável.",
        },
        {
          type: "cards",
          variant: "numbered",
          items: [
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
              body: "Importações, validações e comunicações de atualização dependiam de ações manuais recorrentes, tornando o fluxo lento e vulnerável a falhas em qualquer etapa.",
            },
            {
              label: "04",
              title: "Regras regionais sem suporte estrutural",
              body: "As políticas de preço variavam por estado, canal e tipo de cliente. O sistema precisava acomodar essa variabilidade sem sacrificar controle, clareza ou rastreabilidade.",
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
          text: "Mapeando a operação antes de qualquer decisão de interface",
        },
        {
          type: "text",
          text: `O discovery começou longe do Figma. Conduzi entrevistas com stakeholders de pricing e operação para entender como o processo funcionava na prática — não como deveria funcionar, mas como de fato acontecia. Isso incluiu regras regionais, hierarquias de aprovação, dependências entre equipes e critérios de auditoria.

O objetivo era construir um modelo mental sólido do sistema antes de propor qualquer solução. Sem esse entendimento, o risco era alto de entregar uma interface tecnicamente funcional, mas operacionalmente inadequada.`,
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/gestao-de-pricing-flow-platform.png",
              alt: "Seis etapas em sequência: painel centralizado, importação validada, controle operacional, auditoria simplificada e gestão centralizada, até logs e rastreabilidade, em verde.",
              width: 891,
              height: 250,
            },
          ],
          caption: "Fluxos operacionais desenvolvidos para reduzir ambiguidades e organizar decisões críticas",
        },
        {
          type: "text",
          text: `**O painel era uma ferramenta de decisão, não só de registro.** Alterações de preço tinham impacto direto na operação comercial. A interface precisava transmitir controle e segurança, não apenas apresentar dados.

**A lógica operacional já existia, mas estava invisível.** O time de pricing havia desenvolvido regras e convenções ao longo do tempo. O desafio era tornar esse conhecimento tácito legível dentro de uma interface estruturada.

**Velocidade e precisão eram igualmente críticas.** A combinação de alta rotatividade e validade curta dos produtos deixava pouca margem para processos lentos. O sistema precisava ser rápido de operar e difícil de errar.`,
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "Fluxogramas como instrumento de alinhamento técnico",
        },
        {
          type: "text",
          text: `Com base no que foi aprendido nas entrevistas, desenvolvi fluxogramas detalhados para cada módulo do sistema. Esse trabalho antecedeu qualquer decisão visual, o objetivo era transformar as regras operacionais em lógica navegável antes de pensar em telas.

Os fluxos foram apresentados ao time de produto e desenvolvimento como base para discussão e validação. Ambiguidades que surgiriam tarde no processo foram eliminadas nessa etapa.`,
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/gestao-de-pricing-flowcharts.png",
              alt: "Cinco fluxogramas que separam as ações do usuário das respostas do sistema, com pontos de decisão e caminhos de retorno.",
              width: 958,
              height: 906,
            },
          ],
          caption: "Mapeamento dos principais fluxos operacionais da plataforma, incluindo cadastro de usuários, primeiro acesso, importação de tabelas, histórico de leituras, gestão de perfis e estados de erro e validação.",
          radius: 18,
          tone: "sand",
        },
        {
          type: "text",
          text: "O mapeamento revelou dependências não documentadas, validações ausentes na especificação original e cenários de exceção com impacto direto na experiência do operador. Essas descobertas influenciaram diretamente a arquitetura das telas que vieram a seguir.",
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "Wireframes como contrato entre design, produto e engenharia",
        },
        {
          type: "text",
          text: "Os wireframes foram desenvolvidos após os fluxos estarem validados. A prioridade era definir comportamento e hierarquia de informação, não aparência. Cada tela foi construída para responder a uma pergunta operacional específica: o que o usuário precisa saber, o que ele precisa fazer, e o que acontece quando algo dá errado.",
        },
        {
          type: "subheading",
          text: "Quatro módulos, uma entrada sem ambiguidade",
          heavy: true,
        },
        {
          type: "text",
          text: "A tela de entrada foi projetada para eliminar fricção de navegação. Cada card representa um módulo do sistema com descrição funcional clara e chamada para ação direta, permitindo que o operador chegue ao seu destino em um único clique a partir do login.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/gestao-de-pricing-dashboard.png",
              alt: "Tela de boas-vindas com quatro atalhos: cadastrar usuários, planilha de preço, histórico de leitura e cadastrar empresa.",
              width: 1440,
              height: 772,
            },
          ],
          caption: "Wireframe — Dashboard inicial com os 4 cards de navegação",
          size: "compact",
          radius: 18,
          shadow: true,
        },
        {
          type: "subheading",
          text: "Importação em lote com controle granular de erros",
          heavy: true,
        },
        {
          type: "text",
          text: "O cadastro de usuários foi estruturado para suportar tanto importação via planilha quanto visualização e edição da base existente. O sistema valida o arquivo antes de processar qualquer dado, retornando erros linha a linha e permitindo ao operador decidir entre corrigir ou prosseguir com as linhas válidas.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/gestao-de-pricing-import-modal.png",
              alt: "Janela com duas áreas para arrastar arquivos, uma para a planilha de preços e outra para a de códigos de barras, cada uma com modelo para baixar.",
              width: 1440,
              height: 851,
            },
          ],
          caption: "Wireframe — Modal de importação com drag & drop e estados de feedback",
          size: "compact",
          radius: 18,
          shadow: true,
        },
        {
          type: "subheading",
          text: "Histórico de importações com rastreabilidade por arquivo",
          heavy: true,
        },
        {
          type: "text",
          text: `A seção de planilha de preço centraliza todas as importações realizadas, com metadados de cada operação: arquivo, responsável, estado, canal e quantidade de produtos processados. Estados de erro, processamento e conclusão são diferenciados visualmente para facilitar o acompanhamento sem necessidade de abrir cada registro.

O histórico registra cada leitura realizada pelos vendedores, cruzando produto, cliente, usuário, margem e markup em uma tabela densa e filtrável. O operador pode buscar por período, CD, cliente ou cargo, com suporte a exportação da base completa ou do resultado filtrado.`,
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/gestao-de-pricing-history.png",
              alt: "Tabela de leituras com data, usuário, cliente, estado, margem e markup, e filtros por cargo, data, CD e cliente no topo.",
              width: 1440,
              height: 851,
            },
          ],
          caption: "Wireframe — Histórico de leitura com tabela completa e filtros avançados",
          size: "compact",
          radius: 18,
          shadow: true,
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "Do caos de planilhas a uma operação com controle real",
        },
        {
          type: "text",
          text: `O projeto substituiu um conjunto de processos paralelos e não rastreáveis por um sistema centralizado com responsabilidades claras por ação. A operação de pricing ganhou previsibilidade — não apenas no resultado, mas na forma como cada etapa do processo podia ser acompanhada e auditada.

— Eliminação de versões conflitantes de dados por meio de uma base única de importação validada
— Rastreabilidade por ação: cada alteração passou a registrar usuário, horário e status da operação
— Redução de retrabalho com feedback de validação automático no momento da importação
— Auditorias internas viabilizadas com histórico centralizado e filtrável por múltiplos critérios
— Maior segurança para o time de pricing ao executar operações críticas dentro de uma plataforma estruturada.`,
        },
        {
          type: "divider",
        },
        {
          type: "text",
          text: "O que esse projeto deixou claro é que complexidade operacional raramente aparece nos briefings. Ela emerge nas entrevistas, nos fluxogramas e nas inconsistências entre o que foi documentado e o que de fato acontece. Trabalhar com essa camada antes de abrir o Figma foi o que tornou as decisões de interface mais defensáveis — e o produto final, mais útil.",
        },
        {
          type: "disclaimer",
          text: "Algumas informações visuais e identificadores foram adaptados para preservar a confidencialidade do projeto.",
        },
      ],
    },
  ],
};
