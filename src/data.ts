// Todo o conteúdo do site fica aqui. Para mudar um texto, um projeto ou uma experiência,
// edite só este arquivo. Nas introduções, o que estiver entre **asteriscos** fica em negrito.

export const perfil = {
  nome: "Edson Dantas",
  github: "edson-dantass",
  // Coloque a foto em public/foto.jpg e troque null por "/foto.jpg".
  foto: "/foto.jpg" as string | null, // TODO: trocar pela foto original (esta foi recortada de um print)
  frase: "Engenheiro de Software apaixonado por criar interfaces digitais intuitivas e soluções inovadoras.",
  // Linhas do título principal; o destaque aparece em itálico (Instrument Serif).
  titulo: { linhas: ["Desenvolvedor", "Front-End &"], destaque: "Full Stack" },
  local: "Brasil · Remoto",
  disponivel: true,
  cracha: { rotulo: "DEV · UX/UI", id: "ID · 2026", area: "FRONT & FULL STACK" },
  email: "edson.dantass@outlook.com",
  links: {
    github: "https://github.com/edson-dantass",
    linkedin: "https://www.linkedin.com/in/edson-dantas-dev",
    freelas: "#", // TODO: link do perfil no 99Freelas
  },
};

// Seção "Olá": manifesto (parte escura + parte cinza) e as pílulas de habilidades ao redor.
export const ola = {
  rotulo: "/ Olá!",
  forte: "meu foco é unir estratégia clara, design intencional e código limpo",
  suave: "para criar experiências que resolvem problemas reais",
};

export type Habilidade = {
  nome: string;
  icone: "bolt" | "pen" | "code" | "layers" | "terminal" | "acessibilidade";
  cor: string;
};

// As três primeiras ficam à esquerda do texto; as outras três, à direita.
export const habilidades: Habilidade[] = [
  { nome: "Product Design", icone: "bolt", cor: "bg-[#6b3412]" },
  { nome: "UX/UI Design", icone: "pen", cor: "bg-azul-700" },
  { nome: "Front-End React", icone: "code", cor: "bg-[#1d2230]" },
  { nome: "Design Systems", icone: "layers", cor: "bg-azul-900" },
  { nome: "TypeScript & Node", icone: "terminal", cor: "bg-[#4a5578]" },
  { nome: "Acessibilidade", icone: "acessibilidade", cor: "bg-azul-500" },
];

// Cabeçalho lateral de cada seção: número no hexágono, título e uma legenda curta.

// Cabeçalho da seção de formação. No subtítulo, **asteriscos** ficam em negrito.
export const formacaoCabecalho = {
  rotulo: "/ Base & Evolução",
  titulo: "Formação",
  destaque: "Contínua",
  subtitulo:
    "Minha formação acadêmica em **Análise e Desenvolvimento de Sistemas** se soma a certificações e especializações contínuas em **Front-End** e **UX/UI Design**.",
};

// Cabeçalho da seção de experiência (trajetória). No subtítulo, **asteriscos** ficam em negrito.
export const trajetoriaCabecalho = {
  rotulo: "/ Carreira & Impacto",
  titulo: "Trajetória",
  destaque: "do Figma à Produção",
  subtitulo:
    "Desenvolvo interfaces escaláveis utilizando **React**, **TypeScript** e **Node** em sistemas B2B e produtos digitais.",
  chamada: "Vamos construir algo",
};

// Cabeçalho da seção de projetos. No subtítulo, **asteriscos** ficam em negrito.
export const projetosCabecalho = {
  rotulo: "/ Projetos em Foco",
  titulo: "Soluções",
  destaque: "em Produção",
  subtitulo: "Casos selecionados onde **código limpo** e **arquitetura visual** trabalham juntos.",
};

// Filtros da seção de projetos ("Todos" mostra tudo).
export const categoriasProjeto = ["Front-End", "UX/UI"] as const;
export type CategoriaProjeto = (typeof categoriasProjeto)[number];


export type Experiencia = {
  empresa: string;
  sigla: string; // letra no quadradinho que faz as vezes de logo
  corLogo: string;
  cargo: string;
  local: string;
  periodo: string;
  atual?: boolean;
  // Anotação "à mão" na linha que sai deste card em direção ao próximo (no último, ao botão).
  transicao: string;
  descricao: string;
  tags: string[];
};

export const experiencias: Experiencia[] = [
  {
    empresa: "Descartes Systems Group",
    sigla: "D",
    corLogo: "bg-azul-900",
    cargo: "Desenvolvedor Front-End / Full Stack",
    local: "Remoto",
    periodo: "Nov 2021 — Atual",
    transicao: "// liderança técnica",
    atual: true,
    descricao:
      "GreenMile Live, plataforma de roteirização e monitoramento de entregas. Deixei a tela principal 60% a 70% mais rápida e construo a biblioteca de componentes One Face UI.",
    tags: ["React", "TypeScript", "Leaflet", "Storybook", "Jest", "Cypress", "Java"],
  },
  {
    empresa: "Infinity School",
    sigla: "I",
    corLogo: "bg-[#1d2230]",
    cargo: "Professor de Desenvolvimento Web",
    local: "Fortaleza CE",
    periodo: "Jul 2023 — Jul 2025",
    transicao: "// compartilhando conhecimento",
    descricao:
      "Aulas de HTML, CSS, JavaScript, TypeScript, React, React Native e Node.js, do básico ao avançado, para turmas do curso Full Stack.",
    tags: ["React", "React Native", "Node", "TypeScript"],
  },
  {
    empresa: "Rav Tecnologia",
    sigla: "R",
    corLogo: "bg-azul-700",
    cargo: "Desenvolvedor Full Stack",
    local: "Fortaleza CE",
    periodo: "Jul 2021 — Nov 2021",
    transicao: "// dados em tempo real",
    descricao:
      "Flow, sistema de acompanhamento de máquinas em tempo real, com dashboards e gráficos de dados operacionais.",
    tags: ["React", "TypeScript", "Redux", "Ant Design", "Java", "Spring Boot"],
  },
  {
    empresa: "Cogerh",
    sigla: "C",
    corLogo: "bg-azul-500",
    cargo: "Desenvolvedor Full Stack",
    local: "Fortaleza CE",
    periodo: "Fev 2021 — Jun 2021",
    transicao: "// evolução na stack",
    descricao:
      "Evolução de sistemas internos, como o de chamado eletrônico, e manutenção do portal da intranet.",
    tags: ["Java", "Spring Boot", "JSP", "WordPress"],
  },
  {
    empresa: "Objective TI",
    sigla: "O",
    corLogo: "bg-azul-700",
    cargo: "Desenvolvedor Full Stack",
    local: "Fortaleza CE",
    periodo: "Jul 2019 — Jan 2021",
    transicao: "", // última linha (até o botão) fica sem anotação
    descricao:
      "ERP interno e e-commerce com personalização de produtos em 3D. Levei o Figma para a empresa e acabei com o retrabalho de telas reprovadas.",
    tags: ["React", "Node", "PHP", "Three.js", "Figma"],
  },
];

export type Projeto = {
  nome: string;
  rotulo: string; // linha azul acima do nome, ex.: "Front-End · React"
  categorias: CategoriaProjeto[];
  descricao: string;
  imagem: string;
  link?: string;
  tags: string[];
};

export const projetos: Projeto[] = [
  {
    nome: "Line Blend",
    rotulo: "UX/UI Design · Next.js",
    categorias: ["Front-End", "UX/UI"],
    descricao:
      "Loja de moda masculina com catálogo, busca, carrinho e área do cliente. Identidade visual premium pensada para a marca.",
    imagem: "/projetos/line-blend_home.webp",
    link: "https://lb-app-bay.vercel.app/",
    tags: ["Next.js", "Tailwind", "UI Design"],
  },
  {
    nome: "Agillizaí",
    rotulo: "Mobile · React Native",
    categorias: ["Front-End"],
    descricao:
      "Pedidos em festas e eventos sem fila: app publicado na App Store e no Google Play, app do operador com QR code e painel administrativo.",
    imagem: "/projetos/agillizai_home.webp",
    link: "https://agillizai.com.br",
    tags: ["React Native", "Expo", "React", "NestJS"],
  },
  {
    nome: "Portais de Câmaras e Prefeituras",
    rotulo: "Full Stack · Next.js",
    categorias: ["Front-End"],
    descricao:
      "Três portais vendidos para municípios do Ceará, com painel para o cliente publicar notícias e documentos. Servidor, domínio e manutenção por minha conta.",
    imagem: "/projetos/cms-pacatuba_home.webp",
    tags: ["Next.js", "Node", "Docker", "Nginx"],
  },
];

export type Formacao = {
  instituicao: string;
  curso: string;
  periodo: string;
  icone: "capelo" | "escola";
  nota?: string;
  descricao?: string;
};

export const formacao: Formacao[] = [
  {
    instituicao: "Estácio",
    curso: "Tecnólogo, Análise e Desenvolvimento de Sistemas",
    periodo: "fev. de 2020 – 2027 (previsão)",
    icone: "capelo",
    nota: "Média geral acima de 8,5",
    descricao: "Melhor desempenho nas disciplinas de lógica de programação e desenvolvimento web.",
  },
  {
    instituicao: "EEEP Professor César Campelo",
    curso: "Ensino Médio integrado ao Técnico, Informática",
    periodo: "jan. de 2018 – dez. de 2019",
    icone: "escola",
  },
];

// Certificados. Data de emissão, código e link são opcionais: só aparecem se preenchidos.
export type Certificado = {
  titulo: string;
  emissor: string;
  cursos: string;
  emitida?: string; // ex.: "set. de 2024"
  codigo?: string;
  link?: string;
};

export const certificados: Certificado[] = [
  {
    titulo: "Front-End com React & TypeScript",
    emissor: "Origamid",
    cursos: "JavaScript Completo ES6, React, TypeScript, Redux e Next.js",
    codigo: "00000000", // TODO: código real da credencial
    link: "#", // TODO: link da credencial
  },
  {
    titulo: "UI Design & Web Design",
    emissor: "Origamid",
    cursos: "Cursos de UI Design e Web Design",
    codigo: "00000000", // TODO: código real da credencial
    link: "#", // TODO: link da credencial
  },
];

// Seção de contato: cabeçalho, texto ao lado e o formulário em 3 etapas.
export const contatoCabecalho = {
  rotulo: "/ Contato",
  titulo: "Estou disponível para",
  destaque: "novos projetos",
  texto: "Responda 3 passos rápidos para alinharmos sua necessidade, sem formulários longos ou burocracia.",
};

export type OpcaoContato = {
  id: string;
  titulo: string;
  descricao: string;
  icone: "code" | "pen" | "rocket" | "briefcase" | "sparkles" | "wrench" | "users" | "compass";
};

// Etapa 1: com o que a pessoa precisa de ajuda.
export const necessidades: OpcaoContato[] = [
  { id: "front-end", titulo: "Front-End", descricao: "React, TypeScript e performance", icone: "code" },
  { id: "ux-ui", titulo: "UX/UI & Design System", descricao: "Figma, fluxos e componentes", icone: "pen" },
  { id: "produto", titulo: "Produto Completo", descricao: "Do design ao código em produção", icone: "rocket" },
  { id: "vaga", titulo: "Vaga ou Consultoria", descricao: "CLT, PJ ou alocação em time", icone: "briefcase" },
];

// Etapa 2: qual é o objetivo.
export const objetivos: OpcaoContato[] = [
  { id: "do-zero", titulo: "Criar algo do zero", descricao: "Site, sistema ou app novo", icone: "sparkles" },
  { id: "melhorar", titulo: "Melhorar o que já existe", descricao: "Visual, performance ou novas telas", icone: "wrench" },
  { id: "time", titulo: "Reforçar meu time", descricao: "Alguém para somar no dia a dia", icone: "users" },
  { id: "explorando", titulo: "Ainda estou explorando", descricao: "Quero entender o caminho", icone: "compass" },
];
