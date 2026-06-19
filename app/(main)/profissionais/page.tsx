import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  HeartHandshake,
  Lightbulb,
  Stethoscope,
} from "lucide-react";

import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/shared/section-header";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { CadastroProfissionalForm } from "@/components/forms/cadastro-profissional-form";

export const metadata: Metadata = {
  title: "Para Profissionais e Unifran",
  description:
    "Dentistas, professores e alunos de odontologia: participem da jornada de validacao, ganhem horas complementares e gerem impacto social real.",
};

const PILLARS = [
  {
    icon: HeartHandshake,
    title: "Impacto social real",
    text: "Atendimento direto a criancas em situacao de vulnerabilidade. Seu trabalho fica visivel em cada relatorio publicado.",
  },
  {
    icon: Award,
    title: "Horas complementares",
    text: "Convenio com a Unifran para emissao de horas complementares validadas para alunos de graduacao.",
  },
  {
    icon: Lightbulb,
    title: "Inovacao na pratica",
    text: "Voce trabalha com plataforma digital propria, prontuario integrado e protocolos de odontopediatria modernos.",
  },
  {
    icon: Stethoscope,
    title: "Supervisao especialista",
    text: "Todos os atendimentos sao supervisionados por preceptores com CRO ativo. Seguranca para a crianca e para a sua formacao.",
  },
];

const TIMELINE = [
  { when: "1. Cadastro", what: "Preencha o formulario. Em ate 2 dias, nossa equipe entra em contato." },
  { when: "2. Treinamento", what: "4h online sobre protocolos clinicos, biosseguranca e uso da plataforma." },
  { when: "3. Validacao", what: "Atenda 1-2 criancas acompanhado por preceptor em uma escola piloto." },
  { when: "4. Atuacao", what: "Entre na escala oficial. Voce escolhe 1-3 manhas por semana." },
];

export default function ProfissionaisPage() {
  return (
    <>
      {/* =========================================================
          Hero — badge translúcido, título com display serifado
          e palavras-chave no Verde Oficial
          ========================================================= */}
      <PageHero
        eyebrow="Para profissionais"
        eyebrowClassName="bg-emerald-500/15 text-emerald-700 border-emerald-400/20 backdrop-blur-sm"
        title={
          <>
            Sua <span className="text-aurora-emerald">carteira</span> mais do que pacientes:{" "}
            <br className="hidden sm:block" />
            <span className="text-aurora-emerald">futuro</span> de criancas.
          </>
        }
        description="Dentistas, professores e alunos de odontologia da Unifran: participem do piloto, gerem impacto real e ganhem horas complementares com mentoria de especialistas."
        primaryCta={{ href: "#cadastro", label: "Quero me cadastrar", icon: <ArrowRight className="h-5 w-5" /> }}
        secondaryCta={{ href: "/parceiros#equipe", label: "Conhecer a equipe" }}
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Profissionais" },
        ]}
        tone="mint"
      />

      {/* =========================================================
          Pilares — Grid Editorial Geométrico
          Quadrantes exatos com números tipográficos massivos
          como marca d'água, linhas ultra finas e padding extremo.
          Fundo branco natural — sem faixa cinza.
          ========================================================= */}
      <Section spacing="lg" id="pilares">
        <Container size="xl">
          <Reveal>
            <SectionHeader
              eyebrow="Por que participar"
              title={<>Quatro razoes para estar nessa jornada</>}
              description="Construimos o programa com base na vivencia de preceptores e coordenadores de estagio da Unifran."
            />
          </Reveal>

          <div className="mt-16 grid grid-cols-1 border-t border-l border-black/10 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, i) => {
              const num = String(i + 1).padStart(2, "0");
              return (
                <Reveal key={p.title} delay={i * 0.06}>
                  <article className="relative overflow-hidden border-b border-r border-black/10 p-12 sm:p-14 lg:p-16">
                    {/* Número tipográfico massivo como marca d'água */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -top-5 -right-3 select-none font-numeric text-[clamp(6rem,14vw,14rem)] leading-none text-aurora-emerald/8"
                    >
                      {num}
                    </span>

                    {/* Conteúdo sobreposto */}
                    <div className="relative">
                      <span className="inline-flex h-11 w-11 items-center justify-center text-aurora-emerald">
                        <p.icon className="h-7 w-7" strokeWidth={1.5} />
                      </span>
                      <h3 className="mt-7 font-display text-2xl font-semibold leading-snug tracking-tight text-ink-900">
                        {p.title}
                      </h3>
                      <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-500 text-pretty">
                        {p.text}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* =========================================================
          Timeline — NÃO ALTERAR (validada)
          Da inscricao ao primeiro atendimento — fundo verde escuro
          ========================================================= */}
      <Section spacing="lg" tone="primary" id="processo">
        <Container size="xl">
          <Reveal>
            <SectionHeader
              eyebrow="Como funciona"
              title={<>Da inscricao ao primeiro atendimento</>}
              description="Um processo desenhado para nao atrapalhar sua rotina academica ou profissional."
              light
            />
          </Reveal>

          <div className="relative mt-16 lg:mt-24">
            <div
              aria-hidden
              className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-emerald-400/20 via-emerald-400/10 to-transparent lg:block"
            />

            <div className="relative space-y-16 lg:space-y-28">
              {TIMELINE.map((s, i) => {
                const num = String(i + 1).padStart(2, "0");
                const stepName = s.when.replace(/^\d+\.\s*/, "");
                const even = i % 2 === 0;

                return (
                  <Reveal key={s.when} delay={i * 0.06}>
                    <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-8">
                      <div className={even ? "lg:text-right lg:pr-12" : "lg:order-2 lg:pl-12"}>
                        <span className="font-display text-[5rem] font-bold leading-none text-white/[0.07] sm:text-[7rem] lg:text-[9rem]">
                          {num}
                        </span>
                      </div>

                      <div className={even ? "lg:pl-12" : "lg:order-1 lg:pr-12"}>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-aurora-mint">
                          {stepName}
                        </span>
                        <p className="mt-3 max-w-lg text-base leading-relaxed text-bone-50/70 sm:text-lg">
                          {s.what}
                        </p>
                      </div>

                      <span
                        aria-hidden
                        className="absolute left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-emerald-400/35 bg-night-950 lg:block"
                        style={{ top: `${i * 28 + 2}rem` }}
                      />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Container>
      </Section>

      {/* =========================================================
          FORM — Documento Editorial (padrão Escolas)
          Coluna esquerda: suporte editorial elegante com
          marcadores tipográficos. Coluna direita:
          fill-in-the-blanks + radio cards premium.
          ========================================================= */}
      <Section spacing="lg" id="cadastro">
        <Container size="lg">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
            {/* ── Suporte editorial ── */}
            <Reveal className="lg:col-span-5">
              <span className="font-mono text-[0.625rem] font-semibold tracking-[0.28em] text-ink-400 uppercase">
                — Inscricao aberta
              </span>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-5xl text-balance">
                Junte-se a{" "}
                <span className="text-aurora-emerald">primeira turma</span>{" "}
                de voluntarios
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-ink-500 text-pretty">
                Vagas limitadas para garantir supervisao de qualidade. Apos o cadastro, nossa
                equipe agenda uma conversa de 20 minutos para entender sua disponibilidade.
              </p>

              <ul className="mt-10 space-y-5">
                {[
                  ["01", "Cancelamento a qualquer momento"],
                  ["02", "Atestado digital de participacao"],
                  ["03", "Networking com preceptores e fundadores"],
                ].map(([num, text]) => (
                  <li key={num} className="flex items-center gap-4 group">
                    <span className="shrink-0 font-display text-xl font-semibold leading-none tracking-tight text-aurora-emerald/30 transition-colors duration-300 group-hover:text-aurora-emerald/60">
                      {num}
                    </span>
                    <span aria-hidden className="h-px w-6 shrink-0 bg-ink-900/15 transition-all duration-300 group-hover:w-10 group-hover:bg-aurora-emerald/30" />
                    <span className="text-base font-medium leading-snug text-ink-700 transition-colors duration-300 group-hover:text-ink-900">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* ── Form fill-in-the-blanks ── */}
            <Reveal className="lg:col-span-7" delay={0.1}>
              <CadastroProfissionalForm />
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
        tone="night"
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
            Conhece uma escola que{" "}
            <span className="text-aurora-mint">precisa desse projeto</span>?
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-bone-50/50 sm:text-lg">
            Indique uma escola publica e nos entramos em contato com a coordenacao.
            Voce e o elo entre o projeto e quem mais precisa.
          </p>

          {/* Botão de alto contraste: fundo branco, texto verde escuro */}
          <Button
            asChild
            size="xl"
            className="mt-4 rounded-full bg-bone-50 text-aurora-forest hover:bg-bone-100 hover:shadow-2xl hover:shadow-black/30 border-0 font-bold tracking-tight active:scale-[0.97] transition-all px-14 sm:px-16"
          >
            <Link href="/escolas">
              Indicar uma escola
              <span aria-hidden className="ml-2 inline-block text-xl">→</span>
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
