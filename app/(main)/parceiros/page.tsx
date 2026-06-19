import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";

import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { BmcCanvas } from "@/components/parceiros/bmc-canvas";
import { ImpactStats } from "@/components/parceiros/impact-stats";
import { TeamGrid } from "@/components/parceiros/team-grid";
import { FundadoresForm } from "@/components/forms/fundadores-form";

export const metadata: Metadata = {
  title: "Para Parceiros",
  description:
    "Sebrae, Santa Casa e investidores: conheca o Business Model Canvas, indicadores de impacto, equipe fundadora e converse com os lideres do projeto.",
};

export default function ParceirosPage() {
  return (
    <>
      <PageHero
        eyebrow="Para parceiros institucionais"
        title={
          <>
            Um modelo de negocio desenhado para{" "}
            <span className="gradient-text">escalar impacto</span>.
          </>
        }
        description="Apresentamos a banca avaliadora, patrocinadores e futuros parceiros institucionais: BMC, indicadores financeiros, equipe e um canal direto com os fundadores."
        primaryCta={{
          href: "#contato",
          label: "Falar com os fundadores",
          icon: <Mail className="h-5 w-5" />,
        }}
        secondaryCta={{ href: "#modelo", label: "Ver Business Model Canvas" }}
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Parceiros" },
        ]}
      />

      <BmcCanvas />
      <ImpactStats />
      <TeamGrid />

      {/* =========================================================
          FORM — Documento Editorial Dark Mode
          (padrão Escolas/Profissionais, adaptado para fundo escuro)
          Coluna esquerda: suporte editorial com marcadores
          tipográficos de alto contraste.
          ========================================================= */}
      <Section spacing="lg" tone="primary" id="contato">
        <Container size="lg">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
            {/* ── Suporte editorial ── */}
            <Reveal className="lg:col-span-5">
              <span className="font-mono text-[0.625rem] font-semibold tracking-[0.28em] text-aurora-emerald/70 uppercase">
                — Canal direto
              </span>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-bone-50 sm:text-5xl lg:text-5xl text-balance">
                Fale com os{" "}
                <span className="text-aurora-emerald">fundadores</span>
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-bone-50/60 text-pretty">
                Mensagens vao direto para a triagem dos socios-fundadores. Sem intermediarios,
                sem comite de investimento. Resposta em ate 2 dias uteis.
              </p>

              <ul className="mt-10 space-y-5">
                {[
                  ["01", "Material especifico para o SEBRAE"],
                  ["02", "Deck financeiro sob NDA para investidores"],
                  ["03", "MOU e fluxos para saude parceira"],
                ].map(([num, text]) => (
                  <li key={num} className="flex items-center gap-4 group">
                    <span className="shrink-0 font-display text-xl font-semibold leading-none tracking-tight text-aurora-emerald/30 transition-colors duration-300 group-hover:text-aurora-emerald/60">
                      {num}
                    </span>
                    <span aria-hidden className="h-px w-6 shrink-0 bg-bone-50/15 transition-all duration-300 group-hover:w-10 group-hover:bg-aurora-emerald/30" />
                    <span className="text-base font-medium leading-snug text-bone-50/70 transition-colors duration-300 group-hover:text-bone-50">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* ── Form fill-in-the-blanks ── */}
            <Reveal className="lg:col-span-7" delay={0.1}>
              <FundadoresForm />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* =========================================================
          FULL-BLEED CROSS CTA — Verde Noturno Profundo
          Mesma cor do rodapé (bg-night-950): fusão visual
          contínua. Escala tipográfica massiva.
          ========================================================= */}
      <Section
        spacing="xl"
        tone="primary"
        className="text-center relative"
      >
        {/* Noise texturizado para profundidade tátil */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-noise-dark opacity-25"
        />

        {/* Glow ambiente — aurora difusa nas bordas */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-48 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-aurora-mint/6 blur-[150px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 left-0 h-64 w-96 rounded-full bg-aurora-emerald/5 blur-[120px]"
        />

        {/* Conteúdo centralizado */}
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 sm:gap-8 sm:px-6">
          <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-bone-50 sm:text-6xl lg:text-7xl xl:text-8xl text-balance">
            Quer entender como sua{" "}
            <span className="text-aurora-mint">escola pode participar</span>?
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-bone-50/50 sm:text-lg">
            Conheca o fluxo completo para instituicoes de ensino: agendamento, comunicacao com
            as familias e atendimento na propria escola.
          </p>

          {/* Botão premium: Verde Oficial vibrante com hover luminoso */}
          <Button
            asChild
            size="xl"
            className="mt-4 rounded-full bg-bone-50 text-aurora-forest hover:bg-bone-100 hover:shadow-2xl hover:shadow-black/30 border-0 font-bold tracking-tight active:scale-[0.97] transition-all px-14 sm:px-16"
          >
            <Link href="/escolas">
              Ver fluxo de escolas
              <span aria-hidden className="ml-2 inline-block text-xl">→</span>
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
