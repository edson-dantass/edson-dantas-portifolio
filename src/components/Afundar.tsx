"use client";

import { useRef } from "react";

// Ao passar o mouse, o cartão inclina em 3D e o ponto sob o cursor "afunda".
// O eixo fica no topo (onde o cordão segura), como um crachá pendurado.
export function Afundar({ children, className = "", maxGraus = 10 }: { children: React.ReactNode; className?: string; maxGraus?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const quadro = useRef(0);

  function mover(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width; // 0 = esquerda, 1 = direita
    const y = (e.clientY - r.top) / r.height; // 0 = topo, 1 = base
    cancelAnimationFrame(quadro.current);
    quadro.current = requestAnimationFrame(() => {
      el.style.transition = "transform 120ms ease-out";
      el.style.transform = `perspective(900px) rotateX(${(-y * maxGraus).toFixed(2)}deg) rotateY(${((x - 0.5) * 2 * maxGraus).toFixed(2)}deg) scale(0.985)`;
      el.style.setProperty("--brilho-x", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--brilho-y", `${(y * 100).toFixed(1)}%`);
      el.dataset.afundando = "sim";
    });
  }

  function sair() {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(quadro.current);
    el.style.transition = "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "";
    delete el.dataset.afundando;
  }

  return (
    <div ref={ref} onMouseMove={mover} onMouseLeave={sair} className={`afundar origin-top ${className}`}>
      {children}
    </div>
  );
}
