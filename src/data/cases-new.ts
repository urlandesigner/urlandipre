// Versão nova dos dois cases reais, no formato de case sênior (problema, decisão, porquê, resultado).
// Só entra aqui o que já estava no case original. O que só o Urlan sabe e ainda falta vira `todo`:
// aparece na página como caixa "A preencher", para ficar claro onde falta informação.
export type NewKey = "compropay" | "xbox";

export interface NewCase {
  path: string;
  brand: string;
  metaTitle: string;
  metaDescription: string;
  card: string;
  title: string;
  summary: string;
  coverAlt: string;
  facts: { k: string; v?: string; todo?: string }[];
  tldr: { problem: string; decision: string; result: string };
  /** Números reais do projeto, só os que já estavam no case ou saem de conta direta */
  stats: { v: string; k: string }[];
  context: { h: string; p: string[] };
  research: { h: string; lede: string; numbers?: { k: string; v: string }[]; findings: { h: string; p: string }[] };
  decisions: {
    h: string;
    lede: string;
    items: { h: string; answers: string; did: string; why: string }[];
  };
  screens: { h: string; hint: string; captions: string[] };
  system: { h: string; p: string; alt: string[] };
  result: { h: string; p: string[]; checks?: { h: string; items: string[] }; todo?: string };
  note?: string;
}

export const newOrder: NewKey[] = ["compropay", "xbox"];
export const newRoutes: Record<NewKey, string> = { compropay: "/compropay", xbox: "/xbox-all-access" };

export const newCases: Record<NewKey, NewCase> = {
  compropay: {
    path: "/compropay",
    brand: "ComproPay",
    metaTitle: "ComproPay: cadastro em menos de 1 minuto e o PIX na primeira tela — Urlan Dipré",
    metaDescription: "Case ComproPay: do cadastro de 18 telas às decisões de home, PIX e suporte, com o raciocínio por trás de cada uma.",
    card: "Do cadastro de 18 telas ao PIX na home: o que mudou e por quê.",
    title: "ComproPay: cadastro em menos de 1 minuto e o PIX na primeira tela",
    summary: "Redesenhei o app da ComproPay a partir de entrevistas, respostas e avaliações de loja. O cadastro passou de 18 para 6 telas, e a home, o PIX e o suporte ganharam lugar à vista.",
    coverAlt: "Duas telas do app ComproPay sobre fundo roxo: login e home com saldo",
    facts: [
      { k: "Cliente", v: "ComproPay" },
      { k: "Ano", v: "2025" },
      { k: "Plataforma", v: "App iOS e Android" },
      { k: "Escopo", v: "80+ telas e biblioteca de componentes" },
      { k: "Meu papel", v: "Product Designer" },
      { k: "Status", v: "Foi ao ar em produção" },
    ],
    stats: [
      { v: "−67%", k: "de telas no cadastro (de 18 para 6)" },
      { v: "−70%", k: "no tempo para criar a conta: 3 min no app antigo, cerca de 54 s no protótipo" },
      { v: "80+", k: "telas desenhadas e documentadas" },
      { v: "62", k: "pessoas ouvidas (8 entrevistas e 54 respostas), além de 200+ avaliações de loja lidas" },
    ],
    tldr: {
      problem: "O cadastro tinha 18 telas e a verificação de documentos era onde mais gente desistia. Dentro do app, a home escondia o essencial e não havia PIX.",
      decision: "Reduzir o cadastro a 6 telas e organizar a home pelo uso: PIX, pagamentos, extrato e suporte sempre à vista.",
      result: "Cadastro de 18 para 6 telas e tempo para criar a conta 70% menor no teste do protótipo (de 3 minutos para cerca de 54 segundos). PIX na home e suporte fixo na navegação.",
    },
    context: {
      h: "Contexto e restrições",
      p: [
        "Para usar um app financeiro, a pessoa precisa conseguir entrar, entender o saldo, movimentar dinheiro e achar ajuda quando algo dá errado. No ComproPay, cada uma dessas tarefas tinha um obstáculo.",
        "A identidade visual usa a fonte Avenir e o roxo #7C12C8, com três variações.",
      ],
    },
    research: {
      h: "O que a pesquisa mostrou",
      lede: "Fiz a pesquisa com o time, a partir de três fontes. Estes são os três problemas que mais se repetiam.",
      numbers: [
        { k: "Entrevistas", v: "8" },
        { k: "Respostas ao formulário", v: "54" },
        { k: "Avaliações nas lojas", v: "200+" },
      ],
      findings: [
        { h: "Entrar era demorado", p: "Cadastro longo e verificação lenta." },
        { h: "O essencial não estava claro", p: "Home confusa e nenhum PIX no app." },
        { h: "Ajuda era difícil de achar", p: "Quem travava não encontrava o suporte." },
      ],
    },
    decisions: {
      h: "Quatro decisões",
      lede: "Cada uma parte de um problema que a pesquisa mostrou, não de uma preferência de interface.",
      items: [
        {
          h: "Cadastro em 6 telas, não em 18",
          answers: "Entrar era demorado",
          did: "Reuni etapas, mostrei o progresso e acrescentei mensagens de retorno aos campos, incluindo a verificação de documentos.",
          why: "Quem desiste no cadastro nunca chega a usar o app. Progresso visível responde “quanto falta”, e o retorno no campo responde “o que errei”.",
        },
        {
          h: "Home organizada pelo uso",
          answers: "O essencial não estava claro",
          did: "PIX, pagamentos, extrato e suporte foram para o topo.",
          why: "O que se usa todo dia precisa estar a um toque. O resto pode esperar mais abaixo.",
        },
        {
          h: "PIX nativo, na primeira tela",
          answers: "O essencial não estava claro",
          did: "O PIX passou a ter acesso pela home e pelo fluxo de pagamento.",
          why: "Dois caminhos para a mesma ação cobrem quem começa pela home e quem já está pagando.",
        },
        {
          h: "Suporte à vista",
          answers: "Ajuda era difícil de achar",
          did: "Ajuda e chat ganharam lugar fixo na barra de navegação.",
          why: "Quem trava precisa achar ajuda sem procurar. Um lugar fixo evita que a dúvida vire desistência.",
        },
      ],
    },
    screens: {
      h: "Telas do app",
      hint: "Arraste ou role para ver as telas",
      captions: [
        "Home: saldo, atalhos e lançamentos recentes",
        "PIX em uma tela: valor, atalhos e confirmação",
        "Suporte: chat aberto pela barra de navegação",
      ],
    },
    system: {
      h: "O sistema por trás",
      p: "Mais de 80 telas pediam consistência. Organizei uma biblioteca de componentes, cores e estilos de texto, além de protótipos navegáveis, para o time evoluir o produto sem refazer decisões.",
      alt: [
        "Mosaico com dezenas de telas do app ComproPay em diagonal sobre fundo roxo",
        "Folha de componentes do design system: navegação, botões, alternadores e ícones",
      ],
    },
    result: {
      h: "Resultado e validação",
      p: [
        "Eu e o time testamos os protótipos no Figma, com 6 pessoas, antes do desenvolvimento. Nesse teste, criar a conta levou cerca de 54 segundos, contra 3 minutos, em média, no app antigo: uma queda de 70%. Metade das pessoas (3 de 6) concluiu as tarefas sem ajuda.",
        "A redução de 18 para 6 telas descreve o fluxo projetado.",
      ],
      checks: { h: "Quatro tarefas, testadas com 6 pessoas", items: ["Criar conta", "Verificar identidade", "Achar saldo, PIX, pagamentos e extrato", "Usar o suporte"] },
    },
  },

  xbox: {
    path: "/xbox-all-access",
    brand: "Xbox All Access",
    metaTitle: "Xbox All Access: vender um console dentro do app do banco — Urlan Dipré",
    metaDescription: "Case Xbox All Access no superapp Itaú: como a confiança, e não a empolgação, guiou o fluxo de compra.",
    card: "Um console de valor alto no app do banco: a decisão central foi priorizar a segurança.",
    title: "Xbox All Access: vender um console de valor alto dentro do app do banco",
    summary: "Com a Microsoft, o Itaú levou ao Brasil o Xbox All Access: um Series S com 21 meses de Game Pass Ultimate, parcelados no app. Desenhei a experiência dentro do superapp, da jornada aos protótipos finais.",
    coverAlt: "Telas do Xbox All Access no app Itaú sobre fundo laranja, com fone e controle",
    facts: [
      { k: "Marcas", v: "Itaú e Microsoft" },
      { k: "Ano", v: "2024–2025" },
      { k: "Plataforma", v: "Superapp Itaú" },
      { k: "Projeto", v: "Games pra Sempre, a vertical gamer do banco" },
      { k: "Meu papel", v: "Product Designer, pela Zup, para o Itaú: da jornada aos protótipos finais" },
      { k: "Status", v: "Foi ao ar em produção" },
    ],
    stats: [
      { v: "4", k: "etapas da compra, sem sair do app" },
      { v: "10", k: "telas, da oferta ao rastreio do pedido" },
      { v: "21", k: "meses de Game Pass Ultimate, parcelados no app" },
      { v: "5", k: "critérios avaliados com gamers e clientes Itaú" },
    ],
    tldr: {
      problem: "As pessoas queriam conveniência e clareza, mas tinham receio de fazer uma compra de valor alto pelo app do banco.",
      decision: "Priorizar a sensação de segurança: dizer o que se compra, manter tudo em quatro etapas dentro do app e deixar o Xbox no conteúdo e o Itaú na estrutura.",
      result: "Fluxo de compra completo, da oferta ao rastreio do pedido, em quatro etapas e sem sair do app. Ainda sem métricas de venda.",
    },
    context: {
      h: "Duas marcas, um fluxo",
      p: [
        "O desafio era combinar a identidade do Xbox com a linguagem e a segurança que os clientes esperavam do Itaú.",
        "O produto: console Series S mais 21 meses de Game Pass Ultimate, parcelados no app, dentro do projeto Games pra Sempre.",
      ],
    },
    research: {
      h: "O que a pesquisa mudou",
      lede: "A pesquisa do Itaú e os testes no Figma, que fiz com o time, apontaram para a mesma coisa: aqui, confiança vale mais que empolgação.",
      findings: [
        { h: "Conveniência e clareza", p: "As pessoas queriam comprar sem esforço e entender o que estavam comprando." },
        { h: "Receio de comprar caro no app do banco", p: "Havia receio de fazer uma compra de valor alto pelo app do banco." },
        { h: "Gamer demais tirava segurança", p: "Nos testes, o excesso de elementos gamer reduzia a sensação de segurança." },
      ],
    },
    decisions: {
      h: "Quatro decisões",
      lede: "A primeira é a tese. As outras três a sustentam.",
      items: [
        {
          h: "Dizer o que se compra",
          answers: "Conveniência e clareza",
          did: "Console, assinatura, parcela e total juntos na primeira tela, em linguagem direta.",
          why: "Quem desconfia precisa ver o valor completo logo de início, sem descobrir nada no checkout.",
        },
        {
          h: "Quatro etapas, sem sair do app",
          answers: "Receio de comprar caro no app do banco",
          did: "Oferta, produto, checkout e confirmação, sem redirecionamento.",
          why: "Ficar dentro do app mantém a pessoa no ambiente em que ela já confia.",
        },
        {
          h: "Xbox no conteúdo, Itaú na estrutura",
          answers: "Gamer demais tirava segurança",
          did: "Imagem e cor do Xbox; navegação, botões e tipografia do design system do Itaú.",
          why: "O produto traz a emoção, e a estrutura garante a confiança. Abri mão de parte da identidade gamer para proteger a segurança.",
        },
        {
          h: "Mostrar o que acontece",
          answers: "Receio de comprar caro no app do banco",
          did: "Estados de carregamento, confirmação e rastreio ajudam a acompanhar cada etapa.",
          why: "Quem vê o que está acontecendo não precisa ligar para perguntar.",
        },
      ],
    },
    screens: {
      h: "O fluxo, tela a tela",
      hint: "Arraste ou role para percorrer o fluxo",
      captions: [
        "Oferta: console, assinatura e parcela",
        "Apresentação do programa",
        "Produto: preço, total e compra",
        "Checkout: resumo, entrega e cartão",
        "Busca de endereço",
        "Endereço de entrega",
        "Senha do cartão",
        "Pedido confirmado",
        "Meus pedidos",
        "Pedido com rastreio",
      ],
    },
    system: {
      h: "Handoff",
      p: "Fluxos nomeados, tokens e estilos documentados, QA visual com os devs e revisão por comentários no próprio arquivo.",
      alt: ["Arquivo do Figma com o fluxo de telas e um comentário de revisão para o time de desenvolvimento"],
    },
    result: {
      h: "Resultado e validação",
      p: [
        "Eu e o time testamos o protótipo no Figma com 6 pessoas, entre gamers e clientes Itaú, antes do desenvolvimento.",
        "O achado mais importante foi qualitativo: o excesso de elementos gamer reduzia a sensação de segurança. Por isso a identidade Xbox ficou nas imagens e no conteúdo do produto, e a estrutura ficou no design system do Itaú.",
      ],
      checks: {
        h: "Cinco pontos avaliados com 6 pessoas",
        items: ["Se a oferta era entendida", "Sensação de segurança", "Clareza dos textos", "Seguir as etapas sem hesitar", "Tempo e esforço até concluir"],
      },
    },
    note: "Versão adaptada para portfólio. Não é produto oficial nem comunicação interna do Itaú. As marcas pertencem aos seus donos.",
  },
};
