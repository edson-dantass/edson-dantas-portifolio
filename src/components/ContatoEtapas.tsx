"use client";

import { useState } from "react";
import { necessidades, objetivos, perfil, type OpcaoContato } from "@/data";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BriefcaseIcon,
  CheckIcon,
  CodeIcon,
  CompassIcon,
  LinkedinIcon,
  MailIcon,
  PenToolIcon,
  RocketIcon,
  SparklesIcon,
  UsersIcon,
  WrenchIcon,
} from "./Icons";

const icones = {
  code: CodeIcon,
  pen: PenToolIcon,
  rocket: RocketIcon,
  briefcase: BriefcaseIcon,
  sparkles: SparklesIcon,
  wrench: WrenchIcon,
  users: UsersIcon,
  compass: CompassIcon,
};

const etapas = [
  { nome: "O que você precisa?", pergunta: "Com o que você precisa de ajuda?", ajuda: "Escolha a opção que melhor descreve sua demanda." },
  { nome: "Seu objetivo", pergunta: "Qual é o seu objetivo?", ajuda: "Assim eu já chego na conversa com uma ideia do caminho." },
  { nome: "Seus contatos", pergunta: "Como posso falar com você?", ajuda: "Respondo pelo canal que você preferir." },
];

// (85) 99999-9999 enquanto a pessoa digita.
function mascaraTelefone(valor: string) {
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function Opcoes({ opcoes, escolhida, aoEscolher, nome }: { opcoes: OpcaoContato[]; escolhida: string; aoEscolher: (id: string) => void; nome: string }) {
  return (
    <div role="radiogroup" aria-label={nome} className="mt-6 grid gap-3 sm:grid-cols-2">
      {opcoes.map((o) => {
        const Icone = icones[o.icone];
        const ativa = o.id === escolhida;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={ativa}
            onClick={() => aoEscolher(o.id)}
            className={`flex items-start gap-3 rounded-2xl p-5 text-left transition ${
              ativa
                ? "bg-azul-500/10 ring-2 ring-azul-700 dark:bg-azul-500/20 dark:ring-azul-300"
                : "bg-[#eef0f5] ring-1 ring-transparent hover:ring-azul-500/40 dark:bg-white/[0.06]"
            }`}
          >
            <Icone className="mt-0.5 h-5 w-5 shrink-0 text-azul-700 dark:text-azul-300" />
            <span>
              <span className="block text-lg leading-tight font-semibold tracking-tight">{o.titulo}</span>
              <span className="mt-1 block text-[15px] text-neutral-600 dark:text-neutral-400">{o.descricao}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

const campo =
  "mt-1.5 h-12 w-full rounded-xl bg-[#eef0f5] px-4 text-base text-[#16181d] ring-1 ring-transparent outline-none placeholder:text-neutral-400 focus:bg-white focus:ring-2 focus:ring-azul-700 dark:bg-white/[0.06] dark:text-white dark:focus:bg-white/10 dark:focus:ring-azul-300";

export function ContatoEtapas() {
  const [etapa, setEtapa] = useState(0);
  const [necessidade, setNecessidade] = useState("");
  const [objetivo, setObjetivo] = useState("");
  const [detalhes, setDetalhes] = useState("");
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);

  const telefoneValido = telefone.replace(/\D/g, "").length >= 10;
  const podeAvancar = [necessidade !== "", objetivo !== "", nome.trim().length > 1 && telefoneValido][etapa];

  function enviar() {
    // Por enquanto a mensagem é montada e aberta no app de e-mail da pessoa.
    const n = necessidades.find((o) => o.id === necessidade)?.titulo;
    const o = objetivos.find((x) => x.id === objetivo)?.titulo;
    const corpo = [
      `Olá, Edson! Vim pelo seu portfólio.`,
      ``,
      `Preciso de ajuda com: ${n}`,
      `Objetivo: ${o}`,
      detalhes.trim() && `Detalhes: ${detalhes.trim()}`,
      ``,
      `Nome: ${nome.trim()}`,
      `Telefone: ${telefone}`,
      email.trim() && `E-mail: ${email.trim()}`,
    ]
      .filter((linha) => linha !== "")
      .join("\n");
    const assunto = `Contato pelo portfólio: ${n}`;
    window.location.href = `mailto:${perfil.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
    setEnviado(true);
  }

  function avancar(e: React.FormEvent) {
    e.preventDefault();
    if (!podeAvancar) return;
    if (etapa < 2) setEtapa(etapa + 1);
    else enviar();
  }

  if (enviado) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[28px] bg-white p-8 text-center shadow-[0_30px_60px_-34px_rgba(31,76,155,0.35)] ring-1 ring-black/[0.04] sm:p-12 dark:bg-[#131b2c] dark:ring-white/10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-azul-500/15 text-azul-700 dark:text-azul-300">
          <CheckIcon className="h-7 w-7" />
        </span>
        <p className="mt-6 text-2xl font-semibold tracking-tight">Obrigado, {nome.trim().split(" ")[0]}!</p>
        <p className="mt-2 max-w-[380px] text-neutral-600 dark:text-neutral-400">
          Sua mensagem foi montada no seu app de e-mail. É só enviar por lá que eu respondo pelo telefone ou e-mail que você deixou.
        </p>
        <button type="button" onClick={() => setEnviado(false)} className="mt-6 font-label text-[15px] font-semibold text-azul-700 hover:underline dark:text-azul-300">
          Voltar ao formulário
        </button>
      </div>
    );
  }

  const atual = etapas[etapa];

  return (
    <form onSubmit={avancar} noValidate className="rounded-[28px] bg-white p-6 shadow-[0_30px_60px_-34px_rgba(31,76,155,0.35)] ring-1 ring-black/[0.04] sm:p-10 dark:bg-[#131b2c] dark:ring-white/10">
      <div className="flex items-center justify-between font-label text-[15px] font-semibold">
        <span className="text-azul-700 dark:text-azul-300">
          Etapa {etapa + 1} de {etapas.length}
        </span>
        <span className="text-neutral-700 dark:text-neutral-300">{atual.nome}</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5" aria-hidden>
        {etapas.map((_, i) => (
          <span key={i} className="h-1.5 overflow-hidden rounded-full bg-neutral-200 dark:bg-white/10">
            <span className={`block h-full rounded-full bg-azul-700 transition-all duration-500 dark:bg-azul-300 ${i <= etapa ? "w-full" : "w-0"}`} />
          </span>
        ))}
      </div>

      <div key={etapa} className="animate-[aparecer_0.35s_ease-out_both]">
        <h3 className="mt-8 text-2xl font-semibold tracking-tight">{atual.pergunta}</h3>
        <p className="mt-1 text-[17px] text-neutral-600 dark:text-neutral-400">{atual.ajuda}</p>

        {etapa === 0 && <Opcoes nome={atual.pergunta} opcoes={necessidades} escolhida={necessidade} aoEscolher={setNecessidade} />}

        {etapa === 1 && (
          <>
            <Opcoes nome={atual.pergunta} opcoes={objetivos} escolhida={objetivo} aoEscolher={setObjetivo} />
            <label className="mt-5 block">
              <span className="font-label text-sm font-medium text-neutral-600 dark:text-neutral-400">Quer contar mais? (opcional)</span>
              <textarea
                value={detalhes}
                onChange={(e) => setDetalhes(e.target.value)}
                rows={3}
                placeholder="Ex.: preciso de um site para minha loja com catálogo de produtos."
                className={`${campo} h-auto resize-none py-3`}
              />
            </label>
          </>
        )}

        {etapa === 2 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="font-label text-sm font-medium text-neutral-600 dark:text-neutral-400">Nome</span>
              <input value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" required placeholder="Como posso te chamar?" className={campo} />
            </label>
            <label className="block">
              <span className="font-label text-sm font-medium text-neutral-600 dark:text-neutral-400">Telefone / WhatsApp</span>
              <input
                value={telefone}
                onChange={(e) => setTelefone(mascaraTelefone(e.target.value))}
                inputMode="tel"
                autoComplete="tel"
                required
                placeholder="(85) 99999-9999"
                className={campo}
              />
            </label>
            <label className="block">
              <span className="font-label text-sm font-medium text-neutral-600 dark:text-neutral-400">E-mail (opcional)</span>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" placeholder="voce@empresa.com" className={campo} />
            </label>
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        {etapa > 0 ? (
          <button type="button" onClick={() => setEtapa(etapa - 1)} className="inline-flex items-center gap-2 font-label text-[15px] font-semibold text-neutral-600 hover:text-[#16181d] dark:text-neutral-400 dark:hover:text-white">
            <ArrowLeftIcon /> Voltar
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={!podeAvancar}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-azul-900 px-7 font-label text-base font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-azul-700"
        >
          {etapa < 2 ? "Continuar" : "Enviar mensagem"} <ArrowRightIcon />
        </button>
      </div>
    </form>
  );
}

// E-mail com botão de copiar e LinkedIn com botão de abrir (ao lado do formulário).
export function CanaisContato({ linkedinTexto }: { linkedinTexto: string }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(perfil.email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.location.href = `mailto:${perfil.email}`;
    }
  }

  const linha =
    "flex items-center gap-3 rounded-2xl bg-[#eceef4] px-5 py-4 ring-1 ring-black/[0.03] dark:bg-white/[0.05] dark:ring-white/10";
  const acao = "ml-auto shrink-0 font-label text-[15px] font-semibold text-azul-700 hover:underline dark:text-azul-300";

  return (
    <ul className="mt-8 space-y-3">
      <li className={linha}>
        <MailIcon className="h-5 w-5 shrink-0 text-azul-700 dark:text-azul-300" />
        <span className="min-w-0 truncate text-[17px] font-medium">{perfil.email}</span>
        <button type="button" onClick={copiar} className={acao} aria-live="polite">
          {copiado ? "Copiado!" : "Copiar"}
        </button>
      </li>
      <li className={linha}>
        <LinkedinIcon className="h-5 w-5 shrink-0 text-azul-700 dark:text-azul-300" />
        <span className="min-w-0 truncate text-[17px] font-medium">{linkedinTexto}</span>
        <a href={perfil.links.linkedin} target="_blank" rel="noopener noreferrer" className={acao}>
          Abrir
        </a>
      </li>
    </ul>
  );
}
