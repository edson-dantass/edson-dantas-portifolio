// Todo o conteúdo do site fica aqui. Para mudar um texto, um projeto ou uma experiência,
// edite só este arquivo. Nas introduções, o que estiver entre **asteriscos** fica em negrito.

export const perfil = {
  nome: "Edson Dantas",
  github: "edson-dantass",
  // Coloque a foto em public/foto.jpg e troque null por "/foto.jpg".
  foto: "/foto.jpg" as string | null, // recorte da foto original (Front End Day Fortaleza)
  frase: "Desenvolvedor com mais de 6 anos criando interfaces rápidas, bem pensadas e fáceis de usar.",
  // Linhas do título principal; o destaque aparece em itálico (Instrument Serif).
  titulo: { linhas: ["Desenvolvedor", "Front-End &"], destaque: "Full Stack" },
  local: "Fortaleza, CE · Remoto",
  disponivel: true,
  cracha: { id: "ID · 2026", area: "FRONT & FULL STACK" },
  email: "edson.dantass@outlook.com",
  links: {
    github: "https://github.com/edson-dantass",
    linkedin: "https://www.linkedin.com/in/edson-dantas-dev",
    freelas: "https://www.99freelas.com.br/user/edson.dantass",
  },
};

// Seção "Olá": manifesto (parte escura + parte cinza) e as pílulas de habilidades ao redor.
export const ola = {
  rotulo: "/ Olá!",
  forte: "meu foco é unir interfaces bem pensadas e um back‑end sólido",
  suave: "para entregar produtos completos que resolvem problemas reais",
};

export type Habilidade = {
  nome: string;
  icone: "bolt" | "pen" | "code" | "terminal" | "server" | "users";
  cor: string;
};

// As três primeiras ficam à esquerda do texto; as outras três, à direita.
export const habilidades: Habilidade[] = [
  { nome: "Performance", icone: "bolt", cor: "bg-[#6b3412]" },
  { nome: "UI/UX Design", icone: "pen", cor: "bg-azul-700" },
  { nome: "React & TypeScript", icone: "code", cor: "bg-[#1d2230]" },
  { nome: "Node.js & APIs", icone: "terminal", cor: "bg-azul-900" },
  { nome: "Java & Spring Boot", icone: "server", cor: "bg-[#4a5578]" },
  { nome: "Liderança Técnica", icone: "users", cor: "bg-azul-500" },
];

// Cabeçalho lateral de cada seção: número no hexágono, título e uma legenda curta.

// Cabeçalho da seção de formação. No subtítulo, **asteriscos** ficam em negrito.
export const formacaoCabecalho = {
  rotulo: "/ Base & Evolução",
  titulo: "Formação",
  destaque: "Contínua",
  subtitulo:
    "Estou concluindo **Análise e Desenvolvimento de Sistemas** e sigo estudando sempre, com cursos de **Front-End**, **Back-End** e **UI/UX Design**.",
};

// Cabeçalho da seção de experiência (trajetória). No subtítulo, **asteriscos** ficam em negrito.
export const trajetoriaCabecalho = {
  rotulo: "/ Carreira & Impacto",
  titulo: "Trajetória",
  destaque: "do Figma à Produção",
  subtitulo:
    "Construo produtos de ponta a ponta com **React**, **TypeScript**, **Node.js** e **Java**, do banco de dados ao deploy, em sistemas B2B e produtos digitais.",
  chamada: "Vamos construir algo",
};

// Cabeçalho da seção de projetos. No subtítulo, **asteriscos** ficam em negrito.
export const projetosCabecalho = {
  rotulo: "/ Projetos em Foco",
  titulo: "Soluções",
  destaque: "em Produção",
  subtitulo: "Casos selecionados onde **front-end**, **back-end** e **design** trabalham juntos.",
};

// Filtros da seção de projetos ("Todos" mostra tudo).
export const categoriasProjeto = ["Front-End", "Full Stack", "UX/UI"] as const;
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
    cargo: "Desenvolvedor Full Stack",
    local: "Fortaleza CE · Remoto",
    periodo: "Nov 2021 — Atual",
    transicao: "// liderança técnica",
    atual: true,
    descricao:
      "GreenMile Live, plataforma de roteirização e monitoramento de entregas. Deixei a tela principal 60% a 70% mais rápida, contribuo com a biblioteca One Face UI e atuo em serviços Java/Spring Boot.",
    tags: ["React", "TypeScript", "Leaflet", "Storybook", "Cypress", "Java", "Spring Boot"],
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
      "ERP interno e e-commerce com personalização de produtos em 3D. Levei o Figma para a empresa e reduzi o retrabalho de telas reprovadas.",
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
      "Estudo de UI de uma loja de moda masculina: catálogo, busca, carrinho e área do cliente, com identidade visual premium. Projeto só de front-end.",
    imagem: "/projetos/line-blend_home.webp",
    link: "https://lb-app-bay.vercel.app/",
    tags: ["Next.js", "Tailwind", "UI Design"],
  },
  {
    nome: "Agillizaí",
    rotulo: "Full Stack · React Native",
    categorias: ["Front-End", "Full Stack"],
    descricao:
      "Pedidos em festas e eventos sem fila: app publicado na App Store e no Google Play, app do operador com QR code e painel administrativo.",
    imagem: "/projetos/agillizai_home.webp",
    link: "https://agillizai.com.br",
    tags: ["React Native", "Expo", "React", "NestJS"],
  },
  {
    nome: "Portais de Câmaras e Prefeituras",
    rotulo: "Full Stack · Next.js",
    categorias: ["Front-End", "Full Stack"],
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

// Certificados (do mais recente ao mais antigo). Data, código e link vêm das credenciais da Origamid.
export type Certificado = {
  titulo: string;
  emissor: string;
  cursos?: string;
  emitida?: string; // ex.: "set. de 2024"
  codigo?: string;
  link?: string;
};

export const certificados: Certificado[] = [
  {
    titulo: "Front End & UX/UI Design",
    emissor: "Origamid",
    emitida: "set. de 2024",
    codigo: "1a297601",
    link: "https://www.origamid.com/certificate/1a297601",
  },
  {
    titulo: "Redux com React",
    emissor: "Origamid",
    emitida: "out. de 2022",
    codigo: "264a15f8",
    link: "https://www.origamid.com/certificate/264a15f8",
  },
  {
    titulo: "React Completo",
    emissor: "Origamid",
    emitida: "out. de 2021",
    codigo: "88cea84d",
    link: "https://www.origamid.com/certificate/88cea84d",
  },
  {
    titulo: "JavaScript Completo ES6",
    emissor: "Origamid",
    emitida: "jul. de 2021",
    codigo: "d8833eaa",
    link: "https://www.origamid.com/certificate/d8833eaa",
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
  icone: "code" | "terminal" | "rocket" | "briefcase" | "sparkles" | "wrench" | "users" | "compass";
};

// Etapa 1: com o que a pessoa precisa de ajuda.
export const necessidades: OpcaoContato[] = [
  { id: "front-end", titulo: "Front-End & UI/UX", descricao: "React, TypeScript, Figma e performance", icone: "code" },
  { id: "back-end", titulo: "Back-End & APIs", descricao: "Node.js, Java e banco de dados", icone: "terminal" },
  { id: "produto", titulo: "Produto Completo", descricao: "Front, back e deploy", icone: "rocket" },
  { id: "vaga", titulo: "Vaga ou Consultoria", descricao: "Vaga CLT remota ou consultoria", icone: "briefcase" },
];

// Etapa 2: qual é o objetivo.
export const objetivos: OpcaoContato[] = [
  { id: "do-zero", titulo: "Criar algo do zero", descricao: "Site, sistema ou app novo", icone: "sparkles" },
  { id: "melhorar", titulo: "Melhorar o que já existe", descricao: "Visual, performance ou novas telas", icone: "wrench" },
  { id: "time", titulo: "Reforçar meu time", descricao: "Alguém para somar no dia a dia", icone: "users" },
  { id: "explorando", titulo: "Ainda estou explorando", descricao: "Quero entender o caminho", icone: "compass" },
];
