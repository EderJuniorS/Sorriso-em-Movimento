import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  FileSignature,
  HeartHandshake,
  ShieldCheck,
  Smile,
} from "lucide-react";

import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/shared/section-header";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Biosseguranca } from "@/components/familias/biosseguranca";
import { FaqSection } from "@/components/familias/faq-section";
import { ConsentimentoModal } from "@/components/familias/consentimento-modal";

export const metadata: Metadata = {
  title: "Para Familias",
  description:
    "Transparencia total para pais e responsaveis: biosseguranca, FAQ, e termo de consentimento digital explicado passo a passo.",
};

const TRUST = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Voce sempre informado",
    text: "Receba o prontuario digital do seu filho(a) em ate 48h, com fotos (quando autorizado) e orientacoes detalhadas.",
  },
  {
    number: "02",
    icon: HeartHandshake,
    title: "Voce no controle",
    text: "O atendimento so acontece com o seu consentimento. Voce pode revogar a qualquer momento, sem burocracia.",
  },
  {
    number: "03",
    icon: Smile,
    title: "Experiencia gentil",
    text: "Equipe treinada em odontopediatria, com abordagem ludica e tempo dedicado para conquistar a confianca da crianca.",
  },
];

export default function FamiliasPage() {
  return (
    <>
      <PageHero
        eyebrow="Para familias"
        title={
          <>
            Saude bucal do seu filho,{" "}
            <span className="text-aurora-emerald">sem susto e sem custo</span>.
          </>
        }
        description="Voce fica sabendo tudo, antes, durante e depois do atendimento. Sem letras miudas, sem termos juridicos impossiveis — e sem pagar nada."
        primaryCta={{
          href: "#consentimento",
          label: "Ver termo de consentimento",
          icon: <FileSignature className="h-5 w-5" />,
        }}
        secondaryCta={{ href: "#faq", label: "Tirar duvidas" }}
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Familias" },
        ]}
        tone="amber"
        className="[background:white]"
      />

      <Biosseguranca />

      {/* Confianca — Bloco tipográfico com marcas d'agua */}
      <Section spacing="lg" id="confianca">
        <Container size="xl">
          <Reveal>
            <SectionHeader
              eyebrow="Transparencia"
              title={<>Sua tranquilidade <span className="text-aurora-emerald">e nossa prioridade</span></>}
              description="Antes de cada atendimento, voce recebe informacoes claras. Depois, o prontuario digital completo."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            {TRUST.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.06}>
                <article className="group relative overflow-hidden rounded-none p-6 sm:p-8">
                  {/* Numero como marca d'agua */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-3 -left-2 select-none font-numeric text-[clamp(5rem,12vw,10rem)] leading-none text-aurora-emerald/8"
                  >
                    {t.number}
                  </span>

                  {/* Conteudo sobreposto */}
                  <div className="relative">
                    <span className="inline-flex h-10 w-10 items-center justify-center text-aurora-emerald">
                      <t.icon className="h-6 w-6" strokeWidth={1.5} />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-semibold leading-snug tracking-tight text-ink-900">
                      {t.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-500 text-pretty">
                      {t.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <FaqSection />

      {/* Termo de consentimento */}
      <Section spacing="lg" id="consentimento" tone="primary">
        <Container size="md" className="text-center">
          <Reveal>
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-500/15 text-emerald-300 shadow-aurora">
              <FileSignature className="h-6 w-6" />
            </div>
            <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-bone-50 sm:text-4xl text-balance">
              Termo de Consentimento Digital
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-bone-50/65 text-pretty">
              Voce pode visualizar o modelo completo do termo, entender as clausulas e simular
              o fluxo de assinatura — tudo isso sem compromisso.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ConsentimentoModal
                trigger={
                  <Button variant="aurora" size="xl">
                    <FileSignature className="h-4 w-4" />
                    Visualizar termo completo
                  </Button>
                }
              />
              <Button asChild variant="outline" size="xl" className="border-emerald-400/25 text-emerald-300 hover:border-emerald-400/50 hover:bg-emerald-500/10">
                <Link href="#faq">
                  Ler perguntas frequentes
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-bone-50/55">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-aurora-emerald" />
                Assinatura eletronica com validade juridica
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-aurora-emerald" />
                Armazenamento criptografado
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-aurora-emerald" />
                Revogacao a qualquer momento
              </li>
            </ul>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
