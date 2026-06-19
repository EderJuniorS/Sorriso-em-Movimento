"use client";

import * as React from "react";
import { motion } from "framer-motion";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Steps — editorial timeline limpa (leitura em F)
   ------------------------------------------------------------------ */
const STEPS = [
  {
    n: "01",
    label: "A escola agenda.",
    title: "Agendamento digital em 2 minutos",
    text: "A coordenacao preenche o formulario, escolhe data e horario. Recebe confirmacao imediata por WhatsApp e email — sem burocracia, sem ligacao.",
    meta: "Digital",
  },
  {
    n: "02",
    label: "A van vai ate la.",
    title: "Unidade movel autonoma",
    text: "Van equipada com 2 consultorios, equipe de biosseguranca, materiais descartaveis e gerador. Chega no horario e estaciona dentro do patio.",
    meta: "Presencial",
  },
  {
    n: "03",
    label: "Cuidado acontece.",
    title: "Atendimento humanizado",
    text: "Avaliacao, profilaxia, orientacao de higiene oral e encaminhamento para a rede publica quando necessario. Tudo supervisionado por CD responsavel.",
    meta: "Clinico",
  },
  {
    n: "04",
    label: "A familia recebe.",
    title: "Prontuario e consentimento",
    text: "Pais e escola recebem o prontuario digital, indicadores agregados por turma e o consentimento arquivado em compliance com a LGPD.",
    meta: "Digital",
  },
] as const;

const ease = [0.21, 0.6, 0.35, 1] as const;

/* ------------------------------------------------------------------
   Step row — grid limpo: numero a esquerda, conteudo a direita
   ------------------------------------------------------------------ */
function StepRow({
  step,
  index,
}: {
  step: (typeof STEPS)[number];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease }}
      className="relative py-12 sm:py-16 lg:py-20"
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-4 lg:gap-x-10">
        {/* Numero — proporcional, ancora o bloco */}
        <div className="col-span-12 sm:col-span-2 lg:col-span-1">
          <p
            className={cn(
              "font-display font-light leading-[0.85] tracking-[-0.04em] text-ink-900",
              "text-[clamp(2.5rem,6vw,5rem)]"
            )}
          >
            {step.n}
          </p>
        </div>

        {/* Conteudo — headline + descricao como bloco unico */}
        <div className="col-span-12 sm:col-span-10 lg:col-span-11">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="editorial-eyebrow text-aurora-emerald">
              <span className="mr-2 inline-block h-1 w-1 rounded-full bg-aurora-mint align-middle" />
              Passo {step.n}
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ink-300">
              {step.meta.toUpperCase()}
            </span>
          </div>

          <h3 className="mt-4 display-medium text-ink-900 text-balance leading-snug">
            <span className="font-display-italic text-aurora-verdant">{step.label}</span>{" "}
            <span className="text-ink-900">{step.title}</span>
          </h3>

          <p className="mt-4 max-w-prose text-base leading-[1.7] text-ink-600 text-pretty sm:text-lg sm:leading-[1.65]">
            {step.text}
          </p>
        </div>
      </div>

      {/* Hairline horizontal — separador forte entre blocos */}
      {index < STEPS.length - 1 && (
        <div className="absolute inset-x-0 bottom-0 h-px bg-ink-900/10" />
      )}
    </motion.article>
  );
}

/* ------------------------------------------------------------------
   Como Funciona — secao de leitura fluida (F-pattern)
   ------------------------------------------------------------------ */
export function ComoFunciona() {
  return (
    <Section spacing="editorial" tone="bone" id="como-funciona">
      <div className="absolute inset-x-0 top-0 h-px bg-ink-900/10" />

      <Container size="xl" asymmetric="wide">
        {/* Header editorial — layout direto, sem decoracao confusa */}
        <div className="mb-16 sm:mb-20 lg:mb-24">
          <p className="editorial-eyebrow">
            <span className="mr-3 inline-block h-1.5 w-1.5 rounded-full bg-aurora-emerald align-middle" />
            O processo
          </p>

          <div className="mt-6 grid grid-cols-12 gap-y-6 lg:gap-x-12">
            <div className="col-span-12 lg:col-span-6">
              <h2 className="display-large text-ink-900 text-balance leading-tight">
                Quatro movimentos{" "}
                <span className="font-display-italic text-aurora-verdant">do cuidado.</span>
              </h2>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <p className="text-base leading-[1.7] text-ink-600 text-pretty sm:text-lg">
                Um fluxo desenhado para nao atrapalhar a rotina escolar. Cada etapa
                e combinada com a coordenacao pedagogica, registrada em prontuario
                digital e comunicada a familia — mesmo quando a crianca nao leva
                bilhete para casa.
              </p>
            </div>
          </div>
        </div>

        {/* Hairline editorial antes dos passos */}
        <div className="h-px w-full bg-ink-900/15" />

        {/* Timeline — blocos alinhados verticalmente */}
        <ol className="divide-y divide-ink-900/10">
          {STEPS.map((s, i) => (
            <li key={s.n}>
              <StepRow step={s} index={i} />
            </li>
          ))}
        </ol>

        {/* Nota Editorial — citação de respiro centralizada */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.9, ease }}
          className="mt-20 border-t border-ink-900/10 pt-12 lg:pt-16"
        >
          <div className="mx-auto max-w-3xl">
            <p className="editorial-eyebrow text-center lg:text-left">
              <span className="mr-3 inline-block h-1.5 w-1.5 rounded-full bg-aurora-mint align-middle" />
              Nota editorial
            </p>
            <p className="drop-cap mt-8 text-center text-base leading-[1.8] text-ink-600 text-pretty sm:text-lg lg:text-left">
              Cuidar de saude bucal em escola publica nao e caridade — e politica
              publica. Por isso cada componente do programa foi desenhado para ser
              replicavel, auditavel e economicamente sustentavel sem depender de
              doacao recorrente.
            </p>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
