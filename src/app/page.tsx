import {
  contatoCabecalho,
  certificados,
  experiencias,
  formacao,
  formacaoCabecalho,
  habilidades,
  ola,
  perfil,
  projetos,
  projetosCabecalho,
  trajetoriaCabecalho,
  type Habilidade,
} from "@/data";
import { Container } from "@/components/Container";
import { Cracha } from "@/components/Cracha";
import { MenuMobile } from "@/components/MenuMobile";
import { CanaisContato, ContatoEtapas } from "@/components/ContatoEtapas";
import { ProjetosFiltrados } from "@/components/ProjetosFiltrados";
import { Revelar } from "@/components/Revelar";
import { Trajetoria } from "@/components/Trajetoria";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  ServerIcon,
  UsersIcon,
  AwardIcon,
  CertificateIcon,
  ExternalLinkIcon,
  GraduationCapIcon,
  LandmarkIcon,
  BadgeCheckFilledIcon,
  BoltIcon,
  NoventaENoveIcon,
  ChevronsDown,
  CodeIcon,
  GithubIcon,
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
      {perfil.links.freelas && (
      <li>
        <a
          href={perfil.links.freelas}
          {...externo}
          className={`${base} bg-azul-500 text-white`}
        >
          <NoventaENoveIcon className="h-[18px] w-[18px]" /> 99freelas
        </a>
      </li>
      )}
    </ul>
  );
}


const iconesHabilidade = {
  bolt: BoltIcon,
  pen: PenToolIcon,
  code: CodeIcon,
  terminal: TerminalIcon,
  server: ServerIcon,
  users: UsersIcon,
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

      <header style={{ "--atraso": "0.2s" } as React.CSSProperties} className="aparecer-suave relative z-20">
        <Container className="flex items-center justify-end gap-4 pt-8 md:gap-9">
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
          {/* No celular o tema fica dentro da barra lateral do menu */}
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <MenuMobile itens={nav} />
        </Container>
      </header>

      <main className="relative z-10">
        {/* Apresentação */}
        <section
          id="inicio"
          aria-labelledby="titulo-principal"
          className="-mt-[68px] pb-12"
        >
          <Container className="grid justify-items-center gap-14 lg:grid-cols-[auto_auto] lg:justify-center lg:justify-items-start lg:gap-12 xl:gap-16">
            <Cracha />
            <div className="flex flex-col justify-center text-center lg:pt-[170px] lg:text-left">
              <h1
                id="titulo-principal"
                style={{ "--atraso": "0.3s" } as React.CSSProperties}
                className="surgir text-[36px] leading-[1.06] font-semibold tracking-[-0.03em] sm:text-[44px] lg:text-[52px] xl:text-[58px]"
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

              <ul style={{ "--atraso": "0.45s" } as React.CSSProperties} className="surgir mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-lg text-neutral-700 lg:justify-start dark:text-neutral-300">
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
                      <BadgeCheckFilledIcon className="h-4 w-4" /> Disponível para
                      projetos
                    </li>
                  </>
                )}
              </ul>

              <div style={{ "--atraso": "0.6s" } as React.CSSProperties} className="surgir mt-9">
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
          className="bg-[#f2f4f9] py-20 md:py-28 dark:bg-white/[0.03]"
        >
          <Container>
            <p
              id="titulo-ola"
              className="text-center font-label text-xl font-semibold text-azul-900 italic sm:text-2xl dark:text-azul-300"
            >
              {ola.rotulo}
            </p>
            <Revelar className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,600px)_1fr] lg:gap-10 xl:gap-16">
              <h2 className="text-center text-[28px] leading-[1.2] font-bold tracking-[-0.03em] text-[#16181d] sm:text-[36px] lg:order-2 xl:text-[42px] dark:text-white">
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

        {/* Projetos */}
        <section id="projetos" aria-labelledby="titulo-projetos" className="py-16 md:py-24">
          <Container>
            <p className="text-center font-label text-base font-semibold text-azul-900 italic dark:text-azul-300">
              {projetosCabecalho.rotulo}
            </p>
            <h2 id="titulo-projetos" className="mt-3 text-center text-[34px] font-semibold tracking-[-0.03em] sm:text-[42px]">
              {projetosCabecalho.titulo}{" "}
              <span className="destaque-serif font-serif text-[1.08em] font-bold tracking-normal text-azul-900 dark:text-azul-300">
                {projetosCabecalho.destaque}
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-[640px] text-center text-base text-neutral-600 dark:text-neutral-400">
              <TextoComDestaque texto={projetosCabecalho.subtitulo} forte="font-semibold text-[#16181d] dark:text-white" />
            </p>
            <ProjetosFiltrados projetos={projetos} />
          </Container>
        </section>

        {/* Experiência: trajetória em zigue-zague ligada por linhas desenhadas */}
        <section id="experiencia" aria-labelledby="titulo-experiencia" className="py-16 md:py-24">
          <Container>
            <p className="text-center font-label text-base font-semibold text-azul-900 italic dark:text-azul-300">
              {trajetoriaCabecalho.rotulo}
            </p>
            <h2 id="titulo-experiencia" className="mt-3 text-center text-[34px] font-semibold tracking-[-0.03em] sm:text-[42px]">
              {trajetoriaCabecalho.titulo}{" "}
              <span className="destaque-serif font-serif text-[1.08em] font-bold tracking-normal text-azul-900 dark:text-azul-300">
                {trajetoriaCabecalho.destaque}
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-[720px] text-center text-base text-neutral-600 dark:text-neutral-400">
              <TextoComDestaque texto={trajetoriaCabecalho.subtitulo} forte="font-semibold text-[#16181d] dark:text-white" />
            </p>
            <Trajetoria experiencias={experiencias} chamada={trajetoriaCabecalho.chamada} />
          </Container>
        </section>

        {/* Formação */}
        <section id="formacao" aria-labelledby="titulo-formacao" className="py-16 md:py-24">
          <Container>
            <p className="text-center font-label text-base font-semibold text-azul-900 italic dark:text-azul-300">
              {formacaoCabecalho.rotulo}
            </p>
            <h2 id="titulo-formacao" className="mt-3 text-center text-[34px] font-semibold tracking-[-0.03em] sm:text-[42px]">
              {formacaoCabecalho.titulo}{" "}
              <span className="destaque-serif font-serif text-[1.08em] font-bold tracking-normal text-azul-900 dark:text-azul-300">
                {formacaoCabecalho.destaque}
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-[760px] text-center text-base text-neutral-600 dark:text-neutral-400">
              <TextoComDestaque texto={formacaoCabecalho.subtitulo} forte="font-semibold text-[#16181d] dark:text-white" />
            </p>

            <h3 className="mt-12 flex items-center gap-3 font-label text-[15px] font-semibold tracking-[0.06em] text-neutral-700 uppercase dark:border-white/10 dark:text-neutral-300">
              <GraduationCapIcon className="h-5 w-5 text-azul-900 dark:text-azul-300" /> Formação acadêmica
            </h3>
            <ul className="mt-6">
              {formacao.map((f) => (
                <li key={f.instituicao} className="flex gap-4 border-b border-neutral-200 py-6 first:pt-0 sm:gap-5 dark:border-white/10">
                  <span
                    aria-hidden
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${
                      f.icone === "capelo" ? "bg-azul-500/10 text-azul-900 dark:text-azul-300" : "bg-neutral-200/60 text-neutral-700 dark:bg-white/10 dark:text-neutral-300"
                    }`}
                  >
                    {f.icone === "capelo" ? <GraduationCapIcon className="h-6 w-6" /> : <LandmarkIcon className="h-6 w-6" />}
                  </span>
                  <div className="min-w-0">
                    <p className="text-lg font-semibold tracking-tight">{f.instituicao}</p>
                    <p className="mt-0.5 text-[15px] text-neutral-800 dark:text-neutral-200">{f.curso}</p>
                    <p className="mt-0.5 font-label text-sm font-semibold text-neutral-600 dark:text-neutral-400">{f.periodo}</p>
                    {f.nota && <p className="mt-3 text-[15px] text-neutral-800 dark:text-neutral-200">{f.nota}</p>}
                    {f.descricao && <p className="mt-1 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">{f.descricao}</p>}
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 flex items-center gap-3 font-label text-[15px] font-semibold tracking-[0.06em] text-neutral-700 uppercase dark:text-neutral-300">
              <AwardIcon className="h-5 w-5 text-azul-900 dark:text-azul-300" /> Licenças e certificados
            </h3>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:max-w-[900px]">
              {certificados.map((c) => (
                <li key={c.titulo} className="flex gap-3.5 rounded-2xl bg-[#eceef4] p-5 ring-1 ring-black/[0.05] sm:gap-4 sm:px-6 sm:py-5 dark:bg-white/[0.05] dark:ring-white/10">
                  <CertificateIcon className="mt-0.5 h-6 w-6 shrink-0 text-azul-700 dark:text-azul-300" />
                  <div className="min-w-0">
                    <p className="text-lg font-semibold tracking-tight">{c.titulo}</p>
                    <p className="text-[15px] text-neutral-800 dark:text-neutral-200">{c.emissor}</p>
                    {c.cursos && <p className="mt-1.5 font-label text-sm text-neutral-600 dark:text-neutral-400">{c.cursos}</p>}
                    {c.emitida && <p className="mt-1 font-label text-sm font-semibold text-neutral-600 dark:text-neutral-400">Emitida em {c.emitida}</p>}
                    {c.codigo && <p className="mt-1 font-label text-[13px] text-neutral-400 dark:text-neutral-500">Código da credencial {c.codigo}</p>}
                    {c.link && (
                      <a href={c.link} {...(c.link.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium text-azul-900 hover:underline dark:text-azul-300">
                        Exibir credencial <ExternalLinkIcon />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Contato: texto e canais à esquerda, formulário em etapas à direita */}
        <section id="contato" aria-labelledby="titulo-contato" className="border-t border-neutral-200/70 bg-[#f2f4f9] py-16 md:py-24 dark:border-white/5 dark:bg-white/[0.02]">
          <Container>
            <p className="text-center font-label text-base font-semibold text-azul-900 italic dark:text-azul-300">
              {contatoCabecalho.rotulo}
            </p>
            <h2 id="titulo-contato" className="mt-3 text-center text-[34px] font-semibold tracking-[-0.03em] sm:text-[42px]">
              {contatoCabecalho.titulo}{" "}
              <span className="destaque-serif font-serif text-[1.08em] font-bold tracking-normal text-azul-900 dark:text-azul-300">
                {contatoCabecalho.destaque}
              </span>
            </h2>
            <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
              <div>
                <p className="text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">{contatoCabecalho.texto}</p>
                <CanaisContato linkedinTexto={perfil.links.linkedin.replace("https://www.", "")} />
              </div>
              <ContatoEtapas />
            </div>
          </Container>
        </section>
      </main>

      <footer className="relative z-10 border-t border-neutral-200/80 bg-white dark:border-white/10 dark:bg-[#0b1220]">
        <Container className="grid gap-10 py-14 md:grid-cols-[minmax(0,1.3fr)_auto_auto] md:items-start md:gap-16">
          <div>
            <a href="#inicio" className="text-2xl font-semibold tracking-tight">
              {perfil.nome}
            </a>
            <p className="mt-3 max-w-[340px] text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              Desenvolvedor Front-End & Full Stack. Produtos completos,{" "}
              <span className="destaque-serif font-serif text-[1.1em] text-azul-900 dark:text-azul-300">do banco ao deploy</span>.
            </p>
          </div>

          <nav aria-label="Rodapé">
            <p className="font-label text-sm font-semibold tracking-[0.06em] text-neutral-500 uppercase dark:text-neutral-400">Navegação</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 text-[15px] font-medium md:grid-cols-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-neutral-800 transition hover:text-azul-700 dark:text-neutral-200 dark:hover:text-azul-300">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-label text-sm font-semibold tracking-[0.06em] text-neutral-500 uppercase dark:text-neutral-400">Redes</p>
            <ul className="mt-4 flex gap-2.5">
              {[
                { rotulo: "GitHub", href: perfil.links.github, icone: <GithubIcon className="h-[18px] w-[18px]" /> },
                { rotulo: "LinkedIn", href: perfil.links.linkedin, icone: <LinkedinIcon className="h-[18px] w-[18px]" /> },
                { rotulo: "99Freelas", href: perfil.links.freelas, icone: <NoventaENoveIcon className="h-[18px] w-[18px]" /> },
              ]
                .filter((r) => r.href)
                .map((r) => (
                <li key={r.rotulo}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={r.rotulo}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f1f3f8] text-[#1d2230] transition hover:-translate-y-0.5 hover:bg-azul-900 hover:text-white dark:bg-white/10 dark:text-neutral-200 dark:hover:bg-azul-700"
                  >
                    {r.icone}
                  </a>
                </li>
              ))}
            </ul>
            <a href={`mailto:${perfil.email}`} className="mt-4 block text-[15px] font-medium text-azul-700 hover:underline dark:text-azul-300">
              {perfil.email}
            </a>
          </div>
        </Container>

        <Container className="flex flex-col items-center justify-between gap-3 border-t border-neutral-200/80 py-6 font-label text-sm text-neutral-500 sm:flex-row dark:border-white/10 dark:text-neutral-400">
          <p>© {perfil.nome}</p>
          <a href="#inicio" className="inline-flex items-center gap-1.5 font-semibold text-neutral-700 transition hover:text-azul-700 dark:text-neutral-300 dark:hover:text-azul-300">
            Voltar ao topo <span aria-hidden>↑</span>
          </a>
        </Container>
      </footer>
    </div>
  );
}
