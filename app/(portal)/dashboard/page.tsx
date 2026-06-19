"use client";

import * as React from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FileSearch,
  FileText,
  ScrollText,
  Send,
  ShieldCheck,
  ShieldHalf,
  Stethoscope,
  TriangleAlert,
  UserCheck,
  X,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import { SlideOver } from "@/components/ui/slide-over";
import { cn } from "@/lib/utils";

/* ────────────────────────────────────────────────
   Dados mockados (substituir pela API real)
   ──────────────────────────────────────────────── */
const USER_NAME = "Ana Silva";
const TODAY = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());

const METRICAS = [
  { value: "14", label: "alunos atendidos" },
  { value: "0", label: "pendências legais" },
  { value: "3", label: "escolas parceiras" },
  { value: "R$ 0", label: "em multas" },
];

const ACOES_RAPIDAS = [
  { icon: FileText, label: "Visualizar Prontuários" },
  { icon: ScrollText, label: "Atualizar Consentimento" },
  { icon: Stethoscope, label: "Agendar Visita" },
  { icon: ShieldCheck, label: "Status Legal" },
];

const ESCOLAS = [
  "EMEF Vila Nova",
  "EMEF Jardim das Flores",
  "EMEF Sol Nascente",
  "EMEF Professor Antônio Carlos",
  "EMEF São Rafael",
];

const ATENDIMENTOS_RECENTES = [
  { data: "10 Jun 2026", aluno: "Matheus Oliveira", escola: "EMEF Vila Nova", tipo: "Avaliação", status: "Concluído" },
  { data: "08 Jun 2026", aluno: "Sofia Costa", escola: "EMEF Vila Nova", tipo: "Restauração", status: "Concluído" },
  { data: "05 Jun 2026", aluno: "Lucas Santos", escola: "EMEF Jardim das Flores", tipo: "Prevenção", status: "Concluído" },
  { data: "03 Jun 2026", aluno: "Isabela Rocha", escola: "EMEF Jardim das Flores", tipo: "Avaliação", status: "Concluído" },
  { data: "28 Mai 2026", aluno: "Gabriel Lima", escola: "EMEF Vila Nova", tipo: "Restauração", status: "Concluído" },
];

/* ─── Dados para Gaveta 2: Prontuários ─── */
const ALUNOS_PARA_PRONTUARIO = [
  { nome: "Matheus Oliveira", escola: "EMEF Vila Nova", turma: "5º Ano A" },
  { nome: "Sofia Costa", escola: "EMEF Vila Nova", turma: "4º Ano B" },
  { nome: "Lucas Santos", escola: "EMEF Jardim das Flores", turma: "3º Ano A" },
];

/* ─── Dados para Gaveta 3: Consentimentos ─── */
const CONSENTIMENTOS_PENDENTES = [
  { nome: "Isabela Rocha", escola: "EMEF Jardim das Flores", responsavel: "Carla Rocha" },
  { nome: "Gabriel Lima", escola: "EMEF Vila Nova", responsavel: "Márcio Lima" },
  { nome: "Ana Clara Mendes", escola: "EMEF Sol Nascente", responsavel: "Patrícia Mendes" },
];

/* ─── Dados para Gaveta 4: Status Legal ─── */
const CHECKLIST_STATUS = [
  {
    icone: CheckCircle2,
    corIcone: "text-aurora-emerald",
    titulo: "Alvará Sanitário",
    status: "Válido",
    corStatus: "text-aurora-emerald",
  },
  {
    icone: ShieldHalf,
    corIcone: "text-aurora-emerald",
    titulo: "Registro CFO",
    status: "Ativo",
    corStatus: "text-aurora-emerald",
  },
  {
    icone: TriangleAlert,
    corIcone: "text-amber-600",
    titulo: "Licença Ambiental",
    status: "Atenção — Vence em 15 dias",
    corStatus: "text-amber-600",
  },
];

/* =========================================================
   Componente principal
   ========================================================= */
export default function DashboardPage() {
  /* ─── Estados das Gavetas ─── */
  const [isAgendarOpen, setIsAgendarOpen] = React.useState(false);
  const [isProntuarioOpen, setIsProntuarioOpen] = React.useState(false);
  const [isConsentimentoOpen, setIsConsentimentoOpen] = React.useState(false);
  const [isStatusLegalOpen, setIsStatusLegalOpen] = React.useState(false);

  /* ─── Estados do formulário de Agendamento ─── */
  const [selectedSchool, setSelectedSchool] = React.useState("");
  const [suggestedDate, setSuggestedDate] = React.useState("");
  const [observations, setObservations] = React.useState("");

  /* ─── Estado da busca de prontuários ─── */
  const [prontuarioSearch, setProntuarioSearch] = React.useState("");

  /* ─── Handler centralizado de ações ─── */
  const handleQuickAction = (label: string) => {
    switch (label) {
      case "Visualizar Prontuários":
        setIsProntuarioOpen(true);
        break;
      case "Atualizar Consentimento":
        setIsConsentimentoOpen(true);
        break;
      case "Agendar Visita":
        setIsAgendarOpen(true);
        break;
      case "Status Legal":
        setIsStatusLegalOpen(true);
        break;
      default:
        toast("Abrindo módulo de " + label + "...", {
          description: "Funcionalidade em desenvolvimento.",
          style: toastStyle,
        });
    }
  };

  /* ─── Submit do agendamento ─── */
  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSchool || !suggestedDate) {
      toast("Preencha os campos obrigatórios", {
        description: "Escola e data são necessários para o agendamento.",
        style: toastStyle,
      });
      return;
    }
    toast("Visita agendada com sucesso!", {
      description: `${selectedSchool} — ${new Date(suggestedDate).toLocaleDateString("pt-BR")}`,
      style: toastStyle,
    });
    setIsAgendarOpen(false);
    setSelectedSchool("");
    setSuggestedDate("");
    setObservations("");
  };

  /* ─── Submit de reenvio de consentimento ─── */
  const handleReenviarConsentimento = (nome: string, responsavel: string) => {
    toast("Link reenviado!", {
      description: `Termo de autorização reenviado para ${responsavel} (responsável por ${nome}).`,
      style: toastStyle,
    });
  };

  /* ─── Visualizar prontuário PDF ─── */
  const handleVerProntuario = (nome: string) => {
    toast("Abrindo prontuário de " + nome, {
      description: "Redirecionando para o documento digital...",
      style: toastStyle,
    });
  };

  /* ─── Filtragem da busca de prontuários ─── */
  const filteredAlunos = prontuarioSearch
    ? ALUNOS_PARA_PRONTUARIO.filter(
        (a) =>
          a.nome.toLowerCase().includes(prontuarioSearch.toLowerCase()) ||
          a.escola.toLowerCase().includes(prontuarioSearch.toLowerCase()),
      )
    : ALUNOS_PARA_PRONTUARIO;

  return (
    <div className="bg-bone-50">
      <div className="mx-auto max-w-7xl px-5 pt-24 pb-20 sm:px-6 lg:px-8">
        {/* =========================================================
             HERO — Boas-vindas editoriais
             ========================================================= */}
        <header className="mb-16">
          <h1 className="display-large text-balance text-ink-900">
            Olá,{" "}
            <span className="text-aurora-emerald">{USER_NAME.split(" ")[0]}</span>.
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-ink-500">
            <CalendarDays className="h-4 w-4" />
            <span className="font-medium capitalize">{TODAY}</span>
            <span aria-hidden className="text-ink-300">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-aurora-emerald" />
              Conta verificada
            </span>
          </div>
        </header>

        {/* =========================================================
             BENTO GRID — Grade editorial com hairline borders
             ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* ─── Próxima Ação (bloco destaque, fundo escuro) ─── */}
          <section className="relative col-span-1 overflow-hidden bg-forest-950 p-8 md:p-12 lg:p-16 md:border-r border-ink-900/8">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-aurora-forest opacity-40"
            />

            <div className="relative z-10">
              <p className="editorial-eyebrow text-aurora-mint/60">
                Próxima ação
              </p>

              <p className="mt-6 display-medium max-w-lg text-balance text-white">
                Sua próxima visita móvel está agendada para{" "}
                <span className="text-aurora-mint">12 de Outubro</span>.
              </p>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
                EMEF Jardim das Flores · 09h00 · Avaliação geral com 8 alunos
              </p>

              <div className="mt-8 flex items-center gap-3">
                <Link
                  href="#"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:border-white/40 cursor-pointer"
                >
                  Ver detalhes
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="#"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-aurora-mint/70 transition-colors hover:text-aurora-mint cursor-pointer"
                >
                  Reagendar
                </Link>
              </div>
            </div>

            <span
              aria-hidden
              className="absolute -bottom-6 -right-4 font-display text-[12rem] leading-none font-light text-white/5 select-none"
            >
              01
            </span>
          </section>

          {/* ─── Métricas de Impacto ─── */}
          <section className="col-span-1 p-8 md:p-12 lg:p-16">
            <p className="editorial-eyebrow text-ink-400">Métricas</p>

            <div className="mt-8 grid grid-cols-2 gap-y-10 gap-x-6">
              {METRICAS.map((m) => (
                <div key={m.label}>
                  <p className="font-numeric text-5xl sm:text-6xl leading-none text-aurora-emerald">
                    {m.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink-500 uppercase tracking-wider">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ─── Ações Rápidas (full width, 2 cols) ─── */}
          <section className="col-span-1 md:col-span-2 border-t border-ink-900/8">
            <div className="px-8 md:px-12 lg:px-16 py-8">
              <p className="editorial-eyebrow text-ink-400">Ações rápidas</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {ACOES_RAPIDAS.map((a) => (
                  <button
                    key={a.label}
                    type="button"
                    onClick={() => handleQuickAction(a.label)}
                    className="inline-flex items-center gap-2.5 rounded-full border border-ink-900/10 px-5 py-2.5 text-sm font-semibold text-ink-700 transition-all hover:border-aurora-emerald/40 hover:text-aurora-forest hover:bg-aurora-emerald/5 cursor-pointer"
                  >
                    <a.icon className="h-4 w-4 text-ink-400" />
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ─── Últimos Atendimentos (lista editorial) ─── */}
          <section className="col-span-1 md:col-span-2 border-t border-ink-900/8">
            <div className="px-8 md:px-12 lg:px-16 py-8">
              <p className="editorial-eyebrow text-ink-400">
                Últimos atendimentos
              </p>

              <div className="mt-6 hidden md:grid md:grid-cols-5 gap-4 pb-3 border-b border-ink-900/8">
                {["Data", "Aluno", "Escola", "Tipo", "Status"].map((h) => (
                  <p key={h} className="editorial-caption text-ink-400">
                    {h}
                  </p>
                ))}
              </div>

              {ATENDIMENTOS_RECENTES.map((a, i) => (
                <div
                  key={`${a.aluno}-${i}`}
                  className={cn(
                    "grid grid-cols-1 md:grid-cols-5 gap-2 md:gap-4 py-5",
                    i < ATENDIMENTOS_RECENTES.length - 1 &&
                      "border-b border-ink-900/6",
                  )}
                >
                  <p className="text-sm font-medium text-ink-900 md:text-ink-600">
                    {a.data}
                  </p>
                  <p className="text-sm font-semibold text-ink-900">{a.aluno}</p>
                  <p className="text-sm text-ink-600">{a.escola}</p>
                  <p className="text-sm text-ink-600">
                    <span className="inline-block rounded-full border border-ink-900/10 px-3 py-0.5 text-xs font-medium">
                      {a.tipo}
                    </span>
                  </p>
                  <p className="text-sm text-aurora-emerald font-semibold flex items-center gap-1.5">
                    <UserCheck className="h-3.5 w-3.5" />
                    {a.status}
                  </p>
                </div>
              ))}

              <div className="mt-2 pt-4">
                <Link
                  href="#"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-500 transition-colors hover:text-ink-900 cursor-pointer"
                >
                  Ver todos os atendimentos
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </section>

          {/* ─── Selo de Rodapé do Dashboard ─── */}
          <div className="col-span-1 md:col-span-2 border-t border-ink-900/8">
            <div className="px-8 md:px-12 lg:px-16 py-6 flex items-center justify-between">
              <p className="editorial-caption text-ink-300">
                Sorriso em Movimento · Plataforma v2.0
              </p>
              <p className="editorial-caption text-ink-300">
                {new Date().getFullYear()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
           GAVETA 1 — Agendar Visita
           ══════════════════════════════════════════════════════════ */}
      <SlideOver
        isOpen={isAgendarOpen}
        onClose={() => setIsAgendarOpen(false)}
        title="Agendar Nova Visita"
      >
        <form
          onSubmit={handleScheduleSubmit}
          className="flex flex-1 flex-col justify-between overflow-y-auto"
        >
          <div className="flex-1 space-y-10 px-6 py-10">
            {/* Escola */}
            <div className="space-y-2">
              <label
                htmlFor="slide-school"
                className="editorial-caption block text-ink-400"
              >
                Selecione a Escola
              </label>
              <div className="relative">
                <select
                  id="slide-school"
                  value={selectedSchool}
                  onChange={(e) => setSelectedSchool(e.target.value)}
                  className={cn(
                    "w-full appearance-none border-0 border-b border-ink-900/20 bg-transparent py-3.5 pr-8",
                    "text-base text-ink-900 outline-none",
                    "transition-colors focus:border-aurora-emerald",
                    "cursor-pointer",
                    !selectedSchool && "text-ink-400",
                  )}
                >
                  <option value="" disabled>
                    Escolha uma escola parceira
                  </option>
                  {ESCOLAS.map((escola) => (
                    <option key={escola} value={escola} className="text-ink-900">
                      {escola}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-300" />
              </div>
            </div>

            {/* Data Sugerida */}
            <div className="space-y-2">
              <label
                htmlFor="slide-date"
                className="editorial-caption block text-ink-400"
              >
                Data Sugerida
              </label>
              <input
                id="slide-date"
                type="date"
                value={suggestedDate}
                onChange={(e) => setSuggestedDate(e.target.value)}
                className={cn(
                  "w-full border-0 border-b border-ink-900/20 bg-transparent py-3.5",
                  "text-base text-ink-900 outline-none",
                  "transition-colors focus:border-aurora-emerald",
                  "[color-scheme:light]",
                  !suggestedDate && "text-ink-400",
                )}
              />
            </div>

            {/* Observações */}
            <div className="space-y-2">
              <label
                htmlFor="slide-obs"
                className="editorial-caption block text-ink-400"
              >
                Observações ou Foco da Visita
              </label>
              <textarea
                id="slide-obs"
                rows={4}
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                placeholder="Ex.: Avaliação geral com 8 alunos, triagem de cárie e aplicação de flúor..."
                className={cn(
                  "w-full resize-none border-0 border-b border-ink-900/20 bg-transparent py-3.5",
                  "text-base text-ink-900 outline-none placeholder:text-ink-300",
                  "transition-colors focus:border-aurora-emerald",
                )}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-ink-900/8 px-6 py-5 shrink-0">
            <button
              type="submit"
              className={cn(
                "w-full rounded-xl bg-gradient-to-r from-aurora-emerald to-aurora-forest py-4",
                "text-base font-semibold text-white",
                "shadow-md transition-all",
                "hover:shadow-lg hover:shadow-aurora-emerald/25 active:scale-[0.98]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-aurora-emerald",
                "cursor-pointer",
                "inline-flex items-center justify-center gap-2",
              )}
            >
              <CheckCircle2 className="h-5 w-5" />
              Confirmar Agendamento
            </button>
          </div>
        </form>
      </SlideOver>

      {/* ══════════════════════════════════════════════════════════
           GAVETA 2 — Visualizar Prontuários
           ══════════════════════════════════════════════════════════ */}
      <SlideOver
        isOpen={isProntuarioOpen}
        onClose={() => {
          setIsProntuarioOpen(false);
          setProntuarioSearch("");
        }}
        title="Busca Rápida de Prontuários"
      >
        <div className="flex flex-1 flex-col overflow-y-auto">
          <div className="px-6 pt-8 pb-2">
            {/* Campo de busca — Padrão Documento Editorial */}
            <div className="relative">
              <input
                id="prontuario-search"
                type="text"
                value={prontuarioSearch}
                onChange={(e) => setProntuarioSearch(e.target.value)}
                placeholder="Digite o nome do aluno ou escola..."
                autoComplete="off"
                className={cn(
                  "w-full border-0 border-b border-ink-900/20 bg-transparent py-3.5 pl-9",
                  "text-base text-ink-900 outline-none placeholder:text-ink-300",
                  "transition-colors focus:border-aurora-emerald",
                )}
              />
              <FileSearch className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-300" />
            </div>
          </div>

          {/* Lista de alunos */}
          <div className="flex-1 px-6 py-6 space-y-1">
            {filteredAlunos.length === 0 ? (
              <p className="text-sm text-ink-400 pt-4">
                Nenhum resultado encontrado para &ldquo;{prontuarioSearch}&rdquo;
              </p>
            ) : (
              filteredAlunos.map((aluno) => (
                <div
                  key={aluno.nome}
                  className="flex items-center justify-between rounded-xl px-4 py-4 transition-colors hover:bg-bone-100/60"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-ink-900">
                      {aluno.nome}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-500">
                      {aluno.escola} · {aluno.turma}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleVerProntuario(aluno.nome)}
                    className={cn(
                      "inline-flex items-center gap-1.5 text-sm font-semibold",
                      "text-aurora-emerald transition-colors hover:text-aurora-forest",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-emerald rounded-lg px-3 py-1.5",
                      "cursor-pointer shrink-0",
                    )}
                  >
                    Ver PDF
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </SlideOver>

      {/* ══════════════════════════════════════════════════════════
           GAVETA 3 — Atualizar Consentimento
           ══════════════════════════════════════════════════════════ */}
      <SlideOver
        isOpen={isConsentimentoOpen}
        onClose={() => setIsConsentimentoOpen(false)}
        title="Gestão de Consentimentos"
      >
        <div className="flex flex-1 flex-col overflow-y-auto">
          <div className="px-6 pt-8 pb-2">
            <p className="text-sm leading-relaxed text-ink-500 max-w-sm text-balance">
              Acompanhe e reenvie os termos de autorização para os responsáveis.
            </p>
          </div>

          <div className="flex-1 px-6 py-6 space-y-3">
            {CONSENTIMENTOS_PENDENTES.map((item) => (
              <div
                key={item.nome}
                className="flex items-center justify-between rounded-xl border border-ink-900/6 px-4 py-4 transition-colors hover:bg-bone-100/60"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink-900">{item.nome}</p>
                  <p className="mt-0.5 text-xs text-ink-500">
                    {item.escola} · Resp.: {item.responsavel}
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-amber-700">
                    <Clock className="h-3 w-3" />
                    Pendente
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleReenviarConsentimento(item.nome, item.responsavel)
                  }
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full",
                    "bg-gradient-to-r from-aurora-emerald to-aurora-forest",
                    "px-4 py-2 text-xs font-semibold text-white shadow-sm",
                    "transition-all hover:shadow-md hover:shadow-aurora-emerald/20 active:scale-[0.97]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-aurora-emerald",
                    "cursor-pointer shrink-0",
                  )}
                >
                  <Send className="h-3 w-3" />
                  Reenviar Link
                </button>
              </div>
            ))}
          </div>
        </div>
      </SlideOver>

      {/* ══════════════════════════════════════════════════════════
           GAVETA 4 — Status Legal (Checklist de Alto Luxo)
           ══════════════════════════════════════════════════════════ */}
      <SlideOver
        isOpen={isStatusLegalOpen}
        onClose={() => setIsStatusLegalOpen(false)}
        title="Compliance da Unidade"
      >
        <div className="flex flex-1 flex-col overflow-y-auto">
          <div className="flex-1 px-6 py-8 space-y-0">
            {CHECKLIST_STATUS.map((item, i) => (
              <div
                key={item.titulo}
                className={cn(
                  "flex items-start gap-4 py-6",
                  i < CHECKLIST_STATUS.length - 1 &&
                    "border-b border-ink-900/8",
                )}
              >
                {/* Ícone de status */}
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                    item.corIcone === "text-aurora-emerald"
                      ? "bg-aurora-emerald/10"
                      : "bg-amber-50",
                  )}
                >
                  <item.icone className={cn("h-5 w-5", item.corIcone)} />
                </div>

                {/* Texto */}
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-sm font-semibold text-ink-900">
                    {item.titulo}
                  </p>
                  <p className={cn("mt-1 text-sm font-medium", item.corStatus)}>
                    {item.status}
                  </p>
                </div>

                {/* Badge decorativo */}
                <span
                  aria-hidden
                  className={cn(
                    "mt-1 h-2 w-2 rounded-full shrink-0",
                    item.corStatus === "text-aurora-emerald"
                      ? "bg-aurora-emerald"
                      : "bg-amber-500",
                  )}
                />
              </div>
            ))}
          </div>

          {/* Nota de rodapé */}
          <div className="border-t border-ink-900/8 px-6 py-5 shrink-0">
            <p className="editorial-caption text-ink-300 text-center">
              Mantenha seus documentos sempre atualizados
            </p>
          </div>
        </div>
      </SlideOver>
    </div>
  );
}

/* ─── Estilo compartilhado dos Toasts ─── */
const toastStyle = {
  background: "#0b0f1a",
  color: "#fafaf8",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "12px",
  fontSize: "14px",
  fontFamily: "var(--font-instrument), system-ui, sans-serif",
};
