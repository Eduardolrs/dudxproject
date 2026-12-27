import type { CaseStudy, Figure } from "./types";

const screen = (
  name: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
): { type: "figure" } & Figure => ({
  type: "figure",
  images: [
    {
      src: `/images/portfolio/migracao-de-ano-letivo-tela-${name}.png`,
      alt,
      width,
      height,
    },
  ],
  caption,
  radius: 8,
});

export const case5: CaseStudy = {
  slug: "migracao-de-ano-letivo",
  title: "**Migração** de Ano Letivo",
  summary: "Redesign da jornada em que escolas preparam turmas, estudantes e cursos para o novo ano em uma plataforma educacional.",
  meta: [
    { label: "PAPEL", value: "Product Designer" },
    { label: "PLATAFORMA", value: "Painel administrativo web" },
    { label: "ESCOPO", value: "Pesquisa → Produção" },
    { label: "ANO", value: "2026" },
  ],
  result: {
    value: "Em produção",
    detail: "Lançado em dezembro de 2026. Uma operação sem volta, que dependia de suporte, virou um fluxo guiado em três etapas.",
  },
  hero: {
    prototype: "https://embed.figma.com/proto/ldLz3V6EOdYp87jw4tCueh/Migra%C3%A7%C3%A3o?node-id=112-8656&viewport=1327%2C1352%2C0.22&scaling=scale-down&content-scaling=fixed&starting-point-node-id=112%3A5955&page-id=0%3A1&embed-host=share",
    prototypeHeight: 450,
    caption: "Painel administrativo - fluxo de migração de ano letivo",
  },
  sections: [
    {
      blocks: [
        { type: "heading", text: "Uma virada de ano que a escola não podia errar" },
        {
          type: "text",
          text: `A cada ano letivo, as escolas precisam preparar a plataforma para o próximo ciclo: ativar o novo ano, criar as turmas, levar os estudantes e decidir o que fazer com os cursos.

Esse fluxo existia desde 2024, mas acumulava problemas. Muitas escolas esperavam que tudo fosse automático e se surpreendiam ao descobrir que precisavam conduzir o processo. E havia um agravante: **ao ativar o novo ano, a escola perde o acesso aos materiais do ano atual, sem poder desfazer.**

Meu trabalho foi investigar o que travava essa jornada e redesenhar o fluxo, da pesquisa à interface.`,
        },
        {
          type: "quote",
          text: "Como ajudar gestores a entender o que vai mudar, decidir com clareza e concluir a migração com segurança?",
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", text: "Entendendo a migração antes de redesenhar as telas" },
        {
          type: "text",
          text: "A migração envolve contrato, turmas, estudantes, professores e cursos, com regras próprias para cada um. Antes de pensar em interface, conduzi a pesquisa para entender o processo inteiro: ouvi quem acompanha as escolas, li o que elas relatavam ao suporte e mapeei a jornada do gestor.",
        },
        {
          type: "stats",
          items: [
            {
              value: "5",
              label: "Pessoas entrevistadas",
              detail: "Atendimento, coordenação e acompanhamento das escolas",
            },
            {
              value: "127",
              label: "Chamados analisados",
              detail: "Central de relacionamento ao cliente, 1º semestre de 2026",
            },
            {
              value: "14",
              label: "Situações de risco",
              detail: "Bloqueios e pendências mapeados na jornada",
            },
          ],
        },
        { type: "subheading", text: "Entrevistas semiestruturadas" },
        {
          type: "text",
          text: `Foram quatro conversas, com cinco pessoas que lidam com a migração no dia a dia, inclusive na rede pública. Organizei o roteiro em cinco momentos: preparar, entender, configurar, migrar e validar.

O que mais se repetiu:
— A escola depende de alguém para saber que precisa migrar;
— Existe a expectativa de que tudo seja levado automaticamente;
— As turmas do próximo ano nem sempre estão definidas na hora de migrar;
— O processo é visto como complexo, com cliques demais e pouca clareza.`,
        },
        { type: "subheading", text: "O que os chamados mostraram" },
        {
          type: "text",
          text: "Analisei 127 chamados da central de relacionamento ao cliente. Ao detalhar os casos pelos mesmos cinco momentos, percebi que **a maioria acontecia antes da migração em si**, nas fases de preparar e entender. A escola não travava só na tela: muitas vezes, nem sabia que precisava chegar até ela.",
        },
        { type: "divider" },
        { type: "subheading", text: "Jornada do gestor" },
        {
          type: "text",
          text: "Reuni entrevistas e chamados em uma jornada, com envolvidos, ações, decisões, dúvidas, dores, dependências e oportunidades de cada momento. Ela mostrou onde a escola perdia a confiança e virou a base para priorizar as melhorias.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/migracao-de-ano-letivo-jornada.png",
              alt: "Jornada em cinco momentos: preparar, entender, configurar, migrar e validar. Cada um traz objetivo, dúvidas, dores e oportunidades, da falta de aviso no início aos problemas descobertos só com o ano em andamento.",
              width: 2200,
              height: 1120,
            },
          ],
          caption: "Jornada do gestor - versão resumida do mapa completo",
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", text: "Das regras de negócio às dependências do fluxo" },
        {
          type: "text",
          text: `Parte das dificuldades não estava só na interface, mas nas regras por trás dela. Por isso, participei da revisão das regras de negócio da migração, levando para a discussão o que a pesquisa tinha mostrado.

Para apoiar essa conversa, montei uma tabela de dependências. Ela reúne 14 situações que atrapalham uma migração e responde, para cada uma: **isso impede a escola de seguir ou pode ficar pendente?** Também descreve como identificar o problema e o que fazer.`,
        },
        {
          type: "table",
          caption: "Recorte da tabela de dependências",
          columns: ["Status", "Situação", "Ação recomendada"],
          rows: [
            {
              status: "blocked",
              reason: "A escola não sabe que precisa migrar",
              action: "Comunicar a necessidade, o momento e os impactos",
            },
            {
              status: "pending",
              reason: "A escola não compreende o impacto da migração",
              action: "Explicar objetivo e consequências antes da execução",
            },
            {
              status: "pending",
              reason: "As turmas do próximo ano não estão definidas",
              action: "Permitir começar com a estrutura parcialmente definida",
            },
            {
              status: "pending",
              reason: "A turma de destino ainda não existe",
              action: "Permitir criar turmas durante o próprio fluxo",
            },
            {
              status: "pending",
              reason: "Estudantes permanecem sem turma",
              action: "Sinalizar quem está sem turma e orientar o vínculo",
            },
            {
              status: "blocked",
              reason: "A migração foi feita incorretamente",
              action: "Oferecer recuperação ou orientar o suporte necessário",
            },
          ],
        },
        {
          type: "text",
          text: "Essa separação orientou o desenho: o que era bloqueio precisava ser resolvido ou avisado antes, e o que era pendência não podia travar a escola, só ficar visível. A partir daí, desenhei as telas e o projeto passou por testes de usabilidade com gestores escolares, técnicos e consultores educacionais.",
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", text: "Quatro tensões que direcionaram o projeto" },
        {
          type: "cards",
          variant: "numbered",
          items: [
            {
              label: "01",
              title: "O vocabulário não era da escola",
              body: "“Ativar contrato” fazia sentido para o sistema, não para quem só queria começar o ano. Muitas escolas dependiam de alguém para dar esse passo.",
            },
            {
              label: "02",
              title: "Turmas não seguem uma linha reta",
              body: "Turmas se dividem, se juntam e surgem de um ano para o outro. O fluxo esperava uma correspondência direta entre origem e destino.",
            },
            {
              label: "03",
              title: "Cada etapa tem seu tempo",
              body: "Os anos iniciais podiam estar prontos enquanto os anos finais ainda se organizavam, mas a migração acontecia em bloco.",
            },
            {
              label: "04",
              title: "O erro aparecia tarde",
              body: "Sem uma conferência no fim, a escola só percebia o problema com as aulas em andamento, quando faltava um material ou um estudante na turma.",
            },
          ],
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", text: "Da tensão à decisão" },
        {
          type: "text",
          text: "Organizei a jornada em três passos sempre visíveis, **turmas, estudantes e cursos**, para que a escola soubesse onde estava e o que ainda faltava. Dentro deles, quatro decisões responderam ao que a pesquisa mostrou.",
        },
        { type: "subheading", text: "Dizer o que muda antes de mudar" },
        {
          type: "text",
          text: "“Ativar contrato” deu lugar a “Ativar novo ano letivo”. A consequência aparece antes do botão, em linguagem direta, e a ação só é liberada depois que a pessoa confirma que está ciente.",
        },
        screen("ativar", 1118, 627, "Ilustração de uma gestora com um livro, o título É hora de ativar o novo ano letivo, a confirmação de ciência marcada e o botão Ativar novo ano letivo liberado.", "Ativação do novo ano letivo, com confirmação de ciência"),
        { type: "divider" },
        { type: "subheading", text: "Uma etapa educacional por vez" },
        {
          type: "text",
          text: "A migração de estudantes foi dividida por etapa educacional. Cada uma mostra o total de turmas e estudantes e o próprio status, então a escola escolhe por onde começar e acompanha o que falta.",
        },
        screen("etapas", 1115, 759, "Três passos à esquerda, com Estudantes em andamento. À direita, Educação infantil, Ensino fundamental, Ensino médio e Extracurricular, cada etapa com total de turmas e estudantes e o status A fazer.", "Etapas educacionais com quantidades e status"),
        { type: "divider" },
        { type: "subheading", text: "Organizar as turmas dentro do próprio fluxo" },
        {
          type: "text",
          text: "Antes, quando uma turma se dividia, todos os estudantes iam para uma só e eram separados depois, à mão. Agora dá para abrir a turma, escolher quem segue, definir o destino e **criar uma turma nova sem sair da migração**. Quem ainda não tem destino pode ficar sem turma e ser organizado depois.",
        },
        screen("estudantes", 1121, 1419, "Lista de turmas do 1º e do 2º ano, cada uma com um campo de destino. A turma 1º Ano A está aberta, com oito estudantes selecionados, e o botão Criar turma aparece acima da lista.", "Seleção de estudantes e turma de destino"),
        screen("criar-turma-janela", 1504, 696, "Janela Criar turma aberta sobre a lista de turmas, com os campos nome e etapa mais ano escolar e os botões Cancelar e Criar turma.", "Criação de turma sem sair do fluxo"),
        { type: "divider" },
        { type: "subheading", text: "Conferir antes de seguir" },
        {
          type: "text",
          text: "Ao terminar os estudantes, um resumo mostra quantos já estão em turmas, quantas turmas foram organizadas e quem ficou sem turma, com a indicação de como encontrar essas pessoas. A pendência aparece na hora, e não no meio do ano.",
        },
        screen("resumo", 1115, 711, "Resumo da migração: 46 estudantes sem turma, em vermelho com alerta; 35 turmas organizadas e 213 estudantes já em turmas, em verde. Abaixo, uma dica de como encontrar quem está sem turma e o botão Configurar cursos.", "Resumo da migração de estudantes"),
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", text: "Um fluxo guiado, do aviso à confirmação" },
        {
          type: "text",
          text: `O novo fluxo passou a:
— Explicar o que muda antes da ação sem volta;
— Mostrar em que passo a escola está e o que falta;
— Permitir avançar por etapa educacional;
— Resolver divisões e novas turmas durante a migração;
— Sinalizar estudantes sem turma antes da conclusão.`,
        },
        screen("conclusao", 1115, 375, "Ilustração de uma gestora acenando atrás de uma mesa, com a mensagem Pronto! Sua escola está pronta para 2027 e o aviso de que os materiais do novo ano já podem ser acessados.", "Confirmação de que a escola está pronta para o novo ano"),
        {
          type: "text",
          text: "O fluxo foi lançado em dezembro de 2026 e ainda não há dados de uso. O próximo passo é medir a satisfação com a jornada completa, logo após a conclusão da migração.",
        },
      ],
    },
    {
      divider: true,
      blocks: [
        { type: "heading", text: "O que ficou desse projeto" },
        {
          type: "quote",
          text: "Migrar não era só mover dados. Era dar segurança para decidir, mesmo com informações incompletas.",
        },
        {
          type: "text",
          text: `A escola raramente tem todas as respostas quando a migração começa: a lista de estudantes muda, turmas surgem e cada coordenação trabalha no seu ritmo. Um bom fluxo precisava aceitar isso, em vez de exigir que tudo estivesse resolvido.

Também ficou claro como a linguagem pesa em uma ação sem volta. Trocar um termo do sistema por um da escola foi uma decisão de design tão importante quanto reorganizar as telas.`,
        },
        {
          type: "disclaimer",
          text: "Os dados exibidos nas telas são fictícios. Algumas informações foram adaptadas para preservar a confidencialidade do projeto.",
        },
      ],
    },
  ],
};
