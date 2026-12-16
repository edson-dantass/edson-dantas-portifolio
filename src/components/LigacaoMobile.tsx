"use client";

import { useEffect, useRef } from "react";

type Ponto = { x: number; y: number };

// Linha "à mão" entre dois cards empilhados no celular (no desktop quem desenha é a Trajetoria).
// Fica atrás dos cards, entra 12px em cada um e se desenha quando aparece na tela.
const L = 300;
const A = 134; // altura do trecho: 110px de espaço entre os cards + 12px dentro de cada um


export function LigacaoMobile({ indice, texto, final = false }: { indice: number; texto?: string; final?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          el.dataset.desenhar = "sim";
          observador.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  // Alterna o lado: uma desce da esquerda para a direita, a seguinte volta.
  const ida = indice % 2 === 0;
  const p: [Ponto, Ponto, Ponto, Ponto] = ida
    ? [{ x: 70, y: 0 }, { x: 60, y: A * 0.62 }, { x: 240, y: A * 0.38 }, { x: 230, y: A }]
    : [{ x: 230, y: 0 }, { x: 240, y: A * 0.62 }, { x: 60, y: A * 0.38 }, { x: 70, y: A }];

  let d = `M ${p[0].x} ${p[0].y} C ${p[1].x} ${p[1].y}, ${p[2].x} ${p[2].y}, ${p[3].x} ${p[3].y}`;
  let seta = "";
  if (final) {
    // Até o botão: desce, faz um laço e chega com uma seta apontando para ele.
    // Cada trecho começa na direção em que o anterior termina, para a curva não "quebrar".
    // Quando a linha vem da direita, tudo é espelhado no eixo do meio.
    const m = (x: number) => (ida ? x : L - x);
    const sx = (dx: number) => (ida ? dx : -dx);
    const laco = { x: 128, y: 74 };
    const fim = { x: L / 2, y: A - 18 }; // a ponta da seta para um pouco antes do botão
    const fimLaco = { x: laco.x + 6, y: laco.y + 2 }; // onde o laço termina, saindo na direção (34, 12)
    d =
      `M ${m(70)} 0 C ${m(64)} 40, ${m(laco.x - 45)} ${laco.y + 9}, ${m(laco.x)} ${laco.y}` +
      ` c ${sx(30)} -6, ${sx(42)} -38, ${sx(12)} -42 c ${sx(-32)} -4, ${sx(-40)} 32, ${sx(-6)} 44` +
      ` C ${m(fimLaco.x + 24)} ${fimLaco.y + 8.5}, ${fim.x} ${fim.y - 26}, ${fim.x} ${fim.y}`;
    seta = `M ${fim.x - 9} ${fim.y - 10} L ${fim.x} ${fim.y} L ${fim.x + 9} ${fim.y - 10}`;
  }
  // A anotação fica quase reta no canto livre do trecho (acima e do lado para onde a linha vai),
  // para não cruzar a linha nem entrar embaixo dos cards.
  const rotulo = texto && !final ? { x: ida ? 196 : 104, y: 46, angulo: ida ? 5 : -5, texto } : null;

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox={`0 0 ${L} ${A}`}
      width={L}
      height={A}
      className="pointer-events-none absolute left-1/2 -z-10 -translate-x-1/2 overflow-visible text-[#6b6f7b] lg:hidden dark:text-neutral-500"
      style={{ top: "calc(100% - 122px)" }}
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} pathLength={1} strokeWidth={1.6} className="traco" />
        <path d={d} pathLength={1} strokeWidth={0.9} opacity={0.45} transform="translate(1.5 2)" className="traco" />
        {seta && <path d={seta} pathLength={1} strokeWidth={1.6} className="traco" style={{ transitionDelay: "1.3s" }} />}
      </g>
      {rotulo && (
        <text
          x={rotulo.x}
          y={rotulo.y}
          transform={`rotate(${rotulo.angulo.toFixed(1)} ${rotulo.x.toFixed(1)} ${rotulo.y.toFixed(1)})`}
          textAnchor="middle"
          fill="currentColor"
          className="anotacao font-mao text-[17px]"
          style={{ transitionDelay: "0.6s" }}
        >
          {rotulo.texto}
        </text>
      )}
    </svg>
  );
}
