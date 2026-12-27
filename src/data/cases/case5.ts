import type { CaseStudy, Figure } from "./types";

const screen = (
  name: string,
  height: number,
  alt: string,
  caption: string,
  width = 714,
): { type: "figure" } & Figure => ({
  type: "figure",
  images: [
    {
      src: `/images/portfolio/migracao-de-ano-letivo-${name}.png`,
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
    // Quando o protótipo estiver pronto, troque "pending" pelo link de
    // incorporação do Figma (https://embed.figma.com/proto/...).
    prototype: "pending",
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
          text: `Comecei por entrevistas semiestruturadas com pessoas do atendimento, da coordenação e do acompanhamento das escolas, inclusive na rede pública. Organizei a conversa em cinco momentos: preparar, entender, configurar, migrar e validar.

Também analisei os chamados de suporte do primeiro semestre e mapeei a jornada do gestor. O retrato foi consistente: **um processo visto como complexo, com cliques demais e pouca clareza sobre o que estava acontecendo.**

O projeto também passou por testes de usabilidade com gestores escolares, técnicos e consultores educacionais.`,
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
        screen("ativar", 284, "Cartão É hora de ativar o novo ano letivo, com a confirmação de ciência marcada e o botão Ativar novo ano letivo liberado.", "Ativação do novo ano letivo, com confirmação de ciência"),
        { type: "divider" },
        { type: "subheading", text: "Uma etapa educacional por vez" },
        {
          type: "text",
          text: "A migração de estudantes foi dividida por etapa educacional. Cada uma mostra o total de turmas e estudantes e o próprio status, então a escola escolhe por onde começar e acompanha o que falta.",
        },
        screen("etapas", 336, "Três passos à esquerda e a lista de etapas educacionais, da Educação infantil ao Extracurricular, todas com o status A fazer.", "Etapas educacionais com quantidades e status"),
        { type: "divider" },
        { type: "subheading", text: "Organizar as turmas dentro do próprio fluxo" },
        {
          type: "text",
          text: "Antes, quando uma turma se dividia, todos os estudantes iam para uma só e eram separados depois, à mão. Agora dá para abrir a turma, escolher quem segue, definir o destino e **criar uma turma nova sem sair da migração**. Quem ainda não tem destino pode ficar sem turma e ser organizado depois.",
        },
        screen("estudantes", 574, "Lista de turmas com campo de destino. A primeira está aberta e mostra os estudantes selecionados, com o botão Criar turma acima.", "Seleção de estudantes e turma de destino"),
        screen("criar-turma", 557, "Janela Criar turma sobre a lista, com os campos nome e etapa mais ano escolar.", "Criação de turma sem sair do fluxo"),
        { type: "divider" },
        { type: "subheading", text: "Conferir antes de seguir" },
        {
          type: "text",
          text: "Ao terminar os estudantes, um resumo mostra quantos já estão em turmas, quantas turmas foram organizadas e quem ficou sem turma, com a indicação de como encontrar essas pessoas. A pendência aparece na hora, e não no meio do ano.",
        },
        screen("resumo", 318, "Resumo com três números: estudantes sem turma em vermelho, turmas organizadas e estudantes já em turmas em verde.", "Resumo da migração de estudantes"),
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
        screen("conclusao", 579, "Tela final do painel com a mensagem Pronto! Sua escola está pronta para 2027.", "Confirmação de que a escola está pronta para o novo ano", 1012),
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
