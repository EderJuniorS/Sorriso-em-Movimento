"use client";

import * as React from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  Stethoscope,
  User,
} from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

/* ────────────────────────────────────────────────
   Dados mockados (substituir pela API real)
   ──────────────────────────────────────────────── */
const VISITAS = [
  {
    data: "12 Out",
    dataCompleta: "12 de Outubro de 2026",
    escola: "EMEF Jardim das Flores",
    endereco: "Rua das Acácias, 145 — Jd. das Flores",
    horario: "09h00 — 12h00",
    profissional: "Ana Silva (Cirurgiã-Dentista)",
    tipo: "Avaliação geral",
    alunos: 8,
  },
  {
    data: "15 Out",
    dataCompleta: "15 de Outubro de 2026",
    escola: "EMEF Vila Nova",
    endereco: "Av. Central, 520 — Centro",
    horario: "13h30 — 17h00",
    profissional: "Carlos Mendes (Técnico em Saúde Bucal)",
    tipo: "Prevenção e aplicação de flúor",
    alunos: 12,
  },
  {
    data: "19 Out",
    dataCompleta: "19 de Outubro de 2026",
    escola: "EMEF Sol Nascente",
    endereco: "Rua das Hortênsias, 88 — Sol Nascente",
    horario: "08h30 — 11h30",
    profissional: "Ana Silva (Cirurgiã-Dentista)",
    tipo: "Triagem e restauração",
    alunos: 6,
  },
  {
    data: "22 Out",
    dataCompleta: "22 de Outubro de 2026",
    escola: "EMEF Professor Antônio Carlos",
    endereco: "Rua dos Ipês, 300 — Jardim América",
    horario: "13h00 — 16h00",
    profissional: "Fernanda Lima (Cirurgiã-Dentista)",
    tipo: "Avaliação geral",
    alunos: 10,
  },
  {
    data: "26 Out",
    dataCompleta: "26 de Outubro de 2026",
    escola: "EMEF São Rafael",
    endereco: "Praça da Matriz, 50 — São Rafael",
    horario: "09h00 — 12h00",
    profissional: "Carlos Mendes (Técnico em Saúde Bucal)",
    tipo: "Prevenção e palestra educativa",
    alunos: 15,
  },
];

/* =========================================================
   Componente principal
   ========================================================= */
export default function AgendamentosPage() {
  return (
    <div className="bg-bone-50 min-h-screen">
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-6 lg:px-8">
        {/* ════════════════════════════════════════════
             HERO — Editorial
             ════════════════════════════════════════════ */}
        <header className="mb-16">
          <div className="flex items-center gap-2 text-sm text-ink-400 mb-3">
            <CalendarDays className="h-4 w-4" />
            <span className="editorial-caption">Cronograma</span>
          </div>
          <h1 className="display-large text-balance text-ink-900">
            Visitas e Agendamentos.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-500">
            Acompanhe o cronograma da unidade móvel nas escolas parceiras.
          </p>
        </header>

        {/* ════════════════════════════════════════════
             TIMELINE EDITORIAL
             ════════════════════════════════════════════ */}

        {/* Indicador de período */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 px-4 py-1.5 text-xs font-semibold text-ink-500">
            <CalendarDays className="h-3.5 w-3.5 text-aurora-emerald" />
            Outubro de 2026 · {VISITAS.length} visitas agendadas
          </span>
        </div>

        {/* Lista vertical — Editorial Timeline */}
        <div>
          {VISITAS.map((visita, i) => (
            <div
              key={visita.data + visita.escola}
              className={cn(
                "flex flex-col md:flex-row md:items-center gap-5 md:gap-8 py-8 md:py-10",
                i < VISITAS.length - 1 && "border-b border-ink-900/8",
              )}
            >
              {/* ── Data em destaque ── */}
              <div className="shrink-0 text-left md:text-center md:w-28">
                <p className="font-display text-4xl md:text-5xl leading-none text-ink-900 tracking-tight">
                  {visita.data.split(" ")[0]}
                </p>
                <p className="mt-0.5 editorial-caption text-ink-400">
                  {visita.data.split(" ")[1]}
                </p>
              </div>

              {/* ── Informações centrais ── */}
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-xl md:text-2xl tracking-tight text-ink-900">
                  {visita.escola}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-ink-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-ink-400" />
                    {visita.horario}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-ink-400" />
                    {visita.endereco}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-ink-400" />
                    {visita.profissional}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1 rounded-full border border-ink-900/10 px-3 py-0.5 text-xs font-medium text-ink-600">
                    <Stethoscope className="h-3 w-3 text-ink-400" />
                    {visita.tipo}
                  </span>
                  <span className="text-xs text-ink-400">
                    {visita.alunos} alunos
                  </span>
                </div>
              </div>

              {/* ── Ação ── */}
              <div className="shrink-0">
                <Link
                  href="#"
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full",
                    "bg-gradient-to-r from-aurora-emerald to-aurora-forest",
                    "px-5 py-2.5 text-sm font-semibold text-white shadow-sm",
                    "transition-all hover:shadow-md hover:shadow-aurora-emerald/20 active:scale-[0.97]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-aurora-emerald",
                    "cursor-pointer",
                  )}
                >
                  Detalhes
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* ════════════════════════════════════════════
             Rodapé da página
             ════════════════════════════════════════════ */}
        <div className="mt-16 pt-8 border-t border-ink-900/8 flex items-center justify-between">
          <p className="editorial-caption text-ink-300">
            Sorriso em Movimento · Cronograma de visitas
          </p>
          <p className="editorial-caption text-ink-300">
            {VISITAS.length} registros
          </p>
        </div>
      </div>
    </div>
  );
}
