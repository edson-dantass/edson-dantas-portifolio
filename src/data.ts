// Todo o conteúdo do site fica aqui. Para mudar um texto, um projeto ou uma experiência,
// edite só este arquivo. Nas introduções, o que estiver entre **asteriscos** fica em negrito.

export const perfil = {
  nome: "Edson Dantas",
  github: "edson-dantass",
  // Coloque a foto em public/foto.jpg e troque null por "/foto.jpg".
  foto: null as string | null,
  frase: "Engenheiro de Software apaixonado por criar interfaces digitais intuitivas e soluções inovadoras.",
  // Linhas do título principal; o destaque aparece em itálico (Instrument Serif).
  titulo: { linhas: ["Desenvolvedor", "Front-End &"], destaque: "Full Stack" },
  local: "Brasil · Remoto",
  disponivel: true,
  cracha: { rotulo: "DEV · UX/UI", id: "ID · 2026", area: "FRONT & UX" },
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
export const secoes = {
  experiencia: { numero: "01", titulo: "Experiência", legenda: "Onde trabalhei e o que construí." },
  projetos: { numero: "02", titulo: "Projetos", legenda: "Produtos que tirei do papel." },
  formacao: { numero: "03", titulo: "Formação", legenda: "Faculdade, cursos e idiomas." },
  contato: { numero: "04", titulo: "Contato", legenda: "Vamos tirar sua ideia do papel." },
};

export const introducoes = {
  experiencia:
    "Há mais de 6 anos desenvolvo interfaces com **React** e **TypeScript**. Hoje trabalho no **GreenMile Live**, plataforma de logística da Descartes, e também atuo como **Full Stack** com **Node.js** e **Java**.",
  projetos:
    "Fora da empresa, crio produtos do zero ao deploy: **sites** com identidade visual própria, **sistemas** com painel administrativo e **apps** publicados nas lojas.",
  formacao:
    "Estou concluindo **Análise e Desenvolvimento de Sistemas** e me mantenho atualizado com os cursos de **UI/UX** da Origamid e as trilhas de **Front-End** e **Back-End** da Rocketseat.",
};

export type Experiencia = {
  empresa: string;
  cargo: string;
  periodo: string;
  atual?: boolean;
  descricao: string;
  tags: string[];
};

export const experiencias: Experiencia[] = [
  {
    empresa: "Descartes Systems Group",
    cargo: "Desenvolvedor Front-End / Full Stack",
    periodo: "2021 – atual",
    atual: true,
    descricao:
      "GreenMile Live, plataforma de roteirização e monitoramento de entregas. Deixei a tela principal 60% a 70% mais rápida e construo a biblioteca de componentes One Face UI.",
    tags: ["React", "TypeScript", "Leaflet", "Storybook", "Jest", "Cypress", "Java"],
  },
  {
    empresa: "Infinity School",
    cargo: "Professor de Desenvolvimento Web",
    periodo: "2023 – 25",
    descricao:
      "Aulas de HTML, CSS, JavaScript, TypeScript, React, React Native e Node.js, do básico ao avançado, para turmas do curso Full Stack.",
    tags: ["React", "React Native", "Node", "TypeScript"],
  },
  {
    empresa: "Rav Tecnologia",
    cargo: "Desenvolvedor Full Stack",
    periodo: "2021",
    descricao:
      "Flow, sistema de acompanhamento de máquinas em tempo real, com dashboards e gráficos de dados operacionais.",
    tags: ["React", "TypeScript", "Redux", "Ant Design", "Java", "Spring Boot"],
  },
  {
    empresa: "Cogerh",
    cargo: "Desenvolvedor Full Stack",
    periodo: "2021",
    descricao:
      "Evolução de sistemas internos, como o de chamado eletrônico, e manutenção do portal da intranet.",
    tags: ["Java", "Spring Boot", "JSP", "WordPress"],
  },
  {
    empresa: "Objective TI",
    cargo: "Desenvolvedor Full Stack",
    periodo: "2019 – 21",
    descricao:
      "ERP interno e e-commerce com personalização de produtos em 3D. Levei o Figma para a empresa e acabei com o retrabalho de telas reprovadas.",
    tags: ["React", "Node", "PHP", "Three.js", "Figma"],
  },
];

export type Projeto = {
  nome: string;
  descricao: string;
  imagem: string;
  link?: string;
  tags: string[];
};

export const projetos: Projeto[] = [
  {
    nome: "Line Blend",
    descricao:
      "Loja de moda masculina com catálogo, busca, carrinho e área do cliente. Identidade visual premium pensada para a marca.",
    imagem: "/projetos/line-blend_home.webp",
    link: "https://lb-app-bay.vercel.app/",
    tags: ["Next.js", "Tailwind", "UI Design"],
  },
  {
    nome: "Agillizaí",
    descricao:
      "Pedidos em festas e eventos sem fila: app publicado na App Store e no Google Play, app do operador com QR code e painel administrativo.",
    imagem: "/projetos/agillizai_home.webp",
    link: "https://agillizai.com.br",
    tags: ["React Native", "Expo", "React", "NestJS"],
  },
  {
    nome: "Portais de Câmaras e Prefeituras",
    descricao:
      "Três portais vendidos para municípios do Ceará, com painel para o cliente publicar notícias e documentos. Servidor, domínio e manutenção por minha conta.",
    imagem: "/projetos/cms-pacatuba_home.webp",
    tags: ["Next.js", "Node", "Docker", "Nginx"],
  },
];

export const formacao = [
  {
    nivel: "Tecnólogo",
    titulo: "Análise e Desenvolvimento de Sistemas",
    instituicao: "Estácio",
    periodo: "Conclusão em 2027",
  },
  {
    nivel: "Técnico",
    titulo: "Técnico em Informática",
    instituicao: "EEEP Professor César Campelo",
    periodo: "2017 – 2019",
  },
];

export const cursos = [
  { nome: "UI/UX, Web Design, React, Next.js e TypeScript", escola: "Origamid", detalhe: "Certificados" },
  { nome: "Trilhas de Front-End e Back-End, Clean Architecture e DDD", escola: "Rocketseat", detalhe: "Formação livre" },
];

export const idiomas = [
  { idioma: "Português", nivel: "Nativo" },
  { idioma: "Inglês", nivel: "Técnico (leitura)" },
];

export const contato = {
  texto: "Estou disponível para novos projetos. Me conte sua ideia e marcamos uma conversa.",
};
