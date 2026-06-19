"use client";

import * as React from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Counter animado — spring-driven para numero editorial
   ------------------------------------------------------------------ */
function EditorialCounter({
  value,
  decimals = 0,
  suffix,
  prefix,
  className,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { mass: 0.8, stiffness: 75, damping: 18 });
  const display = useTransform(spring, (latest) =>
    decimals > 0 ? latest.toFixed(decimals) : Math.floor(latest).toString()
  );

  React.useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  return (
    <span ref={ref} className={cn("font-numeric tabular-nums", className)}>
      {prefix}
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------
   Dados — 4 estatisticas-chave em formato editorial
   ------------------------------------------------------------------ */
type Stat = {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sub: string;
  note: string;
  accent: "mint" | "emerald" | "forest" | "verdant";
};

const STATS: Stat[] = [
  {
    value: 12.4,
    decimals: 1,
    suffix: "k",
    label: "criancas atendidas",
    sub: "no programa piloto",
    note: "02",
    accent: "mint",
  },
  {
    value: 48,
    label: "escolas parceiras",
    sub: "municipais e estaduais",
    note: "07",
    accent: "emerald",
  },
  {
    value: 73,
    suffix: "%",
    label: "reducao de queixas",
    sub: "de dor em 6 meses",
    note: "03",
    accent: "forest",
  },
  {
    value: 210,
    label: "profissionais",
    sub: "entre alunos e dentistas",
    note: "12",
    accent: "verdant",
  },
];

const accentMap: Record<typeof STATS[number]["accent"], string> = {
  mint: "text-aurora-mint",
  emerald: "text-aurora-emerald",
  forest: "text-aurora-forest",
  verdant: "text-aurora-verdant",
};

/* ------------------------------------------------------------------
   Stats — Magazine spread em night block
   Numero como arte, com hairline rules verticais
   ------------------------------------------------------------------ */
export function Stats() {
  return (
    <section className="relative overflow-hidden bg-night-950 text-bone-50">
      {/* Aurora glow sutil no fundo — gama verde exclusiva */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-aurora-mint/10 blur-[140px] animate-aurora" />
        <div className="absolute right-0 top-0 h-[360px] w-[360px] rounded-full bg-aurora-emerald/15 blur-[140px] animate-aurora" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-aurora-mint/8 blur-[120px] animate-aurora" />
      </div>

      {/* Hairline horizontal no topo */}
      <div className="absolute inset-x-0 top-0 h-px bg-bone-50/10" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 lg:py-40">
        {/* Header editorial */}
        <div className="mb-16 flex flex-col gap-6 sm:mb-20 lg:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="editorial-eyebrow text-bone-50/60">
              <span className="mr-3 inline-block h-1.5 w-1.5 rounded-full bg-aurora-mint align-middle" />
              Impacto
            </p>
            <h2 className="mt-6 display-large text-bone-50 text-balance">
              Impacto que se <span className="font-display-italic text-aurora-verdant">conta</span>.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.7] text-bone-50/60 text-pretty sm:text-base">
            Cada numero e uma crianca que voltou pra casa sorrindo. Cada porcentagem
            e uma aula que aconteceu sem dor. Cada escola e um territorio conquistado.
          </p>
        </div>

        {/* Stat spread — 4 colunas com hairline dividers */}
        <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4 lg:gap-y-0">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.21, 0.6, 0.35, 1] }}
              className={cn(
                "relative px-2 sm:px-6 lg:px-8",
                // Hairline esquerda a partir do 2º item (desktop)
                i > 0 && "lg:border-l lg:border-bone-50/10",
                // Hairline em mobile
                i % 2 === 1 && "border-l border-bone-50/10 sm:border-l-0 lg:border-l"
              )}
            >
              {/* Indicador numerico */}
              <p className="flex items-center gap-3 font-mono text-[10px] font-semibold tracking-[0.18em] text-bone-50/40">
                <span>{s.note.padStart(2, "0")}</span>
                <span className="h-px flex-1 bg-bone-50/10" />
              </p>

              {/* Numero massivo */}
              <p
                className={cn(
                  "mt-6 font-display font-light leading-[0.85] tracking-[-0.04em]",
                  "text-[clamp(3.5rem,9vw,8.5rem)]",
                  accentMap[s.accent]
                )}
              >
                <EditorialCounter
                  value={s.value}
                  decimals={s.decimals}
                  suffix={s.suffix}
                />
              </p>

              {/* Hairline */}
              <div className="mt-8 h-px w-12 bg-bone-50/20" />

              {/* Labels */}
              <p className="mt-5 text-base font-semibold text-bone-50 sm:text-lg">
                {s.label}
              </p>
              <p className="mt-1 text-xs leading-[1.6] text-bone-50/55 sm:text-sm">
                {s.sub}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Fonte discreta */}
        <div className="mt-16 flex flex-col gap-3 border-t border-bone-50/10 pt-6 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-bone-50/40">
            Dados do programa piloto 2024/2025
          </p>
        </div>
      </div>
    </section>
  );
}
