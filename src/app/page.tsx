import Image from "next/image";
import {
  contato,
  cursos,
  experiencias,
  formacao,
  habilidades,
  idiomas,
  introducoes,
  ola,
  perfil,
  projetos,
  secoes,
  type Habilidade,
} from "@/data";
import { Container } from "@/components/Container";
import { Revelar } from "@/components/Revelar";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  AccessibilityIcon,
  ArrowUpRight,
  BadgeCheckIcon,
  BoltIcon,
  BookIcon,
  ChevronsDown,
  CodeIcon,
  LayersIcon,
  GithubIcon,
  LanguageIcon,
  LinkedinIcon,
  MapPinIcon,
  PenToolIcon,
  TerminalIcon,
} from "@/components/Icons";

const nav = [
  { href: "#ola", label: "Olá" },
  { href: "#projetos", label: "Projetos" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#formacao", label: "Formação" },
  { href: "#contato", label: "Contato" },
];

/* ---------- Peças reutilizáveis ---------- */

// Transforma "texto **negrito** texto" em JSX.
function TextoComDestaque({ texto, forte }: { texto: string; forte: string }) {
  return (
    <>
      {texto.split("**").map((trecho, i) =>
        i % 2 === 1 ? (
          <strong key={i} className={`font-semibold ${forte}`}>
            {trecho}
          </strong>
        ) : (
          trecho
        ),
      )}
    </>
  );
}

// Hexágono pequeno, o mesmo formato da foto do crachá, usado como marcador.
function HexMarcador({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`hexagon inline-block h-3.5 w-3 shrink-0 bg-brand ${className}`}
    />
  );
}

type Tom = "claro" | "cinza" | "escuro" | "preto";

const estilosTom: Record<
  Tom,
  {
    fundo: string;
    legenda: string;
    intro: string;
    forte: string;
    hexFundo: string;
    hexNumero: string;
  }
> = {
  claro: {
    fundo: "",
    legenda: "text-neutral-500 dark:text-neutral-400",
    intro: "text-neutral-600 dark:text-neutral-300",
    forte: "text-neutral-950 dark:text-white",
    hexFundo: "fill-brand/10 dark:fill-brand/20",
    hexNumero: "text-brand dark:text-brand-light",
  },
  cinza: {
    fundo: "bg-neutral-100 dark:bg-white/[0.03]",
    legenda: "text-neutral-500 dark:text-neutral-400",
    intro: "text-neutral-600 dark:text-neutral-300",
    forte: "text-neutral-950 dark:text-white",
    hexFundo: "fill-brand/10 dark:fill-brand/20",
    hexNumero: "text-brand dark:text-brand-light",
  },
  escuro: {
    fundo: "bg-neutral-900 text-white dark:bg-black/40",
    legenda: "text-neutral-400",
    intro: "text-neutral-400",
    forte: "text-white",
    hexFundo: "fill-brand/25",
    hexNumero: "text-brand-light",
  },
  preto: {
    fundo: "bg-black text-white",
    legenda: "text-neutral-400",
    intro: "text-neutral-400",
    forte: "text-white",
    hexFundo: "fill-brand/25",
    hexNumero: "text-brand-light",
  },
};

// Cabeçalho lateral: número dentro de um hexágono duplo (eco da foto do crachá),
// título e o traço azul do layout original.
function CabecalhoLateral({
  id,
  tom,
  numero,
  titulo,
  legenda,
}: {
  id: string;
  tom: Tom;
  numero: string;
  titulo: string;
  legenda: string;
}) {
  const estilo = estilosTom[tom];
  return (
    <header className="flex items-center gap-6 lg:sticky lg:top-24 lg:block lg:self-start">
      <div
        aria-hidden
        className="relative h-[92px] w-[80px] shrink-0 lg:h-[184px] lg:w-[160px]"
      >
        <svg
          viewBox="0 0 100 115"
          className="absolute inset-0 h-full w-full translate-x-[8%] translate-y-[6%]"
        >
          <polygon
            points="50,2 98,29.5 98,85.5 50,113 2,85.5 2,29.5"
            className={estilo.hexFundo}
          />
        </svg>
        <svg viewBox="0 0 100 115" className="absolute inset-0 h-full w-full">
          <polygon
            points="50,2 98,29.5 98,85.5 50,113 2,85.5 2,29.5"
            fill="none"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            className="stroke-brand"
          />
        </svg>
        <span
          className={`absolute inset-0 flex items-center justify-center text-3xl font-semibold tracking-tight lg:text-6xl ${estilo.hexNumero}`}
        >
          {numero}
        </span>
      </div>
      <div>
        <h2
          id={`titulo-${id}`}
          className="text-4xl font-semibold tracking-tight lg:mt-10 lg:text-5xl xl:text-6xl"
        >
          {titulo}
        </h2>
        <span
          aria-hidden
          className="mt-4 block h-1 w-10 rounded-full bg-brand"
        />
        <p className={`mt-4 text-base ${estilo.legenda}`}>{legenda}</p>
      </div>
    </header>
  );
}

// Layout comum das seções: cabeçalho lateral à esquerda, introdução e conteúdo à direita.
function Secao({
  id,
  intro,
  tom = "claro",
  children,
}: {
  id: keyof typeof secoes;
  intro?: string;
  tom?: Tom;
  children: React.ReactNode;
}) {
  const estilo = estilosTom[tom];
  return (
    <section
      id={id}
      aria-labelledby={`titulo-${id}`}
      className={`py-24 md:py-32 ${estilo.fundo}`}
    >
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] lg:gap-16">
        <CabecalhoLateral id={id} tom={tom} {...secoes[id]} />
        <div>
          {intro && (
            <p
              className={`mb-14 max-w-[680px] text-xl leading-snug md:mb-16 md:text-[26px] md:leading-[1.45] ${estilo.intro}`}
            >
              <TextoComDestaque texto={intro} forte={estilo.forte} />
            </p>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}

function BotoesSociais() {
  const base =
    "inline-flex h-11 items-center gap-2 rounded-full px-5 font-label text-[15px] font-semibold transition hover:-translate-y-0.5 hover:brightness-110";
  const externo = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <ul className="flex flex-wrap justify-center gap-3 lg:justify-start">
      <li>
        <a
          href={perfil.links.github}
          {...externo}
          className={`${base} bg-[#1d2230] text-white dark:bg-white dark:text-[#1d2230]`}
        >
          <GithubIcon className="h-[18px] w-[18px]" /> Github
        </a>
      </li>
      <li>
        <a
          href={perfil.links.linkedin}
          {...externo}
          className={`${base} bg-azul-700 text-white`}
        >
          <LinkedinIcon className="h-[18px] w-[18px]" /> Linkedin
        </a>
      </li>
      <li>
        <a
          href={perfil.links.freelas}
          {...externo}
          className={`${base} bg-azul-500 text-[#0e1b33]`}
        >
          <BoltIcon className="h-[18px] w-[18px]" /> 99freelas
        </a>
      </li>
    </ul>
  );
}

function Cracha() {
  return (
    <aside
      aria-label="Cartão de apresentação"
      className="relative w-[310px] shrink-0 pt-[130px] sm:w-[380px] sm:pt-[150px]"
    >
      {/* Cordão: duas fitas que se cruzam no prendedor */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
        className="absolute top-0 left-0 h-[134px] w-full sm:h-[154px]"
      >
        <polygon points="35,0 45,1 51,100 42,100" className="fill-[#4b8fdc]" />
        <polygon points="54,1 64,0 57,100 48,100" className="fill-[#2c5ea8]" />
      </svg>
      <span
        aria-hidden
        className="absolute top-[118px] left-1/2 z-10 h-4 w-11 -translate-x-1/2 rounded-full bg-neutral-200 shadow ring-2 ring-neutral-500 sm:top-[138px]"
      />

      <div className="relative -rotate-1 overflow-hidden rounded-[22px] bg-[#f1f3f8] text-center shadow-[0_40px_70px_-30px_rgba(31,76,155,0.45)] ring-1 ring-white dark:bg-[#131b2c] dark:ring-white/10">
        <div className="cracha-topo h-[96px] bg-linear-to-r from-azul-300 to-azul-500 pt-4 sm:h-[110px]">
          <span
            aria-hidden
            className="mx-auto block h-2.5 w-16 rounded-full bg-[#1d2230]/70"
          />
          <p className="mt-2.5 font-label text-sm tracking-[0.2em] text-[#1d2230]/80">
            {perfil.cracha.rotulo}
          </p>
        </div>

        <div className="hexagon relative z-10 mx-auto -mt-[44px] h-[134px] w-[120px] bg-white p-[5px] sm:-mt-[50px] sm:h-[160px] sm:w-[142px] dark:bg-[#1f2a40]">
          <div className="hexagon flex h-full w-full items-center justify-center bg-neutral-300 text-3xl font-semibold text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300">
            {perfil.foto ? (
              <Image
                src={perfil.foto}
                alt={perfil.nome}
                width={142}
                height={160}
                priority
                className="h-full w-full object-cover"
              />
            ) : (
              "ED"
            )}
          </div>
        </div>

        <p className="mt-6 text-2xl font-semibold tracking-tight sm:text-[26px]">
          {perfil.nome}
        </p>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-base text-neutral-600 sm:text-lg dark:text-neutral-400">
          <GithubIcon className="h-4 w-4" /> {perfil.github}
        </p>
        <p className="mx-auto mt-5 max-w-[300px] px-6 text-[15px] leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
          {perfil.frase}
        </p>
        <div className="mx-7 mt-6 flex items-center justify-between border-t border-neutral-300/70 pt-4 pb-6 font-label text-sm dark:border-white/10">
          <span className="text-neutral-600 dark:text-neutral-400">
            {perfil.cracha.id}
          </span>
          <span className="font-medium text-azul-700 dark:text-azul-300">
            {perfil.cracha.area}
          </span>
        </div>
      </div>
    </aside>
  );
}

const iconesHabilidade = {
  bolt: BoltIcon,
  pen: PenToolIcon,
  code: CodeIcon,
  layers: LayersIcon,
  terminal: TerminalIcon,
  acessibilidade: AccessibilityIcon,
};

// As pílulas ficam como se estivessem na superfície de uma bola em volta do texto:
// as do meio ficam retas e mais afastadas; as de cima e de baixo, mais perto do texto
// e inclinadas (pontas de fora para cima no topo, para baixo embaixo).
// "arco": deslocamento horizontal no desktop; "atraso": defasagem da flutuação.
const jeitoPilula = [
  "lg:translate-x-6 [animation-delay:0s]",
  "lg:-translate-x-4 [animation-delay:-2s]",
  "lg:translate-x-6 [animation-delay:-4s]",
  "lg:-translate-x-6 [animation-delay:-1s]",
  "lg:translate-x-4 [animation-delay:-3s]",
  "lg:-translate-x-6 [animation-delay:-5s]",
];

// De onde cada pílula "cai" (de-x/de-y) e como fica girada em 3D:
// giro = eixo vertical (mesmo ângulo em todas, só espelhado), inclina = no plano da tela,
// tomba = eixo horizontal (topo olha para cima, base para baixo).
const origemPilula = [
  { x: "-160px", y: "-90px", giro: "26deg", inclina: "5deg", tomba: "10deg" },
  { x: "-200px", y: "0px", giro: "26deg", inclina: "0deg", tomba: "0deg" },
  { x: "-160px", y: "90px", giro: "26deg", inclina: "-5deg", tomba: "-10deg" },
  { x: "160px", y: "-90px", giro: "-26deg", inclina: "-5deg", tomba: "10deg" },
  { x: "200px", y: "0px", giro: "-26deg", inclina: "0deg", tomba: "0deg" },
  { x: "160px", y: "90px", giro: "-26deg", inclina: "5deg", tomba: "-10deg" },
];

// Ordem em que caem, alternando os lados.
const ordemQueda = [0, 2, 4, 1, 3, 5];

function Pilula({
  habilidade,
  indice,
}: {
  habilidade: Habilidade;
  indice: number;
}) {
  const Icone = iconesHabilidade[habilidade.icone];
  const estilo = {
    "--de-x": origemPilula[indice].x,
    "--de-y": origemPilula[indice].y,
    "--giro": origemPilula[indice].giro,
    "--inclina": origemPilula[indice].inclina,
    "--tomba": origemPilula[indice].tomba,
    animationDelay: `${0.15 + ordemQueda[indice] * 0.12}s`,
  } as React.CSSProperties;
  return (
    <li className="pilula-cair" style={estilo}>
      <span className="pilula-3d block">
        <span
          className={`flutuar flex w-max items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-1.5 font-label text-[13px] font-semibold text-[#1d2230] shadow-[0_10px_30px_-12px_rgba(31,76,155,0.3)] ring-1 ring-black/[0.04] sm:gap-3 sm:py-2.5 sm:pr-6 sm:pl-2.5 sm:text-base dark:bg-[#18213a] dark:text-neutral-100 dark:ring-white/10 ${jeitoPilula[indice]}`}
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full text-white sm:h-9 sm:w-9 ${habilidade.cor}`}
          >
            <Icone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </span>
          {habilidade.nome}
        </span>
      </span>
    </li>
  );
}

/* ---------- Página ---------- */

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      {/* Manchas azuis de fundo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[1400px]"
      >
        <div className="absolute -top-40 left-1/3 h-[560px] w-[820px] rounded-full bg-sky-200/40 blur-3xl dark:bg-sky-900/20" />
        <div className="absolute top-[800px] -left-40 h-[560px] w-[560px] rounded-full bg-sky-200/30 blur-3xl dark:bg-sky-900/20" />
      </div>

      <header className="relative z-20">
        <Container className="flex items-center justify-end gap-9 pt-8">
          <nav aria-label="Principal">
            <ul className="hidden gap-9 text-[15px] font-medium text-neutral-800 md:flex dark:text-neutral-200">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition hover:text-azul-700 dark:hover:text-azul-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <span
            aria-hidden
            className="hidden h-7 w-px bg-neutral-300 md:block dark:bg-neutral-600"
          />
          <ThemeToggle />
        </Container>
      </header>

      <main className="relative z-10">
        {/* Apresentação */}
        <section
          id="inicio"
          aria-labelledby="titulo-principal"
          className="-mt-[68px] pb-12"
        >
          <Container className="grid justify-items-center gap-14 lg:grid-cols-[auto_minmax(0,1fr)] lg:justify-items-start lg:gap-24 xl:gap-36">
            <Cracha />
            <div className="flex flex-col justify-center text-center lg:pt-[150px] lg:text-left">
              <h1
                id="titulo-principal"
                className="text-[38px] leading-[1.06] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[58px] xl:text-[66px]"
              >
                {perfil.titulo.linhas.map((linha) => (
                  <span key={linha} className="block">
                    {linha}
                  </span>
                ))}
                <span className="destaque-serif block font-serif text-[1.05em] leading-[1] font-bold tracking-[-0.01em] text-azul-900 dark:text-azul-300">
                  {perfil.titulo.destaque}
                </span>
              </h1>

              <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-lg text-neutral-700 lg:justify-start dark:text-neutral-300">
                <li className="flex items-center gap-2">
                  <MapPinIcon className="h-5 w-5 text-azul-700 dark:text-azul-300" />{" "}
                  {perfil.local}
                </li>
                {perfil.disponivel && (
                  <>
                    <li
                      aria-hidden
                      className="hidden h-1 w-1 rounded-full sm:block bg-neutral-300 dark:bg-neutral-600"
                    />
                    <li className="flex items-center gap-2 rounded-full bg-azul-500/10 px-4 py-1.5 font-label text-[15px] font-medium text-azul-700 dark:bg-azul-500/20 dark:text-azul-300">
                      <BadgeCheckIcon className="h-4 w-4" /> Disponível para
                      projetos
                    </li>
                  </>
                )}
              </ul>

              <div className="mt-9">
                <BotoesSociais />
              </div>
            </div>
          </Container>
          <div className="mt-16 flex justify-center text-neutral-700 dark:text-neutral-300">
            <a
              href="#ola"
              aria-label="Ir para a próxima seção"
              className="animate-bounce"
            >
              <ChevronsDown className="h-6 w-6" />
            </a>
          </div>
        </section>

        {/* Olá: manifesto com as habilidades ao redor */}
        <section
          id="ola"
          aria-labelledby="titulo-ola"
          className="bg-[#f2f4f9] py-24 md:py-36 dark:bg-white/[0.03]"
        >
          <Container>
            <p
              id="titulo-ola"
              className="text-center font-label text-xl font-semibold text-azul-900 italic sm:text-2xl dark:text-azul-300"
            >
              {ola.rotulo}
            </p>
            <Revelar className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,680px)_1fr] lg:gap-16 xl:gap-28">
              <h2 className="text-center text-[30px] leading-[1.2] font-bold tracking-[-0.03em] text-[#16181d] sm:text-[40px] lg:order-2 xl:text-[48px] dark:text-white">
                {ola.forte}{" "}
                <span className="text-[#4a4f5c] dark:text-[#9aa3b5]">
                  {ola.suave}
                </span>
              </h2>
              <ul
                aria-label="Áreas de atuação"
                className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:order-1 lg:flex-col lg:items-end lg:gap-12"
              >
                {habilidades.slice(0, 3).map((h, i) => (
                  <Pilula key={h.nome} habilidade={h} indice={i} />
                ))}
              </ul>
              <ul
                aria-label="Mais áreas de atuação"
                className="-mt-9 flex flex-wrap justify-center gap-3 sm:gap-4 lg:order-3 lg:mt-0 lg:flex-col lg:items-start lg:gap-12"
              >
                {habilidades.slice(3).map((h, i) => (
                  <Pilula key={h.nome} habilidade={h} indice={i + 3} />
                ))}
              </ul>
            </Revelar>
          </Container>
        </section>

        {/* Experiência */}
        <Secao id="experiencia" intro={introducoes.experiencia}>
          <ol className="relative space-y-6 sm:ml-[112px]">
            <span
              aria-hidden
              className="absolute top-2 bottom-2 left-0 hidden w-[3px] -translate-x-1/2 rounded bg-neutral-200 sm:block dark:bg-neutral-700"
            />
            {experiencias.map((exp) => (
              <li key={exp.empresa} className="relative sm:pl-8">
                <p className="mb-2 font-label text-sm whitespace-nowrap sm:absolute sm:top-8 sm:left-[-112px] sm:mb-0 sm:w-[88px] sm:text-right">
                  <span
                    className={
                      exp.atual
                        ? "font-semibold text-brand"
                        : "text-neutral-500 dark:text-neutral-400"
                    }
                  >
                    {exp.periodo}
                  </span>
                </p>
                <span
                  aria-hidden
                  className={`absolute top-[34px] left-0 hidden h-3.5 w-3.5 -translate-x-1/2 rounded-full ring-4 ring-[#f8f9fb] sm:block dark:ring-[#0b1220] ${
                    exp.atual
                      ? "bg-brand"
                      : "bg-neutral-300 dark:bg-neutral-600"
                  }`}
                />
                <article className="grid gap-6 rounded-xl bg-neutral-100 p-7 md:grid-cols-2 md:gap-8 dark:bg-white/5">
                  <div>
                    <h3 className="text-xl font-semibold">{exp.empresa}</h3>
                    <p className="mt-1 text-sm font-medium text-neutral-600 dark:text-neutral-300">
                      {exp.cargo}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {exp.descricao}
                    </p>
                  </div>
                  <ul
                    aria-label="Tecnologias"
                    className="flex flex-wrap content-start gap-2 md:justify-end"
                  >
                    {exp.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-md bg-white px-3 py-1.5 font-label text-sm text-neutral-700 shadow-sm dark:bg-white/10 dark:text-neutral-200"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </Secao>

        {/* Projetos */}
        <Secao id="projetos" intro={introducoes.projetos} tom="cinza">
          <ul className="grid gap-6 md:grid-cols-2">
            {projetos.map((p) => (
              <li key={p.nome}>
                <article className="group flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-sm dark:bg-white/5">
                  <figure className="relative aspect-[16/10] overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                    <Image
                      src={p.imagem}
                      alt={`Tela do projeto ${p.nome}`}
                      fill
                      sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  </figure>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-xl font-semibold">{p.nome}</h3>
                    <p className="mt-3 flex-1 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {p.descricao}
                    </p>
                    <ul
                      aria-label="Tecnologias"
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {p.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-md bg-neutral-100 px-3 py-1.5 font-label text-sm text-neutral-700 dark:bg-white/10 dark:text-neutral-200"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-1 font-label text-sm font-semibold text-brand hover:underline"
                      >
                        Ver site <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Secao>

        {/* Formação */}
        <Secao id="formacao" intro={introducoes.formacao} tom="escuro">
          <ul className="grid gap-6 sm:grid-cols-2">
            {formacao.map((f) => (
              <li key={f.titulo}>
                <article className="flex h-full min-h-[200px] flex-col rounded-xl bg-white/[0.04] p-7 ring-1 ring-white/10">
                  <p className="flex items-center gap-2 font-label text-sm tracking-wide text-brand-light uppercase">
                    <HexMarcador className="bg-brand-light" /> {f.nivel}
                  </p>
                  <h3 className="mt-4 text-xl leading-snug font-semibold">
                    {f.titulo}
                  </h3>
                  <p className="mt-auto pt-8 text-base text-neutral-300">
                    {f.instituicao}
                  </p>
                  <p className="mt-1 text-sm text-neutral-500">{f.periodo}</p>
                </article>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div className="rounded-xl bg-white/[0.04] p-7 ring-1 ring-white/10">
              <h3 className="flex items-center gap-3 text-sm font-semibold tracking-wide text-neutral-300 uppercase">
                <BookIcon className="h-5 w-5 text-brand-light" /> Cursos
              </h3>
              <ul className="mt-6 space-y-5">
                {cursos.map((c) => (
                  <li key={c.nome}>
                    <p className="text-base">{c.nome}</p>
                    <p className="mt-1 text-sm text-neutral-500">
                      {c.escola} · {c.detalhe}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-white/[0.04] p-7 ring-1 ring-white/10">
              <h3 className="flex items-center gap-3 text-sm font-semibold tracking-wide text-neutral-300 uppercase">
                <LanguageIcon className="h-5 w-5 text-brand-light" /> Idiomas
              </h3>
              <ul className="mt-6 space-y-5">
                {idiomas.map((i) => (
                  <li key={i.idioma}>
                    <p className="text-base">{i.idioma}</p>
                    <p className="mt-1 text-sm text-neutral-500">{i.nivel}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Secao>

        {/* Contato */}
        <Secao id="contato" tom="preto">
          <p className="mb-10 max-w-[620px] text-xl leading-snug text-neutral-300 md:text-[26px] md:leading-[1.45]">
            {contato.texto}
          </p>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              {
                rotulo: "E-mail",
                valor: perfil.email,
                href: `mailto:${perfil.email}`,
                icone: null,
              },
              {
                rotulo: "LinkedIn",
                valor: "/in/edson-dantas-dev",
                href: perfil.links.linkedin,
                icone: <LinkedinIcon className="h-5 w-5" />,
              },
              {
                rotulo: "GitHub",
                valor: perfil.github,
                href: perfil.links.github,
                icone: <GithubIcon className="h-5 w-5" />,
              },
              {
                rotulo: "99Freelas",
                valor: "Meu perfil e avaliações",
                href: perfil.links.freelas,
                icone: <span className="text-sm font-bold">99</span>,
              },
            ].map((c) => (
              <li key={c.rotulo}>
                <a
                  href={c.href}
                  {...(c.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center gap-4 rounded-xl bg-white/[0.04] p-5 ring-1 ring-white/10 transition hover:bg-brand hover:ring-brand"
                >
                  <span className="hexagon flex h-12 w-11 shrink-0 items-center justify-center bg-brand/25 text-brand-light transition group-hover:bg-white group-hover:text-brand">
                    {c.icone ?? (
                      <span className="text-lg font-semibold">@</span>
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-label text-sm text-neutral-400 group-hover:text-white/80">
                      {c.rotulo}
                    </span>
                    <span className="block truncate text-base font-medium">
                      {c.valor}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500 transition group-hover:text-white" />
                </a>
              </li>
            ))}
          </ul>
        </Secao>
      </main>

      <footer className="relative z-10 bg-black text-neutral-500">
        <Container className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-8 text-sm sm:flex-row">
          <p>© {perfil.nome}</p>
          <p>Feito com Next.js e Tailwind, do Figma ao deploy.</p>
        </Container>
      </footer>
    </div>
  );
}
