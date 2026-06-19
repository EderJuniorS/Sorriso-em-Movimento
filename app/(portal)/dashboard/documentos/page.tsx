"use client";

import * as React from "react";
import {
  CalendarDays,
  ChevronRight,
  Download,
  FileBadge2,
  FileSignature,
  ScrollText,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

/* ────────────────────────────────────────────────
   Dados mockados (substituir pela API real)
   ──────────────────────────────────────────────── */

/* Seção: Alvarás da Clínica */
const ALVARAS = [
  {
    nome: "Alvará Sanitário Municipal",
    data: "Atualizado em 12 Mar 2026",
    status: "Válido" as const,
    tipo: "valido" as const,
  },
  {
    nome: "Licença da Vigilância Sanitária Estadual",
    data: "Atualizado em 02 Fev 2026",
    status: "Válido" as const,
    tipo: "valido" as const,
  },
  {
    nome: "Licença Ambiental",
    data: "Vence em 15 dias",
    status: "Vence em breve" as const,
    tipo: "aviso" as const,
  },
];

/* Seção: Termos de Responsáveis */
const TERMOS = [
  {
    nome: "Termo de Autorização — Matheus Oliveira",
    data: "Assinado em 10 Jun 2026",
    status: "Assinado" as const,
    tipo: "valido" as const,
  },
  {
    nome: "Termo de Autorização — Sofia Costa",
    data: "Assinado em 08 Jun 2026",
    status: "Assinado" as const,
    tipo: "valido" as const,
  },
  {
    nome: "Termo de Autorização — Isabela Rocha",
    data: "Enviado em 05 Jun 2026",
    status: "Pendente" as const,
    tipo: "aviso" as const,
  },
  {
    nome: "Termo de Autorização — Gabriel Lima",
    data: "Enviado em 28 Mai 2026",
    status: "Pendente" as const,
    tipo: "aviso" as const,
  },
];

/* Seção: Prontuários */
const PRONTUARIOS = [
  {
    nome: "Prontuário — Matheus Oliveira",
    data: "Atualizado em 10 Jun 2026",
    status: "Disponível" as const,
    tipo: "valido" as const,
  },
  {
    nome: "Prontuário — Sofia Costa",
    data: "Atualizado em 08 Jun 2026",
    status: "Disponível" as const,
    tipo: "valido" as const,
  },
  {
    nome: "Prontuário — Lucas Santos",
    data: "Atualizado em 05 Jun 2026",
    status: "Disponível" as const,
    tipo: "valido" as const,
  },
];

/* ─── Helper de cor para cada tipo de status ─── */
const statusConfig: Record<
  string,
  { bg: string; text: string; dot: string }
> = {
  valido: {
    bg: "bg-aurora-emerald/10",
    text: "text-aurora-emerald",
    dot: "bg-aurora-emerald",
  },
  aviso: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
};

/* =========================================================
   Componente de seção reutilizável
   ========================================================= */
function SecaoDocumentos({
  icone: Icon,
  titulo,
  descricao,
  documentos,
}: {
  icone: React.ElementType;
  titulo: string;
  descricao: string;
  documentos: {
    nome: string;
    data: string;
    status: string;
    tipo: string;
  }[];
}) {
  const cfg = statusConfig;
  return (
    <section className="mb-14 last:mb-0">
      {/* Cabeçalho da seção */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-aurora-emerald/10">
          <Icon className="h-5 w-5 text-aurora-emerald" />
        </div>
        <div>
          <h2 className="font-display text-xl tracking-tight text-ink-900">
            {titulo}
          </h2>
          <p className="text-xs text-ink-500 mt-0.5">{descricao}</p>
        </div>
      </div>

      {/* Lista de documentos */}
      <div className="rounded-2xl border border-ink-900/6">
        {documentos.map((doc, i) => (
          <div
            key={doc.nome}
            className={cn(
              "flex items-center gap-4 px-6 py-5",
              i < documentos.length - 1 &&
                "border-b border-ink-900/6",
            )}
          >
            {/* Indicador decorativo */}
            <span
              aria-hidden
              className={cn(
                "h-2 w-2 rounded-full shrink-0",
                cfg[doc.tipo]?.dot ?? "bg-ink-300",
              )}
            />

            {/* Nome e data */}
            <div className="flex-1 min-w-0">
              <p className="font-display text-base tracking-tight text-ink-900">
                {doc.nome}
              </p>
              <p className="mt-0.5 text-sm text-ink-500">{doc.data}</p>
            </div>

            {/* Status pill */}
            <span
              className={cn(
                "shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1",
                "text-[0.6875rem] font-semibold uppercase tracking-wider",
                cfg[doc.tipo]?.bg ?? "bg-bone-100",
                cfg[doc.tipo]?.text ?? "text-ink-500",
              )}
            >
              {doc.tipo === "aviso" && (
                <TriangleAlert className="h-3 w-3" />
              )}
              {doc.status}
            </span>

            {/* Ação */}
            <Link
              href="#"
              className={cn(
                "shrink-0 inline-flex items-center gap-1 text-sm font-semibold",
                "text-aurora-emerald transition-colors hover:text-aurora-forest",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-emerald rounded-lg px-2 py-1",
                "cursor-pointer",
              )}
            >
              <Download className="h-3.5 w-3.5" />
              Baixar PDF
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   Componente principal
   ========================================================= */
export default function DocumentosPage() {
  return (
    <div className="bg-bone-50 min-h-screen">
      <div className="mx-auto max-w-4xl px-5 pt-28 pb-20 sm:px-6 lg:px-8">
        {/* ════════════════════════════════════════════
             HERO — Editorial
             ════════════════════════════════════════════ */}
        <header className="mb-16">
          <div className="flex items-center gap-2 text-sm text-ink-400 mb-3">
            <ScrollText className="h-4 w-4" />
            <span className="editorial-caption">Documentos</span>
          </div>
          <h1 className="display-large text-balance text-ink-900">
            Arquivo Legal e Termos.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-500">
            Gestão centralizada de alvarás, prontuários e consentimentos.
          </p>
        </header>

        {/* ════════════════════════════════════════════
             RESUMO — Cards de visão geral
             ════════════════════════════════════════════ */}
        <div className="grid grid-cols-3 gap-4 mb-14">
          {[
            { label: "Documentos válidos", count: "5", icon: ShieldCheck },
            { label: "Pendentes", count: "2", icon: TriangleAlert },
            { label: "Disponíveis", count: "3", icon: FileBadge2 },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-ink-900/6 px-5 py-4 transition-colors hover:bg-bone-100/60"
            >
              <item.icon className="h-4 w-4 text-aurora-emerald mb-2" />
              <p className="font-numeric text-2xl leading-none text-ink-900">
                {item.count}
              </p>
              <p className="mt-1 text-xs text-ink-500">{item.label}</p>
            </div>
          ))}
        </div>

        {/* ════════════════════════════════════════════
             SEÇÕES — Minimalist Vault
             ════════════════════════════════════════════ */}

        <SecaoDocumentos
          icone={ShieldCheck}
          titulo="Alvarás da Clínica"
          descricao="Licenças e autorizações da unidade móvel"
          documentos={ALVARAS}
        />

        <SecaoDocumentos
          icone={FileSignature}
          titulo="Termos de Responsáveis"
          descricao="Autorizações assinadas e pendentes"
          documentos={TERMOS}
        />

        <SecaoDocumentos
          icone={ScrollText}
          titulo="Prontuários"
          descricao="Documentos clínicos dos alunos"
          documentos={PRONTUARIOS}
        />

        {/* ════════════════════════════════════════════
             Rodapé da página
             ════════════════════════════════════════════ */}
        <div className="mt-16 pt-8 border-t border-ink-900/8 flex items-center justify-between">
          <p className="editorial-caption text-ink-300">
            Sorriso em Movimento · Arquivo documental
          </p>
          <p className="editorial-caption text-ink-300">
            {ALVARAS.length + TERMOS.length + PRONTUARIOS.length} documentos
          </p>
        </div>
      </div>
    </div>
  );
}
