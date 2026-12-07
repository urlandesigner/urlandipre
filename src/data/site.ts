export type Lang = "pt" | "en";
export type PageKey = "home" | "projects" | "about" | "contact" | "compropay" | "xbox";

export const SITE = "https://urlandipre.com.br";

/** ID de métricas do Google Analytics 4 (público: aparece no código de qualquer site). */
export const GA_ID = "G-6PV0QZN1XE";

export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { pt: "/", en: "/en/" },
  projects: { pt: "/projetos", en: "/en/projects" },
  about: { pt: "/sobre", en: "/en/about" },
  contact: { pt: "/contato", en: "/en/contact" },
  compropay: { pt: "/compropay", en: "/en/compropay" },
  xbox: { pt: "/xbox-all-access", en: "/en/xbox-all-access" },
};

/** Liga e desliga partes do site sem apagar o código.
 *  systemPanel: botão "Sistema" no header, painel que troca os tokens e a seção
 *  "Este site é um design system" da home. */
export const features = { systemPanel: false };

export const contact = {
  udlabs: "https://udlabs.com.br/",
  email: "urlandipre@gmail.com",
  phone: "+55 27 99993-8876",
  whatsapp: "https://wa.me/5527999938876",
  linkedin: "https://www.linkedin.com/in/urlandipre/",
  behance: "https://www.behance.net/urlandipre",
  dribbble: "https://dribbble.com/urlan",
  instagram: "https://www.instagram.com/urlan.design/",
};

type Job = { co: string; role: string; from: string; to: string; p?: string };

const pt = {
  langName: "Português",
  skip: "Pular para o conteúdo",
  nav: { home: "Início", projects: "Projetos", about: "Sobre", contact: "Contato" },
  menu: "Menu",
  close: "Fechar",
  top: "Voltar ao topo",
  consent: {
    label: "Aviso de cookies",
    text: "Uso o Google Analytics para entender quais páginas são lidas. Só mede depois do seu aceite.",
    accept: "Aceitar",
    decline: "Recusar",
  },
  system: {
    open: "Sistema",
    title: "Sistema de design deste site",
    intro: "Troque os valores. A página inteira responde.",
    theme: "Tema",
    dark: "Escuro",
    light: "Claro",
    accent: "Destaque",
    accents: { violeta: "Violeta", laranja: "Laranja", verde: "Verde", azul: "Azul" },
    font: "Fonte dos títulos",
    serif: "Serifada",
    sans: "Sem serifa",
    density: "Densidade",
    compact: "Compacta",
    regular: "Padrão",
    loose: "Ampla",
    radius: "Cantos",
    inspect: "Inspecionar tokens",
    inspectHint: "Passe o cursor sobre a página para ver o token de cada elemento.",
    reset: "Restaurar padrão",
  },
  meta: {
    home: {
      title: "Urlan Dipré — Design Lead e Product Designer",
      description:
        "Design Lead no Grupo Ybera. Quatro anos desenhando o superapp do Itaú pela Zup. Produto digital, design system e liderança de design desde 2008.",
    },
    projects: {
      title: "Projetos: cases de produto digital | Urlan Dipré",
      description: "Cases de produto de Urlan Dipré: o redesign do app ComproPay, que cortou o cadastro de 18 para 6 telas, e o Xbox All Access no superapp do Itaú.",
    },
    about: {
      title: "Sobre Urlan Dipré: Design Lead e Product Designer",
      description:
        "Trajetória de Urlan Dipré: Design Lead no Grupo Ybera, ex-Zup no superapp do Itaú, em produto digital desde 2008. Vila Velha, ES.",
    },
    contact: {
      title: "Contato: projetos de produto digital | Urlan Dipré",
      description: "Fale com Urlan Dipré sobre um projeto de produto digital ou design system. Resposta por e-mail, WhatsApp ou LinkedIn.",
    },
  },
  hero: {
    title: ["Oi, eu sou", "o Urlan"],
    tag: "Aberto a projetos",
    meta: [["Design Lead, ", "Grupo Ybera"], ["Produto digital desde ", "2008"]],
    photoAlt: "Retrato em preto e branco de Urlan Dipré, de óculos e bigode, com metade do rosto na sombra",
  },
  intro: {
    label: "quer saber mais?",
    statement: "Desenho produtos digitais e ajudo times a cuidar deles depois do lançamento.",
    facts: [
      { k: "Aberto a", v: "Projetos freelance", lead: true },
      { k: "Agora", v: "Design Lead, Grupo Ybera" },
      { k: "Antes", v: "Zup, no superapp do Itaú" },
    ],
    more: "Mais sobre mim",
    copy: "Copiar e-mail",
    copied: "E-mail copiado",
    localTime: "hora local",
  },
  work: {
    label: "favoritos recentes",
    title: "Cases",
    read: "Ler o case",
    cursor: "Abrir",
  },
  systemSection: {
    title: "Este site é um design system. Mexa nele.",
    body: "Cor, tipo, espaço e canto: poucas decisões com nome. Mude uma e o site inteiro responde. É como entrego produto: decisões que o time reusa, não telas soltas.",
    open: "Abrir o painel",
    groups: { color: "Cor", type: "Tipo", space: "Espaço", radius: "Canto" },
    sample: "Produto",
  },
  marquee: { text: "Vamos conversar", chip: "Sobre" },
  udlabs: {
    title: "Precisa de um site?",
    body: "Além de produtos digitais, também desenvolvo sites para negócios.",
    link: "Conhecer o UD Labs",
  },
  how: {
    title: "Como trabalho",
    lede: "Cada projeto tem seu caminho. Estes são os passos que costumo seguir.",
    youGet: "Você recebe",
    steps: [
      { h: "Entender", p: "Ouço quem usa e quem atende: avaliações das lojas, dados de uso, suporte e entrevistas.", get: "Uma visão mais clara do problema" },
      { h: "Priorizar", p: "Escolho com o time o que resolver primeiro e o que fica para depois.", get: "Prioridades para o projeto" },
      { h: "Desenhar e testar", p: "Monto protótipos no Figma e, sempre que possível, testo com usuários antes do desenvolvimento.", get: "Aprendizados para orientar o desenvolvimento" },
      { h: "Entregar", p: "Componentes, tokens e documentação prontos para o time construir.", get: "Componentes que o time pode reutilizar" },
      { h: "Acompanhar", p: "Sigo junto até o lançamento e ajusto com o que os dados mostram.", get: "Ajustes a partir do uso real" },
    ],
    ai: "Uso IA para apoiar pesquisa, protótipos e documentação. Reviso o resultado antes de compartilhar com o time.",
  },
  exp: {
    title: "Experiência",
    present: "hoje",
    jobs: [
      { co: "Grupo Ybera", role: "Design Lead", from: "2025", to: "" },
      { co: "Zup Innovation", role: "Senior Product Designer", from: "2021", to: "2025", p: "Superapp do Itaú: fluxos, protótipos, design system e validação com dados." },
      { co: "UpperSoft & InPeace", role: "Design Lead", from: "2017", to: "2021", p: "Liderei o time em apps de prefeituras, saúde, educação e igrejas (InPeace)." },
      { co: "Easystem", role: "UX Designer", from: "2014", to: "2017" },
      { co: "Fivecom", role: "UI Designer e Front-end", from: "2011", to: "2014", p: "Sistemas e sites da Gazeta do ES e de uma plataforma de jornais online." },
      { co: "Exito Publicidade", role: "Web Designer", from: "2011", to: "2011" },
      { co: "Fusion Design", role: "Fundador e designer", from: "2008", to: "2011", p: "Meu estúdio: identidade visual, gráfico e web." },
    ] as Job[],
    eduTitle: "Formação e cursos",
    coursesTitle: "Cursos",
    edu: [
      { n: "Design de Produtos", o: "Universidade Vila Velha (UVV)" },
      { n: "Google UX Design", o: "Google" },
      { n: "IA aplicada ao UX/UI: melhores práticas", o: "EBAC" },
      { n: "Workshop IA/UX LAB", o: "UX Unicórnio" },
      { n: "Liderança", o: "Conquer" },
      { n: "Product Discovery", o: "PM3" },
      { n: "Métricas para produtos digitais", o: "Curso online" },
    ],
  },
  footer: {
    label: "ainda aqui?",
    workTitle: "Onde trabalhei",
    more: "Trajetória completa",
    cta: ["Vamos trabalhar", "juntos"],
    email: "E-mail",
  },
  projects: {
    title: "Projetos",
    lede: "Projetos, decisões e aprendizados ao longo do caminho.",
  },
  about: {
    title: "Urlan Maciel Dipré",
    statement: ["Desde 2008 desenhando produto.", "Hoje, liderando design."],
    word: "design",
    skillsLabel: "Especialidades",
    skills: [
      "Design de produto",
      "Design system",
      "Pesquisa e discovery",
      "Prototipagem",
      "Métricas de produto",
      "IA aplicada ao design",
      "Liderança de design",
    ],
    paras: [
      "De 2021 a 2025, pela Zup, desenhei jornadas no superapp do Itaú, usado por milhões de pessoas todo dia.",
      "Hoje sou Design Lead no Grupo Ybera. Gosto de organizar decisões de design para que o time consiga evoluir o produto junto.",
      "Moro em Vila Velha, ES. Fora do trabalho, gosto de passar tempo com a família e jogar com os amigos.",
    ],
    photoAlt: "Urlan Dipré sentado em um banco, de bigode, sorrindo, em preto e branco com os óculos em roxo",
  },
  contactPage: {
    title: ["Vamos", "conversar"],
    label: "escolha um canal",
    lede: "Tem um projeto ou uma ideia? Me conta um pouco sobre ela e a gente conversa.",
    channels: { email: "E-mail", whatsapp: "WhatsApp", linkedin: "LinkedIn" },
    fastest: "o mais rápido",
    copy: "Copiar",
    copied: "Copiado",
    photoAlt: "Urlan Dipré sentado em uma cadeira de couro, tomando café e sorrindo, em preto e branco com os óculos em roxo",
  },
  caseUi: {
    kind: "Estudo de caso",
    next: "Próximo case",
    back: "Todos os projetos",
    gallery: "Arraste ou role para ver o fluxo",
  },
  notFound: {
    title: "Esta página não existe.",
    p: "Confira o endereço ou volte para a página inicial.",
    a: "Voltar ao início",
  },
};

const en: typeof pt = {
  langName: "English",
  skip: "Skip to content",
  nav: { home: "Home", projects: "Projects", about: "About", contact: "Contact" },
  menu: "Menu",
  close: "Close",
  top: "Back to top",
  consent: {
    label: "Cookie notice",
    text: "I use Google Analytics to see which pages get read. It only measures after you accept.",
    accept: "Accept",
    decline: "Decline",
  },
  system: {
    open: "System",
    title: "This site's design system",
    intro: "Change the values. The whole page responds.",
    theme: "Theme",
    dark: "Dark",
    light: "Light",
    accent: "Accent",
    accents: { violeta: "Violet", laranja: "Orange", verde: "Green", azul: "Blue" },
    font: "Headline font",
    serif: "Serif",
    sans: "Sans",
    density: "Density",
    compact: "Compact",
    regular: "Default",
    loose: "Loose",
    radius: "Corners",
    inspect: "Inspect tokens",
    inspectHint: "Hover the page to see the token behind each element.",
    reset: "Reset to default",
  },
  meta: {
    home: {
      title: "Urlan Dipré — Design Lead & Product Designer",
      description:
        "Design Lead at Grupo Ybera. Four years designing Itaú's super app at Zup. Digital product, design systems and design leadership since 2008.",
    },
    projects: {
      title: "Projects: digital product case studies | Urlan Dipré",
      description: "Product case studies by Urlan Dipré: the ComproPay app redesign, which cut sign-up from 18 to 6 screens, and Xbox All Access inside Itaú's super app.",
    },
    about: {
      title: "About Urlan Dipré: Design Lead and Product Designer",
      description:
        "Urlan Dipré's path: Design Lead at Grupo Ybera, formerly at Zup on Itaú's super app, in digital product since 2008. Based in Vila Velha, Brazil.",
    },
    contact: {
      title: "Contact: digital product projects | Urlan Dipré",
      description: "Talk to Urlan Dipré about a digital product or design system project. Reach out by email, WhatsApp or LinkedIn.",
    },
  },
  hero: {
    title: ["Hi there,", "I'm Urlan"],
    tag: "Open to projects",
    meta: [["Design Lead, ", "Grupo Ybera"], ["Digital product since ", "2008"]],
    photoAlt: "Black and white portrait of Urlan Dipré, with glasses and a moustache, half his face in shadow",
  },
  intro: {
    label: "want to know more?",
    statement: "I design digital products and help teams look after them beyond launch.",
    facts: [
      { k: "Open to", v: "Freelance projects", lead: true },
      { k: "Now", v: "Design Lead, Grupo Ybera" },
      { k: "Before", v: "Zup, on Itaú's super app" },
    ],
    more: "More about me",
    copy: "Copy email",
    copied: "Email copied",
    localTime: "local time",
  },
  work: {
    label: "recent favourites",
    title: "Case studies",
    read: "Read the case study",
    cursor: "Open",
  },
  systemSection: {
    title: "This site is a design system. Play with it.",
    body: "Color, type, space and corner: a few named decisions. Change one and the whole site responds. That's how I ship product: decisions the team reuses, not loose screens.",
    open: "Open the panel",
    groups: { color: "Color", type: "Type", space: "Space", radius: "Corner" },
    sample: "Product",
  },
  marquee: { text: "Let's talk", chip: "About" },
  udlabs: {
    title: "Need a website?",
    body: "Besides digital products, I also build websites for businesses.",
    link: "Discover UD Labs",
  },
  how: {
    title: "How I work",
    lede: "Every project is different. These are the steps I usually follow.",
    youGet: "You get",
    steps: [
      { h: "Understand", p: "I listen to the people who use it and the people who support it: store reviews, usage data, support tickets and interviews.", get: "A clearer view of the problem" },
      { h: "Prioritize", p: "With the team, I choose what to solve first and what can wait.", get: "Priorities for the project" },
      { h: "Design and test", p: "I build prototypes in Figma and, whenever possible, test them with users before development.", get: "Findings to guide development" },
      { h: "Deliver", p: "Components, tokens and documentation ready for the team to build.", get: "Components the team can reuse" },
      { h: "Follow through", p: "I stay with the team through launch and adjust based on what the data shows.", get: "Adjustments based on real use" },
    ],
    ai: "I use AI to support research, prototyping and documentation, and review the results before sharing them with the team.",
  },
  exp: {
    title: "Experience",
    present: "now",
    jobs: [
      { co: "Grupo Ybera", role: "Design Lead", from: "2025", to: "" },
      { co: "Zup Innovation", role: "Senior Product Designer", from: "2021", to: "2025", p: "Itaú's super app: flows, prototypes, design system and data-backed validation." },
      { co: "UpperSoft & InPeace", role: "Design Lead", from: "2017", to: "2021", p: "Led the team on apps for city governments, health, education and churches (InPeace)." },
      { co: "Easystem", role: "UX Designer", from: "2014", to: "2017" },
      { co: "Fivecom", role: "UI Designer & Front-end", from: "2011", to: "2014", p: "Systems and sites for Gazeta do ES and a platform for online newspapers." },
      { co: "Exito Publicidade", role: "Web Designer", from: "2011", to: "2011" },
      { co: "Fusion Design", role: "Founder & designer", from: "2008", to: "2011", p: "My own studio: visual identity, print and web." },
    ],
    eduTitle: "Education and courses",
    coursesTitle: "Courses",
    edu: [
      { n: "Product Design", o: "Universidade Vila Velha (UVV)" },
      { n: "Google UX Design", o: "Google" },
      { n: "AI applied to UX/UI: best practices", o: "EBAC" },
      { n: "AI/UX LAB Workshop", o: "UX Unicórnio" },
      { n: "Leadership", o: "Conquer" },
      { n: "Product Discovery", o: "PM3" },
      { n: "Metrics for digital products", o: "Online course" },
    ],
  },
  footer: {
    label: "still here?",
    workTitle: "Where I've worked",
    more: "Full background",
    cta: ["Let's work", "together"],
    email: "Email",
  },
  projects: {
    title: "Projects",
    lede: "Projects, decisions and lessons along the way.",
  },
  about: {
    title: "Urlan Maciel Dipré",
    statement: ["Designing products since 2008.", "Leading design today."],
    word: "design",
    skillsLabel: "Specialties",
    skills: [
      "Product design",
      "Design systems",
      "Research and discovery",
      "Prototyping",
      "Product metrics",
      "AI applied to design",
      "Design leadership",
    ],
    paras: [
      "From 2021 to 2025, at Zup, I designed journeys in Itaú's super app, used by millions of people every day.",
      "Today I'm Design Lead at Grupo Ybera. I enjoy bringing design decisions together so the team can keep improving the product together.",
      "I live in Vila Velha, Brazil. Outside work, I enjoy spending time with family and playing games with friends.",
    ],
    photoAlt: "Urlan Dipré seated on a stool, with a moustache, smiling, in black and white with purple glasses",
  },
  contactPage: {
    title: ["Let's", "talk"],
    label: "pick a channel",
    lede: "Have a project or an idea? Tell me a little about it and let's talk.",
    channels: { email: "Email", whatsapp: "WhatsApp", linkedin: "LinkedIn" },
    fastest: "fastest",
    copy: "Copy",
    copied: "Copied",
    photoAlt: "Urlan Dipré seated in a leather office chair, holding a coffee mug and smiling, in black and white with purple glasses",
  },
  caseUi: {
    kind: "Case study",
    next: "Next case study",
    back: "All projects",
    gallery: "Drag or scroll to see the flow",
  },
  notFound: {
    title: "This page doesn't exist.",
    p: "Check the address or head back to the home page.",
    a: "Back to home",
  },
};

export const dict: Record<Lang, typeof pt> = { pt, en };
export const t = (lang: Lang) => dict[lang];
export const other = (lang: Lang): Lang => (lang === "pt" ? "en" : "pt");
