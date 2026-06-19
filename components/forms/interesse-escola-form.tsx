"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

/* ──────────────────────────────────────────────
   Schema
   ────────────────────────────────────────────── */
const schema = z.object({
  escola: z.string().min(3, "Informe o nome da escola"),
  responsavel: z.string().min(3, "Informe seu nome completo"),
  cargo: z.string().min(2, "Informe seu cargo"),
  email: z.string().email("E-mail invalido"),
  telefone: z.string().min(10, "Telefone invalido"),
  cidade: z.string().min(2, "Informe a cidade"),
  alunos: z.string().min(1, "Informe o numero de alunos"),
  mensagem: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

/* ──────────────────────────────────────────────
   Estilo "Documento Editorial" — apenas linha
   inferior fina. Sem fundo, sem bordas laterais.
   ────────────────────────────────────────────── */
const lineInputClass =
  "w-full border-0 border-b border-ink-900/15 bg-transparent px-0 py-3 shadow-none " +
  "font-sans text-lg leading-snug text-ink-900 " +
  "placeholder:text-ink-300 placeholder:font-light " +
  "focus-visible:border-aurora-emerald focus-visible:ring-0 focus-visible:ring-offset-0 " +
  "transition-all duration-200";

const lineTextareaClass =
  "w-full border-0 border-b border-ink-900/15 bg-transparent px-0 py-3 shadow-none " +
  "font-sans text-base leading-relaxed text-ink-900 " +
  "placeholder:text-ink-300 placeholder:font-light " +
  "focus-visible:border-aurora-emerald focus-visible:ring-0 focus-visible:ring-offset-0 " +
  "transition-all duration-200 resize-y min-h-[3.5rem]";

/* ──────────────────────────────────────────────
   Componente principal
   ────────────────────────────────────────────── */
export function InteresseEscolaForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 900));
    console.log("[mock] interesse escola", data);
    setSubmitted(true);
    toast.success("Recebemos seu interesse!", {
      description: "Nossa equipe entrara em contato em ate 1 dia util.",
    });
    reset();
    setTimeout(() => setSubmitted(false), 6000);
  };

  /* Estado de sucesso — minimalista, apenas um aceno */
  if (submitted) {
    return (
      <div className="border-t-2 border-aurora-emerald/30 bg-aurora-emerald/[0.03] p-10 text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-aurora-emerald/10 text-aurora-emerald">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-aurora-emerald">
          Interesse registrado com sucesso
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          Vamos agendar uma conversa com a coordenacao em ate 1 dia util.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10">
      {/* ── Linhas editoriais: label + blank-line ── */}
      <div className="space-y-7">
        {/* Nome da escola — linha inteira */}
        <LineRow
          label="Nome da escola"
          error={errors.escola?.message}
        >
          <input
            placeholder="Ex.: E.M. Prof. Maria Helena"
            className={lineInputClass}
            {...register("escola")}
          />
        </LineRow>

        {/* Dupla: nome do responsável + cargo */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          <LineRow label="Seu nome" error={errors.responsavel?.message}>
            <input
              placeholder="Nome completo"
              className={lineInputClass}
              {...register("responsavel")}
            />
          </LineRow>
          <LineRow label="Cargo" error={errors.cargo?.message}>
            <input
              placeholder="Ex.: Diretora, Coordenador"
              className={lineInputClass}
              {...register("cargo")}
            />
          </LineRow>
        </div>

        {/* Dupla: e-mail + telefone */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          <LineRow label="E-mail" error={errors.email?.message}>
            <input
              type="email"
              placeholder="voce@escola.edu.br"
              className={lineInputClass}
              {...register("email")}
            />
          </LineRow>
          <LineRow label="Telefone" error={errors.telefone?.message}>
            <input
              placeholder="(00) 0 0000-0000"
              inputMode="tel"
              className={lineInputClass}
              {...register("telefone")}
            />
          </LineRow>
        </div>

        {/* Dupla: cidade + n. de alunos */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          <LineRow label="Cidade" error={errors.cidade?.message}>
            <input
              placeholder="Ex.: Franca — SP"
              className={lineInputClass}
              {...register("cidade")}
            />
          </LineRow>
          <LineRow label="N. de alunos" error={errors.alunos?.message}>
            <input
              placeholder="Ex.: 320"
              inputMode="numeric"
              className={lineInputClass}
              {...register("alunos")}
            />
          </LineRow>
        </div>

        {/* Contexto — textarea */}
        <LineRow label="Contexto (opcional)" error={errors.mensagem?.message}>
          <textarea
            placeholder="Publico atendido, restricoes, datas preferidas..."
            className={lineTextareaClass}
            rows={2}
            {...register("mensagem")}
          />
        </LineRow>
      </div>

      {/* ── Botao massivo — pill alongado Verde Oficial ── */}
      <div className="pt-4">
        <p className="mb-5 text-[0.625rem] font-mono tracking-[0.18em] text-ink-400 uppercase">
          Ao enviar voce concorda com nossa politica de tratamento de dados
        </p>
        <Button
          type="submit"
          variant="aurora"
          disabled={isSubmitting}
          className="group relative w-full rounded-full h-16 sm:h-20 text-base sm:text-lg font-bold tracking-tight shadow-lg hover:shadow-aurora-emerald/30 active:scale-[0.97] transition-all overflow-hidden"
        >
          {/* Brilho animado na borda superior */}
          <span
            aria-hidden
            className="absolute inset-0 translate-y-[-100%] bg-gradient-to-b from-white/15 to-transparent transition-transform duration-500 group-hover:translate-y-0"
          />
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Enviando...</span>
            </>
          ) : (
            <>
              <span className="relative z-10 tracking-tight">Quero agendar</span>
              <span className="relative z-10 ml-2 inline-block text-xl transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                →
              </span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

/* ──────────────────────────────────────────────
   LineRow — label como legenda editorial + input
   ────────────────────────────────────────────── */
function LineRow({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block font-sans text-xs font-medium tracking-[0.08em] text-ink-500 uppercase mb-0.5">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-0.5 text-xs text-destructive/90">{error}</p>
      ) : null}
    </div>
  );
}
