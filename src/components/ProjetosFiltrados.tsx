"use client";

import Image from "next/image";
import { useState } from "react";
import { categoriasProjeto, type CategoriaProjeto, type Projeto } from "@/data";

type Filtro = "Todos" | CategoriaProjeto;
const filtros: Filtro[] = ["Todos", ...categoriasProjeto];

function SetaDireita({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ProjetosFiltrados({ projetos }: { projetos: Projeto[] }) {
  const [filtro, setFiltro] = useState<Filtro>("Todos");
  const visiveis = filtro === "Todos" ? projetos : projetos.filter((p) => p.categorias.includes(filtro));

  return (
    <>
      <div role="group" aria-label="Filtrar projetos" className="mt-8 flex flex-wrap justify-center gap-1.5 sm:gap-2">
        {filtros.map((f) => {
          const ativo = f === filtro;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={ativo}
              onClick={() => setFiltro(f)}
              className={`h-9 shrink-0 rounded-full px-3.5 font-label text-[13px] font-semibold whitespace-nowrap transition sm:h-10 sm:px-5 sm:text-[15px] ${
                ativo
                  ? "bg-azul-900 text-white shadow-[0_8px_20px_-10px_rgba(31,76,155,0.8)] dark:bg-azul-700"
                  : "bg-neutral-200/70 text-[#1d2230] hover:bg-neutral-300/70 dark:bg-white/10 dark:text-neutral-200 dark:hover:bg-white/15"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid gap-6 md:grid-cols-2">
        {visiveis.map((p) => (
          <li key={p.nome} className="animate-[aparecer_0.4s_ease-out_both]">
            <article className="group flex h-full flex-col overflow-hidden rounded-[18px] bg-[#eceef4] dark:bg-white/[0.05]">
              <figure className="relative aspect-[9/4] overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                <Image
                  src={p.imagem}
                  alt={`Tela do projeto ${p.nome}`}
                  fill
                  sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </figure>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-label text-sm font-medium text-azul-900 dark:text-azul-300">{p.rotulo}</p>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight">{p.nome}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">{p.descricao}</p>
                <ul aria-label="Tecnologias" className="mt-5 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-md bg-white px-2.5 py-1 font-label text-[13px] font-medium text-[#1d2230] dark:bg-white/10 dark:text-neutral-200">
                      {t}
                    </li>
                  ))}
                </ul>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-max items-center gap-2 text-base font-medium text-azul-900 dark:text-azul-300"
                  >
                    Ver projeto <SetaDireita className="h-4 w-4 transition group-hover:translate-x-1" />
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
