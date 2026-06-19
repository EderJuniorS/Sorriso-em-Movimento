"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Segments — 4 capitulos editoriais, paleta verde exclusiva
   ------------------------------------------------------------------ */
const SEGMENTS = [
  {
    n: "01",
    label: "Escola",
    pitch: "Direcao e coordenacao pedagogica",
    text: "Convenca sua direcao, reduza faltas por dor de dente e ganhe um diferencial de saude para sua comunidade escolar.",
    cta: "Quero na minha escola",
    href: "/escolas",
    accent: "mint",
    featured: true,
    meta: "PRIMARIO",
  },
  {
    n: "02",
    label: "Profissional",
    pitch: "Dentistas e alunos de odontologia",
    text: "Ganhe horas complementares, mentoria clinica e experiencia pratica com impacto social real em territorio.",
    cta: "Quero participar",
    href: "/profissionais",
    accent: "emerald",
    featured: false,
    meta: "REDE CLINICA",
  },
  {
    n: "03",
    label: "Familia",
    pitch: "Pais e responsaveis",
    text: "Entenda como funciona a biosseguranca, tire duvidas e assine o termo de consentimento digital pelo celular.",
    cta: "Tirar duvidas",
    href: "/familias",
    accent: "verdant",
    featured: false,
    meta: "CUIDADO",
  },
  {
    n: "04",
    label: "Parceiro",
    pitch: "Sebrae, Santa Casa e investidores",
    text: "Acesse o modelo de negocio, indicadores de viabilidade e fale diretamente com a equipe fundadora do programa.",
    cta: "Falar com fundadores",
    href: "/parceiros",
    accent: "forest",
    featured: false,
    meta: "NEGOCIO",
  },
] as const;

const accentMap: Record<typeof SEGMENTS[number]["accent"], { text: string; dot: string }> = {
  mint: { text: "text-aurora-emerald", dot: "bg-aurora-mint" },
  emerald: { text: "text-aurora-emerald", dot: "bg-aurora-emerald" },
  verdant: { text: "text-aurora-verdant", dot: "bg-aurora-forest" },
  forest: { text: "text-aurora-forest", dot: "bg-aurora-forest" },
};

const ease = [0.21, 0.6, 0.35, 1] as const;

/* ------------------------------------------------------------------
   Chapter row — bloco alinhado a esquerda com CTA a direita
   ------------------------------------------------------------------ */
function ChapterRow({
  segment,
  isLast,
}: {
  segment: (typeof SEGMENTS)[number];
  isLast: boolean;
}) {
  const a = accentMap[segment.accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, ease }}
      className="group relative"
    >
      <Link
        href={segment.href}
        className="relative block py-12 sm:py-16 lg:py-18"
        aria-label={`${segment.label} — ${segment.cta}`}
      >
        <div className="grid grid-cols-12 items-start gap-x-6 gap-y-4 lg:gap-x-10">
          {/* Numero — ancora visual do bloco */}
          <div className="col-span-2 sm:col-span-1">
            <p
              className={cn(
                "font-display font-light leading-[0.85] tracking-[-0.04em] text-ink-900",
                "text-[clamp(2rem,5vw,4rem)]"
              )}
            >
              {segment.n}
            </p>
          </div>

          {/* Conteudo — meta + titulo + descricao em bloco coeso */}
          <div className="col-span-10 sm:col-span-7 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="editorial-eyebrow">
                <span className={cn("mr-2 inline-block h-1 w-1 rounded-full align-middle", a.dot)} />
                {segment.meta}
              </span>
              {segment.featured && (
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-aurora-emerald">
                  · PUBLICADO
                </span>
              )}
            </div>

            <h3 className="mt-3 display-medium text-ink-900 text-balance leading-snug">
              <span className="font-display-italic text-aurora-verdant">Para</span>{" "}
              <span>{segment.label.toLowerCase()}.</span>
            </h3>

            <p className="mt-3 max-w-prose text-base leading-[1.7] text-ink-600 text-pretty sm:text-lg sm:leading-[1.65]">
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ink-400">
                {segment.pitch.toUpperCase()}
              </span>
              <br />
              {segment.text}
            </p>
          </div>

          {/* CTA — seta editorial alinhada verticalmente */}
          <div className="col-span-12 sm:col-span-4 lg:col-span-3 sm:self-center sm:text-right">
            <span
              className={cn(
                "inline-flex items-center gap-2 text-sm font-semibold transition-colors sm:flex-row-reverse sm:gap-3",
                "text-ink-900 group-hover:" + a.text
              )}
            >
              <span className="hidden h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 transition-all duration-500 group-hover:border-ink-900/40 sm:inline-flex">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span className="text-balance">{segment.cta}</span>
            </span>
          </div>
        </div>

        {/* Hover overlay sutil */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(94, 234, 212, 0.04) 50%, transparent 100%)",
          }}
        />
      </Link>

      {!isLast && <div className="h-px w-full bg-ink-900/10" />}
    </motion.div>
  );
}

/* ------------------------------------------------------------------
   Segmentacao — sumario de capitulos em leitura F
   ------------------------------------------------------------------ */
export function Segmentacao() {
  return (
    <Section spacing="editorial" tone="bone" id="segmentos">
      <div className="absolute inset-x-0 top-0 h-px bg-ink-900/10" />

      <Container size="xl" asymmetric="wide">
        {/* Header editorial — layout direto em grid */}
        <div className="mb-16 sm:mb-20 lg:mb-24">
          <p className="editorial-eyebrow">
            <span className="mr-3 inline-block h-1.5 w-1.5 rounded-full bg-aurora-emerald align-middle" />
            Perspectivas
          </p>

          <div className="mt-6 grid grid-cols-12 gap-y-6 lg:gap-x-12">
            <div className="col-span-12 lg:col-span-6">
              <h2 className="display-large text-ink-900 text-balance leading-tight">
                A plataforma,{" "}
                <span className="font-display-italic text-aurora-verdant">por perspectiva.</span>
              </h2>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <p className="text-base leading-[1.7] text-ink-600 text-pretty sm:text-lg">
                Quatro perspectivas, um so programa. Cada uma tem um caminho
                proprio, conteudo especifico e um formulario desenhado para a sua
                realidade — sem formulario generico de landing page.
              </p>

              <Link
                href="/escolas"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-900 underline decoration-ink-900/30 underline-offset-4 transition-colors hover:decoration-ink-900"
              >
                Comecar pela escola
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Hairline editorial antes do indice */}
        <div className="h-px w-full bg-ink-900/15" />

        {/* Indice de capitulos — blocos alinhados, sem watermark confuso */}
        <div className="divide-y divide-ink-900/10">
          {SEGMENTS.map((s, i) => (
            <ChapterRow
              key={s.href}
              segment={s}
              isLast={i === SEGMENTS.length - 1}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
