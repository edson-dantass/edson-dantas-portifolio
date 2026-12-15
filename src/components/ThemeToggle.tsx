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
      className="relative h-9 w-16 rounded-full bg-neutral-200/70 shadow-inner transition-colors dark:bg-white/10"
    >
      <span className="absolute top-1/2 left-1 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-800 shadow transition-all dark:left-8 dark:bg-[#0b1220] dark:text-neutral-100">
        <SunIcon className="h-4 w-4 dark:hidden" />
        <MoonIcon className="hidden h-4 w-4 dark:block" />
      </span>
    </button>
  );
}
