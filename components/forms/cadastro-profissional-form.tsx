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
  papel: z.enum(["voluntario", "estudante", "profissional"], {
    message: "Selecione seu papel",
  }),
  nome: z.string().min(3, "Informe seu nome completo"),
  email: z.string().email("E-mail invalido"),
  telefone: z.string().min(10, "Telefone invalido"),
  cidade: z.string().min(2, "Informe a cidade"),
  instituicao: z.string().optional(),
  periodo: z.string().optional(),
  especialidade: z.string().optional(),
  disponibilidade: z.string().min(2, "Informe sua disponibilidade"),
  motivacao: z.string().min(20, "Conte um pouco mais (min. 20 caracteres)"),
});

type FormData = z.infer<typeof schema>;

const PAPEIS: Array<{ value: FormData["papel"]; label: string; desc: string }> = [
  { value: "profissional", label: "Dentista formado", desc: "CRO ativo" },
  { value: "estudante", label: "Estudante de odontologia", desc: "Graduacao em andamento" },
  { value: "voluntario", label: "Voluntario de apoio", desc: "Apoio logistico / recepcao" },
];

/* ──────────────────────────────────────────────
   Estilo "Documento Editorial" — apenas linha
   inferior fina. Sem fundo, sem bordas laterais.
   (mesmo padrão da página de Escolas)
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
export function CadastroProfissionalForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const papel = useWatch({ control, name: "papel" });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 900));
    console.log("[mock] cadastro profissional", data);
    setSubmitted(true);
    toast.success("Cadastro enviado!", {
      description: "Voce recebera um e-mail com os proximos passos.",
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
          Bem-vindo(a) a equipe
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          Em breve voce recebera o acesso ao portal do voluntario e ao treinamento inicial.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10">
      {/* ── Radio Cards Premium ── */}
      <fieldset>
        <legend className="font-sans text-xs font-medium tracking-[0.08em] text-ink-500 uppercase mb-3">
          Qual e o seu papel?
        </legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {PAPEIS.map((p) => (
            <label
              key={p.value}
              className={cn(
                "relative flex cursor-pointer flex-col gap-1 rounded-xl border-2 p-4 transition-all duration-200",
                papel === p.value
                  ? "border-aurora-emerald bg-emerald-50/70 shadow-sm shadow-aurora-emerald/10"
                  : "border-ink-900/8 bg-transparent hover:border-aurora-emerald/30 hover:bg-emerald-50/30"
              )}
            >
              <input
                type="radio"
                value={p.value}
                {...register("papel")}
                className="sr-only"
              />
              <span
                className={cn(
                  "text-sm font-semibold transition-colors",
                  papel === p.value ? "text-aurora-emerald" : "text-ink-900"
                )}
              >
                {p.label}
              </span>
              <span className="text-xs text-ink-500">{p.desc}</span>
            </label>
          ))}
        </div>
        {errors.papel ? (
          <p className="mt-2 text-xs text-destructive/90">{errors.papel.message}</p>
        ) : null}
      </fieldset>

      {/* ── Linhas editoriais: label + blank-line ── */}
      <div className="space-y-7">
        {/* Nome completo — linha inteira */}
        <LineRow label="Nome completo" error={errors.nome?.message}>
          <input
            placeholder="Como voce se chama?"
            className={lineInputClass}
            {...register("nome")}
          />
        </LineRow>

        {/* Dupla: e-mail + telefone */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          <LineRow label="E-mail" error={errors.email?.message}>
            <input
              type="email"
              placeholder="voce@email.com"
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

        {/* Dupla: cidade + campo dinâmico */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          <LineRow label="Cidade" error={errors.cidade?.message}>
            <input
              placeholder="Sua cidade"
              className={lineInputClass}
              {...register("cidade")}
            />
          </LineRow>

          {/* Campo dinâmico conforme o papel selecionado */}
          {papel === "estudante" ? (
            <LineRow label="Periodo" error={errors.periodo?.message}>
              <input
                placeholder="Ex.: 6o periodo"
                className={lineInputClass}
                {...register("periodo")}
              />
            </LineRow>
          ) : (
            <LineRow
              label={
                papel === "profissional"
                  ? "Especialidade"
                  : "Apoio (ex.: logistica)"
              }
              error={errors.especialidade?.message}
            >
              <input
                placeholder={
                  papel === "profissional"
                    ? "Ex.: Odontopediatria"
                    : "Ex.: Recepcao, transporte"
                }
                className={lineInputClass}
                {...register("especialidade")}
              />
            </LineRow>
          )}
        </div>

        {/* Instituicao (só para estudante) — linha inteira */}
        {papel === "estudante" ? (
          <div className="grid grid-cols-1 gap-7">
            <LineRow label="Instituicao de ensino" error={errors.instituicao?.message}>
              <input
                placeholder="Ex.: Unifran - 6o periodo"
                className={lineInputClass}
                {...register("instituicao")}
              />
            </LineRow>
          </div>
        ) : null}

        {/* Disponibilidade — linha inteira */}
        <LineRow label="Disponibilidade semanal" error={errors.disponibilidade?.message}>
          <input
            placeholder="Ex.: 2 manhas por semana"
            className={lineInputClass}
            {...register("disponibilidade")}
          />
        </LineRow>

        {/* Motivação — textarea */}
        <LineRow label="Por que voce quer participar?" error={errors.motivacao?.message}>
          <textarea
            placeholder="Compartilhe sua motivacao em poucas linhas..."
            className={lineTextareaClass}
            rows={2}
            {...register("motivacao")}
          />
        </LineRow>
      </div>

      {/* ── Botao massivo — pill alongado Verde Oficial ── */}
      <div className="pt-4">
        <p className="mb-5 text-[0.625rem] font-mono tracking-[0.18em] text-ink-400 uppercase">
          Em conformidade com a LGPD. Seus dados sao usados apenas para o programa.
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
              <span className="relative z-10 tracking-tight">Quero me cadastrar</span>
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
