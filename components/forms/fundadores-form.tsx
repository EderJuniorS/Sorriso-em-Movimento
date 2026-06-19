"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/* ──────────────────────────────────────────────
   Schema
   ────────────────────────────────────────────── */
const schema = z.object({
  nome: z.string().min(3, "Informe seu nome"),
  organizacao: z.string().min(2, "Informe a organizacao"),
  email: z.string().email("E-mail invalido"),
  telefone: z.string().min(10, "Telefone invalido"),
  interesse: z.enum(["investidor", "parceria", "sebrae", "imprensa", "outro"], {
    message: "Selecione um motivo de contato",
  }),
  mensagem: z.string().min(15, "Conte um pouco mais (min. 15 caracteres)"),
});

type FormData = z.infer<typeof schema>;

const MOTIVOS: Array<{ value: FormData["interesse"]; label: string }> = [
  { value: "investidor", label: "Investimento" },
  { value: "parceria", label: "Parceria institucional" },
  { value: "sebrae", label: "Sebrae / Aceleracao" },
  { value: "imprensa", label: "Imprensa" },
  { value: "outro", label: "Outro" },
];

/* ──────────────────────────────────────────────
   Estilo "Documento Editorial" Dark Mode
   Apenas linha inferior fina sobre fundo escuro.
   Texto branco, placeholder claro, foco no Verde.
   ────────────────────────────────────────────── */
const lineInputClass =
  "w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 shadow-none " +
  "font-sans text-lg leading-snug text-bone-50 " +
  "placeholder:text-bone-50/40 placeholder:font-light " +
  "focus-visible:border-aurora-emerald focus-visible:ring-0 focus-visible:ring-offset-0 " +
  "transition-all duration-200";

const lineTextareaClass =
  "w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 shadow-none " +
  "font-sans text-base leading-relaxed text-bone-50 " +
  "placeholder:text-bone-50/40 placeholder:font-light " +
  "focus-visible:border-aurora-emerald focus-visible:ring-0 focus-visible:ring-offset-0 " +
  "transition-all duration-200 resize-y min-h-[3.5rem]";

/* ──────────────────────────────────────────────
   Componente principal
   ────────────────────────────────────────────── */
export function FundadoresForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const interesse = useWatch({ control, name: "interesse" });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 900));
    console.log("[mock] fundadores", data);
    setSubmitted(true);
    toast.success("Mensagem enviada aos fundadores!", {
      description: "Resposta em ate 2 dias uteis.",
    });
    reset();
    setTimeout(() => setSubmitted(false), 6000);
  };

  /* Estado de sucesso — dark mode minimalista */
  if (submitted) {
    return (
      <div className="border-t-2 border-aurora-emerald/50 bg-aurora-emerald/[0.05] p-10 text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-aurora-emerald/15 text-aurora-emerald">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-aurora-emerald">
          Mensagem enviada
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-bone-50/70">
          Os fundadores retornam em ate 2 dias uteis pelo canal informado.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      {/* ── Radio Cards Premium ── */}
      <fieldset>
        <legend className="font-sans text-xs font-medium tracking-[0.08em] text-bone-50/60 uppercase mb-3">
          Motivo do contato
        </legend>
        <div className="flex flex-wrap gap-3">
          {MOTIVOS.map((m) => (
            <label
              key={m.value}
              className={cn(
                "cursor-pointer rounded-xl border-2 px-4 py-2.5 text-sm font-semibold transition-all duration-200",
                interesse === m.value
                  ? "border-aurora-emerald bg-white/[0.07] text-aurora-emerald shadow-sm shadow-aurora-emerald/10"
                  : "border-white/10 bg-transparent text-bone-50/70 hover:border-aurora-emerald/30 hover:text-bone-50/90"
              )}
            >
              <input
                type="radio"
                value={m.value}
                {...register("interesse")}
                className="sr-only"
              />
              {m.label}
            </label>
          ))}
        </div>
        {errors.interesse ? (
          <p className="mt-2 text-xs text-destructive/90">{errors.interesse.message}</p>
        ) : null}
      </fieldset>

      {/* ── Linhas editoriais: label + blank-line ── */}
      <div className="space-y-7">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          <LineRow label="Seu nome" error={errors.nome?.message}>
            <input
              placeholder="Nome completo"
              className={lineInputClass}
              {...register("nome")}
            />
          </LineRow>
          <LineRow label="Organizacao" error={errors.organizacao?.message}>
            <input
              placeholder="Empresa, instituto, veiculo..."
              className={lineInputClass}
              {...register("organizacao")}
            />
          </LineRow>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          <LineRow label="E-mail" error={errors.email?.message}>
            <input
              type="email"
              placeholder="voce@empresa.com"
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

        <LineRow label="Mensagem" error={errors.mensagem?.message}>
          <textarea
            placeholder="Compartilhe o contexto, objetivos e prazos..."
            className={lineTextareaClass}
            rows={3}
            {...register("mensagem")}
          />
        </LineRow>
      </div>

      {/* ── Botao massivo — pill alongado Verde Oficial ── */}
      <div className="pt-2">
        <p className="mb-5 text-[0.625rem] font-mono tracking-[0.18em] text-bone-50/40 uppercase">
          Mensagens criptografadas e tratadas conforme LGPD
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
              <span className="relative z-10 tracking-tight">Enviar mensagem</span>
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
      <label className="block font-sans text-xs font-medium tracking-[0.08em] text-bone-50/60 uppercase mb-0.5">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-0.5 text-xs text-destructive/90">{error}</p>
      ) : null}
    </div>
  );
}
