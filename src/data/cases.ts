import type { Lang } from "./site";

export type CaseKey = "compropay" | "xbox";

type Block = { h: string; p: string };

export interface CaseContent {
  metaTitle: string;
  metaDescription: string;
  /** Linha curta usada nos cartões */
  card: string;
  title: string;
  summary: string;
  facts: { k: string; v: string }[];
  coverAlt: string;
  context: { h: string; p: string };
  decisions: { h: string; lede?: string; items: Block[] };
  /** Legendas das telas, na ordem dos arquivos (também são o texto alternativo) */
  screens: { h: string; captions: string[] };
  cut?: { h: string; p: string };
  system: { h: string; p: string; alt: string[] };
  validation: { h: string; p: string; items: string[] };
  note?: string;
}

export const caseOrder: CaseKey[] = ["compropay", "xbox"];

/** Cor de marca de cada case, usada só na moldura das imagens */
export const caseTone: Record<CaseKey, string> = { compropay: "#5A0E97", xbox: "#EC7000" };

export const cases: Record<CaseKey, Record<Lang, CaseContent>> = {
  compropay: {
    pt: {
      metaTitle: "ComproPay: cadastro de 18 telas para 6 — Urlan Dipré",
      metaDescription:
        "Redesign do app ComproPay: cadastro reduzido de 18 para 6 telas, PIX na primeira tela, nova home e suporte à vista. Estudo de caso de Urlan Dipré.",
      card: "PIX na primeira tela, home reorganizada e suporte à vista.",
      title: "ComproPay: o cadastro caiu de 18 telas para 6",
      summary: "Redesenhei o app da ComproPay com foco em quatro pontos: cadastro, home, PIX e suporte.",
      facts: [
        { k: "Cliente", v: "ComproPay" },
        { k: "Ano", v: "2025" },
        { k: "Plataforma", v: "App iOS e Android" },
        { k: "Escopo", v: "80+ telas e biblioteca de componentes" },
      ],
      coverAlt: "Duas telas do app ComproPay sobre fundo roxo: login e home com saldo",
      context: {
        h: "Onde o app travava",
        p: "Nas 8 entrevistas, nas 54 respostas ao formulário e em mais de 200 avaliações nas lojas, apareceram problemas recorrentes: cadastro longo, verificação lenta, home confusa, dificuldade para encontrar suporte e ausência de PIX.",
      },
      decisions: {
        h: "Quatro decisões",
        items: [
          { h: "Cadastro em 6 telas, não em 18", p: "Reuni etapas, mostrei o progresso e acrescentei mensagens de retorno aos campos, incluindo a verificação de documentos, onde mais pessoas desistiam." },
          { h: "Home organizada pelo uso", p: "PIX, pagamentos, extrato e suporte foram para o topo." },
          { h: "PIX nativo, na primeira tela", p: "O PIX passou a ter acesso pela home e pelo fluxo de pagamento." },
          { h: "Suporte à vista", p: "Ajuda e chat ganharam lugar fixo na barra de navegação." },
        ],
      },
      screens: {
        h: "As telas",
        captions: [
          "Home: saldo, atalhos e lançamentos recentes",
          "PIX em uma tela: valor, atalhos e confirmação",
          "Suporte: chat aberto pela barra de navegação",
        ],
      },
      system: {
        h: "O sistema por trás",
        p: "Organizei uma biblioteca de componentes, cores e estilos de texto, além de protótipos navegáveis. A identidade usa a fonte Avenir e o roxo #7C12C8, com três variações.",
        alt: [
          "Mosaico com dezenas de telas do app ComproPay em diagonal sobre fundo roxo",
          "Folha de componentes do design system: navegação, botões, alternadores e ícones",
        ],
      },
      validation: {
        h: "Validação",
        p: "Testado no Figma antes do código, em quatro tarefas:",
        items: ["Criar conta", "Verificar identidade", "Achar saldo, PIX, pagamentos e extrato", "Usar o suporte"],
      },
    },
    en: {
      metaTitle: "ComproPay: sign-up from 18 screens to 6 — Urlan Dipré",
      metaDescription:
        "ComproPay app redesign: sign-up cut from 18 to 6 screens, PIX on the first screen, a new home and visible support. Case study by Urlan Dipré.",
      card: "PIX on the first screen, a reorganized home and support in plain sight.",
      title: "ComproPay: sign-up went from 18 screens to 6",
      summary: "I redesigned ComproPay's app with a focus on four areas: sign-up, home, PIX and support.",
      facts: [
        { k: "Client", v: "ComproPay" },
        { k: "Year", v: "2025" },
        { k: "Platform", v: "iOS and Android app" },
        { k: "Scope", v: "80+ screens and a component library" },
      ],
      coverAlt: "Two ComproPay app screens on a purple background: login and home with balance",
      context: {
        h: "Where the app got in the way",
        p: "Across 8 interviews, 54 survey responses and over 200 app store reviews, recurring issues emerged: long sign-up, slow verification, a confusing home screen, hard-to-find support and no PIX, Brazil's instant payment system.",
      },
      decisions: {
        h: "Four decisions",
        items: [
          { h: "Sign-up in 6 screens, not 18", p: "I combined steps, made progress visible and added feedback to the fields, including document verification, where the most people dropped off." },
          { h: "A home organized by use", p: "PIX, payments, statement and support moved to the top." },
          { h: "Native PIX, on the first screen", p: "PIX became accessible from the home screen and the payment flow." },
          { h: "Support in plain sight", p: "Help and chat got a fixed spot in the navigation bar." },
        ],
      },
      screens: {
        h: "The screens",
        captions: [
          "Home: balance, shortcuts and recent transactions",
          "PIX on one screen: amount, quick values and confirmation",
          "Support: chat opened from the navigation bar",
        ],
      },
      system: {
        h: "The system behind it",
        p: "I organized a library of components, colors and text styles, alongside interactive prototypes. The visual identity uses Avenir and purple #7C12C8, with three variations.",
        alt: [
          "Mosaic of dozens of ComproPay app screens laid diagonally on a purple background",
          "Design system component sheet: navigation, buttons, toggles and icons",
        ],
      },
      validation: {
        h: "Validation",
        p: "Tested in Figma before development, on four tasks:",
        items: ["Create an account", "Verify identity", "Find balance, PIX, payments and statement", "Use support"],
      },
    },
  },
  xbox: {
    pt: {
      metaTitle: "Xbox All Access no superapp Itaú — Urlan Dipré",
      metaDescription:
        "Compra de um Xbox Series S com Game Pass em quatro etapas, sem sair do app do banco. Estudo de caso adaptado de Urlan Dipré.",
      card: "Console com Game Pass parcelado, sem sair do banco.",
      title: "Xbox All Access: um console em quatro etapas, dentro do app do Itaú",
      summary: "Com a Microsoft, o Itaú trouxe ao Brasil o Xbox All Access: Series S e 21 meses de Game Pass Ultimate, parcelados no app.",
      facts: [
        { k: "Marcas", v: "Itaú e Microsoft" },
        { k: "Ano", v: "2024–2025" },
        { k: "Plataforma", v: "Superapp Itaú" },
        { k: "Projeto", v: "Games pra Sempre, a vertical gamer do banco" },
      ],
      coverAlt: "Telas do Xbox All Access no app Itaú sobre fundo laranja, com fone e controle",
      context: {
        h: "Duas marcas, um fluxo",
        p: "O desafio era combinar a identidade do Xbox com a linguagem e a segurança que os clientes esperavam do Itaú. Trabalhei na experiência dentro do superapp, da jornada aos protótipos finais.",
      },
      decisions: {
        h: "O que a pesquisa mudou",
        lede: "A pesquisa do Itaú mostrou que as pessoas buscavam conveniência e clareza, mas tinham receio de fazer uma compra de valor alto pelo app do banco.",
        items: [
          { h: "Dizer o que se compra", p: "Console, assinatura, parcela e total juntos na primeira tela, em linguagem direta." },
          { h: "Quatro etapas, sem sair do app", p: "Oferta, produto, checkout e confirmação, sem redirecionamento." },
          { h: "Xbox no conteúdo, Itaú na estrutura", p: "Imagem e cor do Xbox; navegação, botões e tipo do design system do Itaú." },
          { h: "Mostrar o que acontece", p: "Estados de carregamento, confirmação e rastreio ajudam a acompanhar cada etapa." },
        ],
      },
      screens: {
        h: "O fluxo, tela a tela",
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
      cut: {
        h: "Menos elementos gamer",
        p: "Nos testes, o excesso de elementos gamer reduzia a sensação de segurança. Mantive a identidade Xbox nas imagens e no conteúdo do produto.",
      },
      system: {
        h: "Handoff",
        p: "Fluxos nomeados, tokens e estilos documentados, QA visual com os devs e revisão por comentários no próprio arquivo.",
        alt: ["Arquivo do Figma com o fluxo de telas e um comentário de revisão para o time de desenvolvimento"],
      },
      validation: {
        h: "Validação",
        p: "Testes no Figma com gamers e clientes Itaú avaliaram:",
        items: [
          "Se a oferta era entendida",
          "Sensação de segurança",
          "Clareza dos textos",
          "Seguir as etapas sem hesitar",
          "Tempo e esforço até concluir",
        ],
      },
      note: "Versão adaptada para portfólio. Não é produto oficial nem comunicação interna do Itaú. As marcas pertencem aos seus donos.",
    },
    en: {
      metaTitle: "Xbox All Access in Itaú's super app — Urlan Dipré",
      metaDescription:
        "Buying an Xbox Series S with Game Pass in four steps without leaving the bank's app. Adapted case study by Urlan Dipré.",
      card: "A console with Game Pass in installments, without leaving the bank.",
      title: "Xbox All Access: a console in four steps, inside Itaú's app",
      summary: "With Microsoft, Itaú brought Xbox All Access to Brazil: Series S plus 21 months of Game Pass Ultimate, in installments inside the app.",
      facts: [
        { k: "Brands", v: "Itaú and Microsoft" },
        { k: "Year", v: "2024–2025" },
        { k: "Platform", v: "Itaú super app" },
        { k: "Project", v: "Games pra Sempre, the bank's gaming vertical" },
      ],
      coverAlt: "Xbox All Access screens in the Itaú app on an orange background, with a headset and controller",
      context: {
        h: "Two brands, one flow",
        p: "The challenge was to bring the Xbox identity together with the language and security customers expected from Itaú. I worked on the super app experience, from the journey through to the final prototypes.",
      },
      decisions: {
        h: "What research changed",
        lede: "Itaú's research showed that people wanted convenience and clarity, but were wary of making a high-value purchase through their banking app.",
        items: [
          { h: "Say what's being bought", p: "Console, subscription, installment and total together on the first screen, in plain language." },
          { h: "Four steps, never leaving the app", p: "Offer, product, checkout and confirmation, no redirects." },
          { h: "Xbox in the content, Itaú in the structure", p: "Xbox imagery and color; navigation, buttons and type from Itaú's design system." },
          { h: "Show what happens next", p: "Loading, confirmation and tracking states help people follow each step." },
        ],
      },
      screens: {
        h: "The flow, screen by screen",
        captions: [
          "Offer: console, subscription and installment",
          "Program introduction",
          "Product: price, total and buy",
          "Checkout: summary, delivery and card",
          "Address lookup",
          "Delivery address",
          "Card PIN",
          "Order confirmed",
          "My orders",
          "Order with tracking",
        ],
      },
      cut: {
        h: "Fewer gaming elements",
        p: "In testing, too many gaming elements made the experience feel less secure. I kept the Xbox identity in the product imagery and content.",
      },
      system: {
        h: "Handoff",
        p: "Named flows, documented tokens and styles, visual QA with developers and review through comments in the file itself.",
        alt: ["Figma file with the screen flow and a review comment for the development team"],
      },
      validation: {
        h: "Validation",
        p: "Figma tests with gamers and Itaú customers checked:",
        items: [
          "Whether the offer was understood",
          "Sense of security",
          "Clarity of copy",
          "Following the steps without hesitation",
          "Time and effort to finish",
        ],
      },
      note: "Adapted version made for portfolio. Not an official product or internal Itaú communication. Trademarks belong to their owners.",
    },
  },
};
