"use client";

import { useEffect, useRef, useState } from "react";

type Item = { href: string; label: string };

// Menu do celular (abaixo de 768px): botão com três linhas que abre a lista de seções.
export function MenuMobile({ itens }: { itens: Item[] }) {
  const [aberto, setAberto] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aberto) return;
    function tecla(e: KeyboardEvent) {
      if (e.key === "Escape") setAberto(false);
    }
    function clique(e: MouseEvent) {
      if (!caixa.current?.contains(e.target as Node)) setAberto(false);
    }
    document.addEventListener("keydown", tecla);
    document.addEventListener("mousedown", clique);
    return () => {
      document.removeEventListener("keydown", tecla);
      document.removeEventListener("mousedown", clique);
    };
  }, [aberto]);

  return (
    <div ref={caixa} className="relative md:hidden">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-800 transition hover:bg-black/5 dark:text-neutral-200 dark:hover:bg-white/10"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden>
          {aberto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {aberto && (
        <nav id="menu-mobile" aria-label="Menu" className="absolute top-12 right-0 w-52 rounded-2xl bg-white p-2 shadow-[0_20px_40px_-20px_rgba(15,23,42,0.35)] ring-1 ring-black/[0.06] dark:bg-[#131a29] dark:ring-white/10">
          <ul>
            {itens.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setAberto(false)}
                  className="block rounded-xl px-4 py-2.5 text-[15px] font-medium text-neutral-800 transition hover:bg-azul-500/10 hover:text-azul-700 dark:text-neutral-200 dark:hover:text-azul-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
