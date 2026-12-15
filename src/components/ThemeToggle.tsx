"use client";

import { MoonIcon, SunIcon } from "./Icons";

// O tema fica na classe "dark" do <html>; o visual do botão segue essa classe via CSS.
export function ThemeToggle() {
  function alternar() {
    const escuro = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("tema", escuro ? "escuro" : "claro");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label="Alternar tema claro/escuro"
      className="relative h-7 w-14 rounded-full bg-neutral-200/70 shadow-inner transition-colors dark:bg-white/10"
    >
      <span className="absolute top-1/2 left-[3px] flex h-[22px] w-[22px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-800 shadow transition-all dark:left-[31px] dark:bg-[#0b1220] dark:text-neutral-100">
        <SunIcon className="h-3.5 w-3.5 dark:hidden" />
        <MoonIcon className="hidden h-3.5 w-3.5 dark:block" />
      </span>
    </button>
  );
}
