"use client";

import { useEffect, useRef, useState } from "react";
import type { Experiencia } from "@/data";
import { LigacaoMobile } from "./LigacaoMobile";

type Ponto = { x: number; y: number };
type Rotulo = { x: number; y: number; angulo: number; texto: string };
type Linha = { d: string; seta: string; rotulos: Rotulo[] };

// Ponto e direção de uma curva de Bézier cúbica em t.
function bezier(p0: Ponto, p1: Ponto, p2: Ponto, p3: Ponto, t: number) {
  const u = 1 - t;
  const ponto = {
    x: u ** 3 * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t ** 3 * p3.x,
    y: u ** 3 * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t ** 3 * p3.y,
  };
  const dx = 3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x);
  const dy = 3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y);
  return { ponto, dx, dy };
}

// Posição da anotação: um pouco acima da linha, girada na direção dela e sempre legível.
function rotuloNaCurva(p: [Ponto, Ponto, Ponto, Ponto], t: number, texto: string, maxAngulo = 90) {
  const { ponto, dx, dy } = bezier(...p, t);
  let angulo = (Math.atan2(dy, dx) * 180) / Math.PI;
  if (angulo > 90) angulo -= 180;
  if (angulo < -90) angulo += 180;
  angulo = Math.max(-maxAngulo, Math.min(maxAngulo, angulo));
  const rad = (angulo * Math.PI) / 180;
  const afastamento = maxAngulo < 90 ? 22 : 16;
  return { x: ponto.x + Math.sin(rad) * afastamento, y: ponto.y - Math.cos(rad) * afastamento, angulo, texto };
}

// Movimento de "vagar" de cada card: amplitude (px), giro (graus), duração e defasagem
// diferentes para nenhum andar igual ao outro. Valores fixos para não mudar entre servidor e navegador.
const vagar = [
  { x: 5, y: 9, r: 0.5, dur: 7.4, atraso: -1.2 },
  { x: -6, y: 7, r: -0.6, dur: 9.1, atraso: -4.8 },
  { x: 4, y: 11, r: 0.4, dur: 8.2, atraso: -2.9 },
  { x: -5, y: 8, r: -0.5, dur: 10.3, atraso: -6.1 },
  { x: 6, y: 10, r: 0.6, dur: 7.9, atraso: -3.5 },
];

const c = (p: Ponto) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;

// Três risquinhos de "brilho" no canto de fora dos cards e do botão.
function Brilho({ className = "", espelhar = false }: { className?: string; espelhar?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={`pointer-events-none absolute hidden h-9 w-9 text-neutral-500 lg:block dark:text-neutral-400 ${espelhar ? "-scale-x-100" : ""} ${className}`}>
      <path d="M20 4 L22 14 M6 12 L15 19 M3 27 L13 27" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Calendario() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </svg>
  );
}

export function Trajetoria({ experiencias, chamada }: { experiencias: Experiencia[]; chamada: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);
  const botaoRef = useRef<HTMLAnchorElement>(null);
  const [linha, setLinha] = useState<Linha | null>(null);
  const [tamanho, setTamanho] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function medir() {
      if (!container) return;
      const base = container.getBoundingClientRect();
      // Abaixo do layout em zigue-zague (lg) os cards ficam empilhados e quem desenha é a LigacaoMobile.
      if (!window.matchMedia("(min-width: 1024px)").matches) {
        setLinha(null);
        return;
      }
      // Posição de repouso de cada card (sem o "vagar" nem a inclinação), somando os offsets até o
      // container. Assim a linha fica parada e os cards flutuam por cima dela.
      const caixas = cardsRef.current.map((el) => {
        let x = 0;
        let y = 0;
        let atual: HTMLElement | null = el;
        while (atual && atual !== container) {
          x += atual.offsetLeft;
          y += atual.offsetTop;
          atual = atual.offsetParent as HTMLElement | null;
        }
        const w = el!.offsetWidth;
        const h = el!.offsetHeight;
        return { l: x, r: x + w, t: y, w, h };
      });

      // É uma linha só que passa por trás dos cards: entra pelo topo e sai pela lateral
      // de fora seguindo a mesma reta, então o trecho que some e o que reaparece se alinham.
      const unit = (x: number, y: number) => {
        const n = Math.hypot(x, y);
        return { x: x / n, y: y / n };
      };
      const pontos = caixas.map((c, i) => {
        const daEsquerda = i % 2 === 0;
        const saida = daEsquerda ? { x: c.r, y: c.t + c.h * 0.5 } : { x: c.l, y: c.t + c.h * 0.5 };
        if (i === 0) return { entrada: null, saida, dir: unit(1, 0.25) };
        const entrada = daEsquerda ? { x: c.r - c.w * 0.3, y: c.t } : { x: c.l + c.w * 0.3, y: c.t };
        return { entrada, saida, dir: unit(saida.x - entrada.x, saida.y - entrada.y) };
      });

      let d = `M ${c(pontos[0].saida)}`;
      const rotulos: Rotulo[] = [];
      for (let i = 0; i < pontos.length - 1; i++) {
        const a = pontos[i];
        const b = pontos[i + 1];
        const e = b.entrada!;
        // Sai na direção em que vinha e chega já apontando para a saída do próximo card.
        const p: [Ponto, Ponto, Ponto, Ponto] = [
          a.saida,
          { x: a.saida.x + a.dir.x * 160, y: a.saida.y + a.dir.y * 160 },
          { x: e.x - b.dir.x * 260, y: e.y - b.dir.y * 260 },
          e,
        ];
        d += ` C ${c(p[1])}, ${c(p[2])}, ${c(e)} L ${c(b.saida)}`;
        rotulos.push(rotuloNaCurva(p, i % 2 === 0 ? 0.3 : 0.42, experiencias[i].transicao));
      }

      // Final: do último card até o botão, com um laço no meio e uma seta.
      let seta = "";
      const botao = botaoRef.current;
      const ultimo = pontos[pontos.length - 1];
      if (botao) {
        const r = botao.getBoundingClientRect();
        const e = { x: r.left - base.left - 14, y: r.top - base.top + r.height / 2 };
        // (o botão não flutua, então aqui a posição na tela já é a de repouso)
        const s = ultimo.saida;
        const laco = { x: s.x + (e.x - s.x) * 0.55, y: s.y + (e.y - s.y) * 0.55 + 10 };
        const p1: [Ponto, Ponto, Ponto, Ponto] = [
          s,
          { x: s.x + ultimo.dir.x * 90, y: s.y + ultimo.dir.y * 90 },
          { x: laco.x - 69, y: laco.y + 14 }, // chega na mesma direção em que o laço começa
          laco,
        ];
        d +=
          ` C ${c(p1[1])}, ${c(p1[2])}, ${c(laco)}` +
          ` c 30 -6, 42 -38, 12 -42 c -32 -4, -40 32, -6 44` +
          // Sai do laço na mesma direção em que ele termina (34, 12), sem "quebrar" a curva.
          ` C ${c({ x: laco.x + 6 + 51, y: laco.y + 2 + 18 })}, ${c({ x: e.x - 50, y: e.y })}, ${c(e)}`;
        seta = `M ${c({ x: e.x - 14, y: e.y - 10 })} L ${c(e)} L ${c({ x: e.x - 14, y: e.y + 10 })}`;
        // Na última linha a anotação fica reta, logo acima do laço, para ser lida com facilidade.
        const textoFinal = experiencias[pontos.length - 1].transicao;
        if (textoFinal) rotulos.push({ x: laco.x - 75, y: laco.y - 58, angulo: -4, texto: textoFinal });
      }

      setLinha({ d, seta, rotulos });
      setTamanho({ w: base.width, h: base.height });
    }

    const observadorTamanho = new ResizeObserver(medir);
    observadorTamanho.observe(container);

    // As linhas se desenham quando a trajetória entra na tela.
    const observadorTela = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          container.dataset.desenhar = "sim";
          observadorTela.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observadorTela.observe(container);

    return () => {
      observadorTamanho.disconnect();
      observadorTela.disconnect();
    };
  }, [experiencias]);

  return (
    <div ref={containerRef} className="relative mt-12">
      {/* Linha desenhada à mão (só no desktop), por trás dos cards */}
      {linha && (
        <svg aria-hidden className="pointer-events-none absolute inset-0 overflow-visible text-[#6b6f7b] dark:text-neutral-500" width={tamanho.w} height={tamanho.h}>
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            {/* Dois traços levemente deslocados dão o aspecto de rabisco */}
            <path d={linha.d} pathLength={1} strokeWidth={1.6} className="traco traco-longo" />
            <path d={linha.d} pathLength={1} strokeWidth={0.9} opacity={0.45} transform="translate(1.5 2)" className="traco traco-longo" />
            <path d={linha.seta} pathLength={1} strokeWidth={1.6} className="traco" style={{ transitionDelay: "3.6s" }} />
          </g>
          {linha.rotulos.map((r, i) => (
            <text
              key={i}
              x={r.x}
              y={r.y}
              transform={`rotate(${r.angulo.toFixed(1)} ${r.x.toFixed(1)} ${r.y.toFixed(1)})`}
              textAnchor="middle"
              fill="currentColor"
              className="anotacao font-mao text-[21px]"
              style={{ transitionDelay: `${0.8 + i * 0.7}s` }}
            >
              {r.texto}
            </text>
          ))}
        </svg>
      )}

      <ol className="relative">
        {experiencias.map((exp, i) => {
          const direita = i % 2 === 1;
          return (
            <li
              key={exp.empresa}
              className={`relative isolate pb-[110px] lg:w-[47%] lg:pb-0 ${direita ? "lg:ml-auto" : ""} ${i > 0 ? "lg:mt-16" : ""}`}
            >
              {/* A linha do celular fica no item, fora do card: não acompanha o "vagar". */}
              <LigacaoMobile indice={i} texto={exp.transicao} final={i === experiencias.length - 1} />
              <div
                style={
                  {
                    "--vx": `${vagar[i % vagar.length].x}px`,
                    "--vy": `${vagar[i % vagar.length].y}px`,
                    "--vr": `${vagar[i % vagar.length].r}deg`,
                    animationDuration: `${vagar[i % vagar.length].dur}s`,
                    animationDelay: `${vagar[i % vagar.length].atraso}s`,
                  } as React.CSSProperties
                }
                className={`vagar relative ${direita ? "lg:rotate-[0.6deg]" : "lg:-rotate-[0.5deg]"}`}
              >
              <Brilho className={direita ? "-top-7 -right-7" : "-top-7 -left-7"} espelhar={direita} />
              <article
                ref={(el) => {
                  cardsRef.current[i] = el;
                }}
                className="flex flex-col gap-3 rounded-[18px] bg-white p-5 sm:flex-row sm:gap-4 shadow-[0_24px_50px_-28px_rgba(31,76,155,0.35)] ring-1 ring-black/[0.04] sm:p-6 dark:bg-[#131b2c] dark:ring-white/10"
              >
                <span aria-hidden className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white sm:h-11 sm:w-11 sm:text-xl ${exp.corLogo}`}>
                  {exp.sigla}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[17px] leading-snug font-semibold tracking-tight sm:text-lg">{exp.cargo}</h3>
                    {exp.atual && (
                      <span className="shrink-0 rounded-full bg-azul-500/15 px-2 py-0.5 font-label text-xs font-medium text-azul-700 dark:text-azul-300">Atual</span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[15px] font-medium text-azul-700 dark:text-azul-300">
                    {exp.empresa} · {exp.local}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{exp.descricao}</p>
                  <ul aria-label="Tecnologias" className="mt-3 flex flex-wrap gap-1.5">
                    {exp.tags.map((t) => (
                      <li key={t} className="rounded-full bg-[#f1f3f8] px-2.5 py-0.5 font-label text-[13px] font-medium text-[#1d2230] dark:bg-white/10 dark:text-neutral-200">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 flex items-center gap-2 font-label text-[13px] text-neutral-500 dark:text-neutral-400">
                    <Calendario /> <time>{exp.periodo}</time>
                  </p>
                </div>
              </article>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="relative mt-5 flex justify-center lg:-mt-16 lg:justify-end lg:pr-[6%]">
        <span className="relative">
          <Brilho className="-top-6 -right-7" espelhar />
          <a
            ref={botaoRef}
            href="#contato"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-azul-900 px-6 font-label text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(31,76,155,0.9)] transition hover:-translate-y-0.5 hover:brightness-110"
          >
            {chamada} <span aria-hidden>→</span>
          </a>
        </span>
      </div>
    </div>
  );
}
