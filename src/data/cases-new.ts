// Os dois cases reais, no formato de case sênior (problema, decisão, porquê, resultado),
// em português e inglês. A tradução segue o texto em português, com os mesmos números.
// O que só o Urlan sabe e ainda falta vira `todo`: aparece como caixa "A preencher".
// Case novo: adicione a chave em NewKey, em newOrder, em caseTone, em routes (site.ts) e os dois textos abaixo.
import type { Lang } from "./site";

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
export const caseTone: Record<NewKey, string> = { compropay: "#5A0E97", xbox: "#EC7000" };

/** Rótulos fixos da página de case */
export const caseUi: Record<Lang, {
  projects: string; summary: string; numbers: string; todo: string;
  problem: string; decided: string; outcome: string;
  heard: string; repeated: string;
  answers: string; did: string; why: string;
  next: string; read: string;
}> = {
  pt: {
    projects: "Projetos", summary: "Em resumo", numbers: "Em números", todo: "A preencher",
    problem: "O problema", decided: "O que decidi", outcome: "O resultado",
    heard: "De quem ouvimos", repeated: "O que mais se repetiu",
    answers: "Responde a", did: "O que fiz", why: "Por quê",
    next: "Próximo case", read: "Ler o case",
  },
  en: {
    projects: "Projects", summary: "Summary", numbers: "By the numbers", todo: "To be filled in",
    problem: "The problem", decided: "What I decided", outcome: "The outcome",
    heard: "Who we heard from", repeated: "What came up most",
    answers: "Answers to", did: "What I did", why: "Why",
    next: "Next case study", read: "Read the case study",
  },
};

const pt: Record<NewKey, NewCase> = {
  compropay: {
    path: "/compropay",
    brand: "ComproPay",
    metaTitle: "Case ComproPay: cadastro de 18 para 6 telas | Urlan Dipré",
    metaDescription: "Redesign do app ComproPay a partir de entrevistas e avaliações de loja: cadastro de 18 para 6 telas, PIX na primeira tela e suporte à vista.",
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
        "Entrada: CPF e senha",
        "Cadastro: dados pessoais",
        "Cadastro: endereço a partir do CEP",
        "Cadastro: código de segurança",
        "Cadastro: senha e Face ID",
        "Conta criada: o restante fica para depois",
        "PIX: para quem transferir",
        "PIX: valor, atalhos e confirmação",
        "Central de ajuda: categorias e canais de atendimento",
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
    metaTitle: "Case Xbox All Access: console no app do Itaú | Urlan Dipré",
    metaDescription: "Como vender um console de valor alto dentro do superapp do Itaú: a confiança, e não a empolgação, guiou o fluxo de compra do Xbox All Access.",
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

const en: Record<NewKey, NewCase> = {
  compropay: {
    path: "/en/compropay",
    brand: "ComproPay",
    metaTitle: "ComproPay case study: 18 to 6 sign-up screens | Urlan Dipré",
    metaDescription: "Redesign of the ComproPay app based on interviews and store reviews: sign-up cut from 18 to 6 screens, PIX on the first screen and support always in view.",
    card: "From an 18-screen sign-up to PIX on the home screen: what changed and why.",
    title: "ComproPay: sign-up in under a minute and PIX on the first screen",
    summary: "I redesigned the ComproPay app from interviews, survey answers and store reviews. Sign-up went from 18 screens to 6, and the home screen, PIX and support got a place in plain view.",
    coverAlt: "Two ComproPay app screens on a purple background: login and home with balance",
    facts: [
      { k: "Client", v: "ComproPay" },
      { k: "Year", v: "2025" },
      { k: "Platform", v: "iOS and Android app" },
      { k: "Scope", v: "80+ screens and a component library" },
      { k: "My role", v: "Product Designer" },
      { k: "Status", v: "Shipped to production" },
    ],
    stats: [
      { v: "−67%", k: "screens in sign-up (from 18 to 6)" },
      { v: "−70%", k: "time to create an account: 3 min in the old app, about 54 s in the prototype" },
      { v: "80+", k: "screens designed and documented" },
      { v: "62", k: "people heard (8 interviews and 54 survey answers), plus 200+ store reviews read" },
    ],
    tldr: {
      problem: "Sign-up took 18 screens, and document verification was where most people gave up. Inside the app, the home screen hid the essentials and there was no PIX.",
      decision: "Cut sign-up to 6 screens and organize the home screen around real use: PIX, payments, statement and support always in view.",
      result: "Sign-up from 18 to 6 screens and 70% less time to create an account in the prototype test (from 3 minutes to about 54 seconds). PIX on the home screen and support fixed in the navigation.",
    },
    context: {
      h: "Context and constraints",
      p: [
        "To use a financial app, people need to get in, understand their balance, move money and find help when something goes wrong. In ComproPay, each of those tasks had an obstacle.",
        "The visual identity uses the Avenir typeface and the purple #7C12C8, in three variations.",
      ],
    },
    research: {
      h: "What the research showed",
      lede: "I ran the research with the team, from three sources. These are the three problems that came up most.",
      numbers: [
        { k: "Interviews", v: "8" },
        { k: "Survey answers", v: "54" },
        { k: "Store reviews", v: "200+" },
      ],
      findings: [
        { h: "Getting in took too long", p: "Long sign-up and slow verification." },
        { h: "The essentials weren't clear", p: "A confusing home screen and no PIX in the app." },
        { h: "Help was hard to find", p: "People who got stuck couldn't find support." },
      ],
    },
    decisions: {
      h: "Four decisions",
      lede: "Each one starts from a problem the research showed, not from an interface preference.",
      items: [
        {
          h: "Sign-up in 6 screens, not 18",
          answers: "Getting in took too long",
          did: "I grouped steps, showed progress and added feedback messages to the fields, including document verification.",
          why: "Whoever gives up during sign-up never gets to use the app. Visible progress answers “how much is left”, and field feedback answers “what did I get wrong”.",
        },
        {
          h: "A home screen organized by use",
          answers: "The essentials weren't clear",
          did: "PIX, payments, statement and support moved to the top.",
          why: "What people use every day has to be one tap away. The rest can wait further down.",
        },
        {
          h: "Native PIX, on the first screen",
          answers: "The essentials weren't clear",
          did: "PIX became reachable from the home screen and from the payment flow.",
          why: "Two paths to the same action cover people who start from the home screen and people who are already paying.",
        },
        {
          h: "Support in plain view",
          answers: "Help was hard to find",
          did: "Help and chat got a fixed spot in the navigation bar.",
          why: "People who get stuck need to find help without searching. A fixed place keeps doubt from turning into abandonment.",
        },
      ],
    },
    screens: {
      h: "App screens",
      hint: "Drag or scroll to see the screens",
      captions: [
        "Home: balance, shortcuts and recent activity",
        "Sign in: ID number and password",
        "Sign-up: personal details",
        "Sign-up: address from the postal code",
        "Sign-up: security code",
        "Sign-up: password and Face ID",
        "Account created: the rest can wait",
        "PIX: who to send to",
        "PIX: amount, shortcuts and confirmation",
        "Help center: categories and support channels",
        "Support: chat opened from the navigation bar",
      ],
    },
    system: {
      h: "The system behind it",
      p: "More than 80 screens called for consistency. I organized a library of components, colors and text styles, plus navigable prototypes, so the team could evolve the product without redoing decisions.",
      alt: [
        "Mosaic of dozens of ComproPay app screens laid out diagonally on a purple background",
        "Design system component sheet: navigation, buttons, toggles and icons",
      ],
    },
    result: {
      h: "Outcome and validation",
      p: [
        "The team and I tested the Figma prototypes with 6 people before development. In that test, creating an account took about 54 seconds, against 3 minutes on average in the old app: a 70% drop. Half of the participants (3 of 6) finished the tasks without help.",
        "The reduction from 18 to 6 screens describes the designed flow.",
      ],
      checks: { h: "Four tasks, tested with 6 people", items: ["Create an account", "Verify identity", "Find balance, PIX, payments and statement", "Use support"] },
    },
  },

  xbox: {
    path: "/en/xbox-all-access",
    brand: "Xbox All Access",
    metaTitle: "Xbox All Access case study: Itaú super app | Urlan Dipré",
    metaDescription: "How to sell a high-value console inside Itaú's super app: trust, not excitement, shaped the Xbox All Access purchase flow.",
    card: "A high-value console inside a banking app: the central decision was to put security first.",
    title: "Xbox All Access: selling a high-value console inside a banking app",
    summary: "With Microsoft, Itaú brought Xbox All Access to Brazil: a Series S with 21 months of Game Pass Ultimate, paid in installments in the app. I designed the experience inside the super app, from the journey to the final prototypes.",
    coverAlt: "Xbox All Access screens in the Itaú app on an orange background, with headset and controller",
    facts: [
      { k: "Brands", v: "Itaú and Microsoft" },
      { k: "Year", v: "2024–2025" },
      { k: "Platform", v: "Itaú super app" },
      { k: "Project", v: "Games pra Sempre, the bank's gaming vertical" },
      { k: "My role", v: "Product Designer at Zup, for Itaú: from the journey to the final prototypes" },
      { k: "Status", v: "Shipped to production" },
    ],
    stats: [
      { v: "4", k: "purchase steps, without leaving the app" },
      { v: "10", k: "screens, from the offer to order tracking" },
      { v: "21", k: "months of Game Pass Ultimate, paid in installments in the app" },
      { v: "5", k: "criteria evaluated with gamers and Itaú customers" },
    ],
    tldr: {
      problem: "People wanted convenience and clarity, but were wary of making a high-value purchase through their banking app.",
      decision: "Put the feeling of security first: say what is being bought, keep everything in four steps inside the app, and leave Xbox in the content and Itaú in the structure.",
      result: "A complete purchase flow, from the offer to order tracking, in four steps and without leaving the app. No sales metrics yet.",
    },
    context: {
      h: "Two brands, one flow",
      p: [
        "The challenge was to combine the Xbox identity with the language and security customers expect from Itaú.",
        "The product: a Series S console plus 21 months of Game Pass Ultimate, paid in installments in the app, inside the Games pra Sempre project.",
      ],
    },
    research: {
      h: "What the research changed",
      lede: "Itaú's research and the Figma tests I ran with the team pointed to the same thing: here, trust matters more than excitement.",
      findings: [
        { h: "Convenience and clarity", p: "People wanted to buy effortlessly and understand what they were buying." },
        { h: "Wary of a big purchase in a banking app", p: "There was hesitation about making a high-value purchase through the bank's app." },
        { h: "Too much gamer reduced security", p: "In tests, too many gamer elements reduced the feeling of security." },
      ],
    },
    decisions: {
      h: "Four decisions",
      lede: "The first is the thesis. The other three support it.",
      items: [
        {
          h: "Say what is being bought",
          answers: "Convenience and clarity",
          did: "Console, subscription, installment and total together on the first screen, in plain language.",
          why: "Whoever is wary needs to see the full price right away, without discovering anything at checkout.",
        },
        {
          h: "Four steps, without leaving the app",
          answers: "Wary of a big purchase in a banking app",
          did: "Offer, product, checkout and confirmation, with no redirects.",
          why: "Staying inside the app keeps people in an environment they already trust.",
        },
        {
          h: "Xbox in the content, Itaú in the structure",
          answers: "Too much gamer reduced security",
          did: "Xbox imagery and color; navigation, buttons and typography from Itaú's design system.",
          why: "The product brings the emotion, and the structure guarantees trust. I gave up part of the gamer identity to protect security.",
        },
        {
          h: "Show what is happening",
          answers: "Wary of a big purchase in a banking app",
          did: "Loading, confirmation and tracking states help people follow every step.",
          why: "People who can see what is happening don't need to call to ask.",
        },
      ],
    },
    screens: {
      h: "The flow, screen by screen",
      hint: "Drag or scroll to go through the flow",
      captions: [
        "Offer: console, subscription and installment",
        "Program introduction",
        "Product: price, total and purchase",
        "Checkout: summary, delivery and card",
        "Address search",
        "Delivery address",
        "Card password",
        "Order confirmed",
        "My orders",
        "Order with tracking",
      ],
    },
    system: {
      h: "Handoff",
      p: "Named flows, documented tokens and styles, visual QA with the developers and review through comments in the file itself.",
      alt: ["Figma file with the screen flow and a review comment for the development team"],
    },
    result: {
      h: "Outcome and validation",
      p: [
        "The team and I tested the prototype in Figma with 6 people, gamers and Itaú customers, before development.",
        "The most important finding was qualitative: too many gamer elements reduced the feeling of security. That's why the Xbox identity stayed in the images and product content, and the structure stayed in Itaú's design system.",
      ],
      checks: {
        h: "Five points evaluated with 6 people",
        items: ["Whether the offer was understood", "Feeling of security", "Clarity of the copy", "Following the steps without hesitation", "Time and effort to finish"],
      },
    },
    note: "Portfolio adaptation. Not an official product or internal Itaú communication. The brands belong to their owners.",
  },
};

export const newCases: Record<Lang, Record<NewKey, NewCase>> = { pt, en };
