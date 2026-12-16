"use client";

import { useEffect, useState } from "react";
import { perfil } from "@/data";
import { ThemeToggle } from "./ThemeToggle";

type Item = { href: string; label: string };

// Menu do celular (abaixo de 768px): o botão abre uma barra lateral pela direita com as seções
// e, embaixo, a troca de tema. Fecha ao escolher uma seção, tocar fora ou apertar Esc.
export function MenuMobile({ itens }: { itens: Item[] }) {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    function tecla(e: KeyboardEvent) {
      if (e.key === "Escape") setAberto(false);
    }
    document.addEventListener("keydown", tecla);
    // Trava a rolagem da página enquanto a barra está aberta.
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = overflow;
    };
  }, [aberto]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setAberto(true)}
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        aria-label="Abrir menu"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-neutral-800 shadow-[0_6px_18px_-8px_rgba(15,23,42,0.35)] ring-1 ring-black/[0.06] backdrop-blur transition hover:bg-white dark:bg-[#131a29]/80 dark:text-neutral-200 dark:ring-white/10"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      {/* Fundo escurecido: tocar fora fecha */}
      <div
        aria-hidden
        onClick={() => setAberto(false)}
        className={`fixed inset-0 z-40 bg-[#0b1220]/40 backdrop-blur-[2px] transition-opacity duration-300 ${aberto ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <div
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!aberto}
        className={`fixed inset-y-0 right-0 z-50 flex w-[78%] max-w-[300px] flex-col bg-white shadow-[-20px_0_50px_-20px_rgba(15,23,42,0.35)] transition-transform duration-300 ease-out dark:bg-[#0f1626] ${aberto ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-end px-4 pt-5">
          <button
            type="button"
            onClick={() => setAberto(false)}
            aria-label="Fechar menu"
            className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition hover:bg-black/5 dark:text-neutral-300 dark:hover:bg-white/10"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="px-6">
          {/* Cabeçalho: foto no hexágono (como no crachá), nome e cargo */}
          <div className="flex items-center gap-3.5">
            {perfil.foto && (
              <span className="hexagon block h-[62px] w-14 shrink-0 bg-brand p-[2px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={perfil.foto} alt="" className="hexagon h-full w-full object-cover" />
              </span>
            )}
            <div>
              <p className="text-[22px] leading-tight font-semibold tracking-tight text-[#16181d] dark:text-white">{perfil.nome}</p>
              <p className="mt-0.5 text-sm whitespace-nowrap text-neutral-500 dark:text-neutral-400">
                Front-End &{" "}
                <span className="destaque-serif font-serif text-[1.1em] text-azul-900 dark:text-azul-300">Full Stack</span>
              </p>
            </div>
          </div>
        </div>

        <nav aria-label="Seções" className="mt-7 flex-1 px-6">
          <ul className="divide-y divide-neutral-200/80 border-y border-neutral-200/80 dark:divide-white/10 dark:border-white/10">
            {itens.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setAberto(false)}
                  className="flex items-center justify-between py-4 text-lg font-medium text-neutral-800 transition hover:text-azul-700 dark:text-neutral-200 dark:hover:text-azul-300"
                >
                  {item.label}
                  <span aria-hidden className="text-neutral-400 dark:text-neutral-500">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-between border-t border-neutral-200/80 px-6 py-6 dark:border-white/10">
          <span className="font-label text-sm font-medium text-neutral-500 dark:text-neutral-400">Tema</span>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
