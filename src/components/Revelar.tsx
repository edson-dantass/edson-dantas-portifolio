"use client";

import { useEffect, useRef } from "react";

// Marca o bloco com data-revelar="visivel" na primeira vez que ele entra na tela.
// As animações de entrada ficam no CSS (globals.css) e dependem desse atributo.
export function Revelar({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          el.dataset.revelar = "visivel";
          observador.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={ref} data-revelar="pendente" className={className}>
      {children}
    </div>
  );
}
