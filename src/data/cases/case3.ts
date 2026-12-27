import type { CaseStudy } from "./types";

export const case3: CaseStudy = {
  slug: "vitrine-de-vagas",
  title: "Redesign da **Vitrine de Vagas**",
  summary: "Repensando a experiência de busca de vagas para ampliar a base ativa e aumentar a conversão de cadastros na plataforma.",
  meta: [
    {
      label: "PAPEL",
      value: "Product Designer",
    },
    {
      label: "PLATAFORMA",
      value: "Web - Desktop e Mobile",
    },
    {
      label: "ESCOPO",
      value: "Pesquisa → Redesign",
    },
    {
      label: "ANO",
      value: "2023",
    },
  ],
  result: {
    value: "Quase 2x mais cadastros",
    detail: "Os cadastros mensais passaram de cerca de 7,6 mil em julho para 14,8 mil em outubro de 2022.",
  },
  hero: {
    image: {
      src: "/images/portfolio/vitrine-de-vagas-thumb.jpg",
      alt: "Computador com a nova vitrine de vagas em destaque, cercado por outras telas do redesign, como detalhe da vaga e busca sem resultados.",
      width: 2800,
      height: 1885,
      position: "center bottom",
    },
    caption: "Redesign da vitrine de vagas - Desktop",
  },
  sections: [
    {
      blocks: [
        {
          type: "heading",
          text: "Um produto funcional, mas com potencial inexplorado",
        },
        {
          type: "text",
          text: `O marketplace é uma plataforma brasileira de recrutamento especializada em tecnologia que conecta empresas a profissionais da área desde 2015. Apesar da solidez do produto, a página de vitrine de vagas, porta de entrada para candidatos, apresentava uma série de pontos de atrito que limitavam a conversão de novos usuários.

O projeto teve como objetivo central redesenhar a experiência de navegação e busca de vagas, com foco em dois resultados: crescimento da base ativa e ampliação da base convidada. O impacto esperado era direto, aumentar a taxa de conversão na etapa de cadastro dos candidatos.`,
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "Os números revelavam onde o problema estava",
        },
        {
          type: "text",
          text: "Antes de partir para qualquer solução, os dados quantitativos já sinalizavam pontos críticos. A taxa de rejeição era o maior indicador de que algo precisava mudar, especialmente no mobile.",
        },
        {
          type: "stats",
          items: [
            {
              value: "7.335",
              label: "Acessos totais",
              detail: "10–17 de Maio · 41% de rejeição",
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
          type: "note",
          text: "* Rejeição: quando o usuário acessa a página, não interage e sai em um curto intervalo de tempo.",
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "Entendendo o comportamento real dos usuários",
        },
        {
          type: "text",
          text: "A investigação combinou análise heurística da plataforma existente, análise de dados via Hotjar (vídeos de navegação, mapas de clique e scroll) e benchmarking com plataformas concorrentes. O objetivo era compreender não apenas o que acontecia, mas o porquê.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/vitrine-de-vagas-hotjar.png",
              alt: "Telas da vitrine com anotações em notas adesivas, gravação do caminho do cursor e três mapas de calor, com a atenção concentrada no topo da página.",
              width: 2042,
              height: 1283,
            },
          ],
          caption: "Análise da plataforma, vídeos de navegação e mapas de calor (Hotjar)",
        },
        {
          type: "text",
          text: `Os dados apontaram um padrão de comportamento claro: a página é **escaneada, não lida**. Cabeçalhos grandes consumiam espaço valioso sem entregar informação. No mobile, a rolagem iniciava diretamente nos filtros, forçando o usuário a subir para ver o conteúdo. Tags de tecnologia eram os filtros mais utilizados, mas a estrutura não favorecia buscas combinadas.

**Cabeçalho desnecessariamente grande.** A parte superior concentrava toda a atenção, mas o conteúdo relevante só aparecia após muito scroll.

**Mobile com rolagem problemática.** No primeiro acesso, a rolagem ia direto ao filtro, o usuário precisava subir para ver qualquer vaga.

**Filtros insuficientes.** Faltavam senioridade, palavra-chave e tipo de vaga (remoto/presencial), opções muito demandadas.

**Cartões com inconsistências.** Alinhamentos irregulares no mobile e áreas que simulavam clique sem executar ação prejudicavam a confiança.`,
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "O estado da plataforma antes do redesign",
        },
        {
          type: "text",
          text: "A versão original da vitrine já tinha informações relevantes, mas a hierarquia visual não favorecia a tomada de decisão rápida. O cabeçalho de página ocupava grande parte do viewport, os filtros careciam de opções essenciais e os cartões de vaga não ofereciam contexto suficiente para o candidato qualificar a oportunidade sem abri-la.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/vitrine-de-vagas-previous-interface.jpg",
              alt: "Página em que o cabeçalho ocupa quase metade da tela e empurra as vagas para baixo. Os filtros se limitam a tecnologia, localização e faixa salarial.",
              width: 1000,
              height: 623,
            },
          ],
          caption: "Interface anterior - versão desktop da vitrine de vagas",
          radius: 18,
          rounded: true,
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "De wireframes a protótipos navegáveis",
        },
        {
          type: "text",
          text: "Com os problemas mapeados e as oportunidades definidas, o processo seguiu por wireframes de baixa fidelidade discutidos com o time, validação técnica e prototipagem em alta para desktop e mobile. As decisões principais foram organizadas em quatro frentes:",
        },
        {
          type: "cards",
          variant: "panel",
          items: [
            {
              label: "Geral",
              body: "Reduzir cabeçalho, reestruturar hierarquia de informação, sinalizar filtros ativos e adicionar indicador de vaga nova",
            },
            {
              label: "Mobile",
              body: "Reposicionar resultado abaixo dos filtros, explorar bottom sheets, organizar alinhamentos e revisar paginação",
            },
            {
              label: "Novos filtros",
              body: "Incluir nível de experiência (senioridade), palavra-chave e tipo de vaga (remoto/presencial)",
            },
            {
              label: "Ordenação",
              body: "Disponibilizar classificação por recência, relevância e faixa salarial",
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
          text: "Quatro cenários reais com usuários reais",
        },
        {
          type: "text",
          text: "Após a prototipagem, foram selecionados usuários para sessões individuais de teste via videochamada. Cada participante compartilhou a tela e navegou pelo protótipo seguindo cenários pré-definidos que simulavam buscas comuns na plataforma.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/vitrine-de-vagas-usability-tests.png",
              alt: "Quatro cenários de teste, cada um com três atividades: usar filtros, procurar a vaga e acessá-la. Setas levam às telas navegáveis de desktop e mobile.",
              width: 2399,
              height: 1262,
            },
          ],
          caption: "Fluxos percorridos durante os testes de usabilidade - desktop e mobile",
          size: "compact",
          radius: 8,
          shadow: true,
        },
        {
          type: "cards",
          variant: "outline",
          items: [
            {
              label: "Cenário 01",
              title: "React em Recife, PE",
              body: "Busca por vaga de React, pleno, presencial em Recife com salário CLT entre 1k e 25k.",
            },
            {
              label: "Cenário 02",
              title: "React no Rio de Janeiro, RJ",
              body: "Busca por vaga de React, pleno, presencial no Rio de Janeiro com salário PJ de 24k.",
            },
            {
              label: "Cenário 03",
              title: "React Remoto",
              body: "Busca por vaga de React, pleno, remota com salário CLT de 8k.",
            },
            {
              label: "Cenário 04",
              title: "Java no Rio de Janeiro - Mobile",
              body: "Busca por vaga de Java, pleno, presencial no Rio de Janeiro com salário PJ entre 1k e 25k.",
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
          text: "O que os testes revelaram sobre o protótipo",
        },
        {
          type: "text",
          text: "As sessões geraram observações valiosas que orientaram os ajustes finais. Algumas confirmaram hipóteses, outras trouxeram perspectivas inesperadas:",
        },
        {
          type: "findings",
          items: [
            {
              icon: "↕️",
              text: "**Faixa salarial via slider** foi bem recebida e preferida por dar mais controle ao usuário sobre os valores mínimo e máximo.",
            },
            {
              icon: "🔍",
              text: "**Filtro de palavra-chave precisa de direcionamento,** usuários não entendiam claramente quais campos seriam afetados pela busca textual.",
            },
            {
              icon: "📅",
              text: "**Data de publicação é relevante,** vagas antigas não despertam interesse porque candidatos assumem que já foram fechadas.",
            },
            {
              icon: "⚠️",
              text: "**Botão \"Demonstrar Interesse\" gerava confusão,** múltiplos usuários o acionaram esperando abrir os detalhes da vaga, não demonstrar candidatura.",
            },
            {
              icon: "🔢",
              text: "**Tecnologias múltiplas na busca,** usuários esperavam pesquisar por mais de uma tecnologia simultaneamente, como React + Node.",
            },
            {
              icon: "📍",
              text: "**Localização sem dependências,** o filtro de cidade deve funcionar independentemente do tipo de vaga, já que candidatos buscam remotas de empresas em cidades específicas pela faixa salarial.",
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
          text: "Uma vitrine mais eficiente, para desktop e mobile",
        },
        {
          type: "text",
          text: "O redesign final incorporou os aprendizados dos testes e entregou uma experiência mais direta e consistente nas duas plataformas. As principais mudanças visíveis foram a redução do cabeçalho, o novo painel de filtros com sliders para faixa salarial, a reorganização dos cartões de vaga com hierarquia visual mais clara e a indicação de vagas novas.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/vitrine-de-vagas-redesign-desktop.jpg",
              alt: "Vitrine com cabeçalho reduzido, vagas novas sinalizadas e filtros de tecnologia, tipo de vaga, cidade, senioridade, regime e faixa salarial.",
              width: 1500,
              height: 1065,
            },
          ],
          caption: "Versão desktop redesenhada",
          size: "compact",
          radius: 4,
          shadow: true,
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/vitrine-de-vagas-redesign-mobile.png",
              alt: "Três telas de celular: busca por palavra-chave com filtros em atalhos, cartão de vaga completo e convite para criar perfil entre os resultados.",
              width: 1453,
              height: 938,
            },
          ],
          caption: "Versão mobile redesenhada",
          size: "compact",
          radius: 4,
          shadow: true,
        },
      ],
    },
    {
      divider: true,
      blocks: [
        {
          type: "heading",
          text: "O objetivo principal foi alcançado",
        },
        {
          type: "text",
          text: "Após o handoff e a implementação da nova interface pelo time técnico, os resultados de cadastro foram acompanhados ao longo dos meses seguintes.",
        },
        {
          type: "figure",
          images: [
            {
              src: "/images/portfolio/vitrine-de-vagas-signups.jpg",
              alt: "Gráfico de linha de abril a outubro de 2022. Os cadastros mensais caem a cerca de 7,6 mil em julho, saltam para quase 14 mil em agosto e chegam a cerca de 14,8 mil em outubro.",
              width: 2513,
              height: 910,
            },
          ],
          caption: "Evolução dos cadastros mensais - (abr–out 2022)",
          radius: 4,
          shadow: true,
        },
        {
          type: "callout",
          text: "Com a implementação da nova interface, foi observado um **aumento expressivo no volume de cadastros na plataforma**, alcançando assim o objetivo inicial do projeto e confirmando que as mudanças na experiência de busca tiveram impacto direto na conversão de novos candidatos.",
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
          type: "text",
          text: `Esse projeto mostrou como melhorias na experiência de busca, aparentemente simples, podem gerar impacto direto em métricas de negócio. A combinação de dados quantitativos do Hotjar com testes de usabilidade permitiu tomar decisões embasadas em comportamento real, não em suposições.

Também foi um exercício importante de equilíbrio: contemplar as necessidades de usuários com diferentes perfis de busca (do candidato objetivo ao exploratório), enquanto se mantinha a consistência e a simplicidade da interface. Cada detalhe, do slider de salário à posição do filtro de localização, foi validado com as pessoas que realmente usariam o produto.`,
        },
        {
          type: "disclaimer",
          text: "Algumas informações visuais e identificadores foram adaptados para preservar a confidencialidade do projeto.",
        },
      ],
    },
  ],
};
