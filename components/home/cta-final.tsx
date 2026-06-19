"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Noise } from "@/components/effects/noise";

const ease = [0.21, 0.6, 0.35, 1] as const;

/* ------------------------------------------------------------------
   CtaFinal — Magazine closing spread (night block editorial)
   ------------------------------------------------------------------ */
export function CtaFinal() {
  return (
    <section className="relative overflow-hidden bg-night-950 text-bone-50">
      {/* Aurora glows no fundo — Northern Lights */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/3 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-aurora-mint/12 blur-[160px] animate-aurora" />
        <div className="absolute right-0 top-0 h-[480px] w-[480px] rounded-full bg-aurora-violet/15 blur-[160px] animate-aurora" />
        <div className="absolute bottom-0 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-aurora-cyan/10 blur-[140px] animate-aurora" />
      </div>

      {/* Hairline topo */}
      <div className="absolute inset-x-0 top-0 h-px bg-bone-50/10" />

      <Noise opacity={0.04} blend="multiply" className="opacity-70" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 lg:py-44">
        {/* Topo */}
        <div className="mb-16 flex flex-wrap items-end justify-between gap-y-6 sm:mb-20 lg:mb-28">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="editorial-eyebrow text-bone-50/60">
              <span className="mr-3 inline-block h-1.5 w-1.5 rounded-full bg-aurora-mint align-middle" />
              Proximo passo
            </p>
          </div>
        </div>

        {/* Headline de fechamento — assimetria marcante */}
        <div className="grid grid-cols-12 gap-y-8 lg:gap-x-12">
          {/* Numero massivo decorativo */}
          <div className="col-span-12 lg:col-span-2">
            <p
              className={cn(
                "font-display font-light leading-[0.85] tracking-[-0.06em] text-bone-50/12",
                "text-[clamp(5rem,16vw,12rem)]"
              )}
              aria-hidden
            >
              →
            </p>
          </div>

          {/* Headline principal */}
          <div className="col-span-12 lg:col-span-10">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.1, ease }}
              className="display-massive text-bone-50 text-balance"
            >
              A primeira van pode estar na sua{" "}
              <span className="font-display-italic text-aurora-verdant">escola</span>{" "}
              em menos de trinta <span className="font-display-italic text-aurora-verdant">dias.</span>
            </motion.h2>
          </div>
        </div>

        {/* Hairline editorial */}
        <div className="mt-16 h-px w-full bg-bone-50/10 sm:mt-20" />

        {/* Bloco descritivo + CTAs */}
        <div className="mt-16 grid grid-cols-12 gap-y-10 lg:gap-x-12 lg:mt-20">
          {/* Lado esquerdo — descricao editorial */}
          <div className="col-span-12 lg:col-span-6">
            <p className="text-lg leading-[1.7] text-bone-50/80 text-pretty sm:text-xl">
              Conectamos sua escola a uma equipe clinica supervisionada por
              cirurgiao-dentista responsavel, sem custo para a familia e sem
              atrapalhar a rotina escolar. O consentimento e digital, o relatorio
              chega no celular da familia, e a coordenacao pedagogica recebe os
              indicadores agregados por turma.
            </p>
            <p className="mt-6 font-mono text-[10px] font-semibold tracking-[0.18em] text-bone-50/40">
              PROTOCOLO BIOSSEGURANCA CFO + ANVISA · LGPD COMPLIANCE
            </p>
          </div>

          {/* Lado direito — CTAs editoriais */}
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <div className="flex flex-col gap-6">
              {/* CTA primario — massive arrow link */}
              <Link
                href="/escolas#agendar"
                className="group relative block border-t border-bone-50/15 py-8 transition-colors hover:border-aurora-mint/40"
              >
                <div className="flex items-center justify-between gap-6">
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-bone-50/40">
                      01 / ACAO PRIMARIA
                    </p>
                    <p className="mt-3 font-display text-2xl font-medium text-bone-50 sm:text-3xl text-balance">
                      Agendar visita{" "}
                      <span className="font-display-italic text-aurora-verdant">agora</span>
                    </p>
                    <p className="mt-2 text-sm text-bone-50/55">
                      Formulario de 2 minutos, confirmacao em 24h.
                    </p>
                  </div>
                  <span className="inline-flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border border-bone-50/20 bg-bone-50/5 transition-all duration-700 group-hover:border-aurora-mint/60 group-hover:bg-aurora-mint/10">
                    <ArrowRight className="h-5 w-5 text-bone-50 transition-transform duration-700 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>

              {/* CTA secundario */}
              <Link
                href="/parceiros#contato"
                className="group block border-t border-bone-50/15 py-6 transition-colors hover:border-aurora-violet/40"
              >
                <div className="flex items-center justify-between gap-6">
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-bone-50/40">
                      02 / CONVERSA DIRETA
                    </p>
                    <p className="mt-2 font-display text-lg font-medium text-bone-50/90 sm:text-xl text-balance">
                      Falar com a equipe fundadora
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-bone-50/50 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bone-50" />
                </div>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
