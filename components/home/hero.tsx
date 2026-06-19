"use client";

import * as React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Calendar, ArrowDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Noise } from "@/components/effects/noise";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Variants cinematograficos — entrada com fade + slide
   ------------------------------------------------------------------ */
const ease = [0.21, 0.6, 0.35, 1] as const;

const wordVariants: Variants = {
  hidden: { y: 24, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      delay: 0.3 + i * 0.08,
      ease,
    },
  }),
};

const captionVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.8 + i * 0.12, ease },
  }),
};

/* ------------------------------------------------------------------
   Headline com split-words (editorial reveal)
   ------------------------------------------------------------------ */
function SplitHeadline({ text, className, italic = false }: { text: string; className?: string; italic?: boolean }) {
  const words = text.split(" ");
  return (
    <h1 className={cn("display-massive text-ink-900 leading-snug", className)}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block align-bottom"
          style={{ marginRight: "0.25em" }}
        >
          <motion.span
            custom={i}
            variants={wordVariants}
            initial="hidden"
            animate="visible"
            className={cn("inline-block pb-4 pr-3", italic && "font-display-italic text-aurora-verdant")}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

/* ------------------------------------------------------------------
   Hero — composicao editorial sem ilustracoes abstratas
   ------------------------------------------------------------------ */
export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-aurora">
      {/* Noise overlay sutil */}
      <div
        aria-hidden
        className="absolute inset-0 bg-noise opacity-[0.05] mix-blend-multiply"
      />

      {/* Aurora orbs (flutuantes) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-[480px] w-[480px] rounded-full bg-aurora-mint/15 blur-[120px] animate-aurora" />
        <div className="absolute right-0 top-1/3 h-[520px] w-[520px] rounded-full bg-aurora-emerald/12 blur-[120px] animate-aurora" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-aurora-cyan/15 blur-[120px] animate-aurora" />
      </div>

      <Noise opacity={0.04} blend="multiply" className="opacity-70" />

      <div className="relative min-h-[100svh] px-5 sm:px-8 lg:px-16 xl:px-20 py-16 sm:py-24 lg:py-32 flex flex-col justify-between">
          {/* Top: indicador discreto */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            <span className="editorial-eyebrow">
              <span className="mr-3 inline-block h-1.5 w-1.5 rounded-full bg-aurora-emerald align-middle" />
              Programa piloto — Brasil
            </span>
          </motion.div>

          {/* Center: massive headline + subtitle + CTAs */}
          <div className="max-w-[1400px]">
            <SplitHeadline
              text="Saúde bucal que vai até a escola da criança"
              italic
            />

            <motion.p
              custom={0}
              variants={captionVariants}
              initial="hidden"
              animate="visible"
              className="mt-10 max-w-2xl text-lg leading-[1.6] text-ink-700 text-pretty sm:text-xl"
            >
              Combinamos unidades moveis odontologicas equipadas com uma plataforma
              digital de coordenacao. Resultado: atendimento preventivo de qualidade,
              sem tirar a crianca da escola e sem custo para a familia.
            </motion.p>

            <motion.div
              custom={1}
              variants={captionVariants}
              initial="hidden"
              animate="visible"
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/escolas#agendar">
                  <Calendar className="h-4 w-4" />
                  Agendar visita
                </Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="w-full sm:w-auto group"
              >
                <Link href="/parceiros#modelo">
                  Ver modelo de negocio
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Bottom: trust strip editorial */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="mt-12 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-ink-900/10 pt-6 sm:grid-cols-3 lg:grid-cols-4"
          >
            {[
              "Biosseguranca CFO + ANVISA",
              "Equipe supervisionada",
              "Van 100% no territorio",
              "Consentimento digital",
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-ink-300 font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-xs font-medium text-ink-700">{t}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:flex flex-col items-center gap-2"
        >
          <span className="editorial-eyebrow">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4 text-ink-500" />
          </motion.div>
        </motion.div>
    </section>
  );
}
