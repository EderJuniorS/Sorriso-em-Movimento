import type { Metadata } from "next";
import Link from "next/link";
import {
  Calendar,
  Clock,
  HeartHandshake,
  PiggyBank,
  ShieldCheck,
  TrendingDown,
  Users2,
} from "lucide-react";

import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/shared/section-header";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { InteresseEscolaForm } from "@/components/forms/interesse-escola-form";

export const metadata: Metadata = {
  title: "Para Escolas",
  description:
    "Convenca a direcao: reducao de faltas por dor de dente, sem custo para a familia e zero burocracia para a coordenacao.",
};

const BENEFICIOS = [
  {
    icon: TrendingDown,
    title: "Reduzir faltas por dor de dente",
    text: "Ate 73% de reducao nas queixas de odontalgia em escolas que implementam o programa.",
  },
  {
    icon: PiggyBank,
    title: "Sem custo para a escola",
    text: "Programa financiado por patrocinadores e parcerias institucionais. Zero impacto no orcamento.",
  },
  {
    icon: Clock,
    title: "Zero burocracia",
    text: "A escola so precisa agendar e comunicar as familias. A gente cuida de todo o resto.",
  },
  {
    icon: HeartHandshake,
    title: "Engajamento das familias",
    text: "As familias recebem o prontuario digital e ficam mais proximas da rotina escolar.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "A adesao foi imediata. Em 3 meses, a coordenacao ja nao recebia reclamacao de crianca com dor de dente. Mudou nossa relacao com as familias.",
    name: "Adriana Campos",
    role: "Diretora · E.M. Prof. Maria Helena (Franca/SP)",
  },
  {
    quote:
      "Os alunos adoraram a experiencia. Tivemos aumento no cuidado com a higiene bucal e a APM passou a divulgar o trabalho como case da escola.",
    name: "Lucas Almeida",
    role: "Coordenador pedagogico · E.E. Dom Pedro II (Ribeirão Preto/SP)",
  },
];

export default function EscolasPage() {
  return (
    <>
      <PageHero
        tone="bone"
        eyebrow="Para escolas"
        eyebrowClassName="bg-emerald-500/15 text-emerald-700 border-emerald-400/20 backdrop-blur-sm"
        title={
          <>
            Menos faltas, mais sorrisos. <br className="hidden sm:block" />
            <span className="text-aurora-emerald">Zero custo</span> para a sua instituicao.
          </>
        }
        description="Em uma manha, sua escola oferece atendimento odontologico preventivo a todos os alunos com termo de consentimento assinado. A coordenacao gasta menos de 30 minutos para agendar."
        primaryCta={{ href: "#agendar", label: "Agendar visita", icon: <Calendar className="h-5 w-5" /> }}
        secondaryCta={{ href: "/familias#faq", label: "Ver duvidas dos pais" }}
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Escolas" },
        ]}
      />

      {/* =========================================================
          Beneficios — Grid Editorial Geométrico
          Quadrantes exatos com números tipográficos massivos
          como marca d'água e padding extremo
          ========================================================= */}
      <Section spacing="lg" id="beneficios">
        <Container size="xl">
          <Reveal>
            <SectionHeader
              eyebrow="Por que aderir"
              title={<>Beneficios institucionais claros</>}
              description="A direcao escolar precisa defender a decisao. Por isso transformamos cada beneficio em um indicador mensuravel."
            />
          </Reveal>

          <div className="mt-16 grid grid-cols-1 border-t border-l border-black/10 sm:grid-cols-2">
            {BENEFICIOS.map((b, i) => {
              const num = String(i + 1).padStart(2, "0");
              return (
                <Reveal key={b.title} delay={i * 0.06}>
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
                        <b.icon className="h-7 w-7" strokeWidth={1.5} />
                      </span>
                      <h3 className="mt-7 font-display text-2xl font-semibold leading-snug tracking-tight text-ink-900">
                        {b.title}
                      </h3>
                      <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-500 text-pretty">
                        {b.text}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Como funciona para a escola — fundo escuro premium */}
      <Section spacing="lg" tone="primary" id="fluxo-escola">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-1/4 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-aurora-mint/8 blur-[140px]" />
          <div className="absolute -right-32 bottom-1/4 h-[320px] w-[320px] rounded-full bg-aurora-cyan/10 blur-[120px]" />
        </div>

        <Container size="xl">
          <Reveal>
            <SectionHeader
              eyebrow="Passo a passo"
              title={<>O que pedimos da coordenacao</>}
              description="Em media, 30 minutos de coordenacao para colocar 300 alunos em fila — e 1 manha para atende-los."
              light
            />
          </Reveal>

          {/* Timeline — NÃO ALTERAR */}
          <div className="relative mt-16 lg:mt-20">
            <ol className="relative grid grid-cols-1 gap-12 md:gap-8 lg:grid-cols-4">
              {[
                { n: "01", t: "Agendamento", d: "Preenche o formulario e indica 2-3 datas possiveis." },
                { n: "02", t: "Comunicacao", d: "Enviamos o kit de comunicacao para a escola enviar aos pais." },
                { n: "03", t: "Consentimentos", d: "Familias assinam o termo digital direto pelo celular." },
                { n: "04", t: "Atendimento", d: "Van chega 30 min antes. A equipe cuida de tudo." },
              ].map((s, i) => (
                <Reveal key={s.n} delay={i * 0.05}>
                  <li className="relative flex flex-col items-center text-center">
                    <span className="font-display text-[5.5rem] font-bold leading-none tracking-tighter text-emerald-400/30 sm:text-[7rem] lg:text-[6.5rem]">
                      {s.n}
                    </span>
                    <span
                      aria-hidden
                      className="relative z-10 mt-1 hidden h-2.5 w-2.5 shrink-0 rounded-full border-2 border-emerald-400/40 bg-night-950 lg:block"
                    />
                    <span
                      aria-hidden
                      className="hidden h-5 w-px bg-gradient-to-b from-emerald-400/20 to-transparent lg:block"
                    />
                    <div className="mt-4 lg:mt-1">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-bone-50">
                        {s.t}
                      </h3>
                      <p className="mt-2 max-w-64 text-sm leading-relaxed text-bone-50/60">
                        {s.d}
                      </p>
                    </div>
                    {i < 3 && (
                      <span
                        aria-hidden
                        className="absolute -bottom-6 left-1/2 h-6 w-px -translate-x-1/2 bg-gradient-to-b from-emerald-400/25 to-transparent lg:hidden"
                      />
                    )}
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* =========================================================
          Depoimentos — Pull-Quotes Editoriais de Luxo
          Aspas geométricas no Verde Oficial, tipografia serifada
          ampliada, linha divisória fina conectando o autor
          ========================================================= */}
      <Section spacing="lg" id="depoimentos">
        <Container size="xl">
          <Reveal>
            <SectionHeader
              eyebrow="Vozes das escolas"
              title={<>Quem ja adotou, recomenda</>}
            />
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <figure className="relative">
                  {/* Aspas geométricas gigantes — Verde Oficial / baixa opacidade */}
                  <span
                    aria-hidden
                    className="absolute -top-8 -left-4 select-none font-serif text-[12rem] leading-none text-aurora-emerald/10 sm:text-[16rem] lg:-top-12 lg:-left-6"
                  >
                    &ldquo;
                  </span>

                  {/* Citação — fonte Display serifada itálica ampliada */}
                  <blockquote className="relative z-10 font-display text-2xl italic leading-snug tracking-tight text-ink-800 sm:text-3xl lg:text-4xl lg:leading-[1.15]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  {/* Linha divisória fina + autor assimétrico */}
                  <div className="mt-10 border-t border-black/10 pt-6">
                    <figcaption
                      className={
                        "flex items-center gap-4 " +
                        (i === 0 ? "" : "flex-row-reverse")
                      }
                    >
                      <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-aurora-emerald to-aurora-forest text-lg font-bold text-white shadow-md">
                        {t.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                      <div className={i === 0 ? "text-left" : "text-right"}>
                        <p className="text-base font-semibold text-ink-900">{t.name}</p>
                        <p className="mt-0.5 text-sm leading-snug text-ink-500">{t.role}</p>
                      </div>
                    </figcaption>
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* =========================================================
          FORM — Documento Editorial equilibrado
          Coluna esquerda recalibrada: título na medida certa
          para atuar como suporte elegante ao fill-in-the-blanks.
          ========================================================= */}
      <Section spacing="lg" id="agendar">
        <Container size="lg">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
            {/* ── Suporte editorial ── */}
            <Reveal className="lg:col-span-5">
              <span className="font-mono text-[0.625rem] font-semibold tracking-[0.28em] text-ink-400 uppercase">
                — Proximo passo
              </span>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-5xl text-balance">
                Agende uma{" "}
                <span className="text-aurora-emerald">visita tecnica</span>
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-ink-500 text-pretty">
                Vamos ate a sua escola para entender o contexto, mostrar a van e alinhar o
                cronograma. Em 1 semana voce tem a resposta completa.
              </p>

              <ul className="mt-10 space-y-5">
                {[
                  ["01", "Visita gratuita e sem compromisso"],
                  ["02", "Material de comunicacao para os pais"],
                  ["03", "Cronograma detalhado em ate 5 dias uteis"],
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
              <InteresseEscolaForm />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* =========================================================
          FULL-BLEED CROSS CTA — Verde Noturno Profundo
          Mesma cor do rodapé (bg-night-950): a fusão é visual
          e contínua, sem bordas ou interrupções.
          Tipografia Display serifada massiva como centro absoluto.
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
            E se voce for dentista <br className="md:hidden" />
            ou{" "}
            <span className="text-aurora-mint">aluno de odontologia</span>?
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-bone-50/50 sm:text-lg">
            O programa tambem aceita voluntarios da area clinica e academica.
            Sua contribuicao transforma sorrisos.
          </p>

          {/* Botão de alto contraste: fundo branco, texto verde escuro */}
          <Button
            asChild
            size="xl"
            className="mt-4 rounded-full bg-bone-50 text-aurora-forest hover:bg-bone-100 hover:shadow-2xl hover:shadow-black/30 border-0 font-bold tracking-tight active:scale-[0.97] transition-all px-14 sm:px-16"
          >
            <Link href="/profissionais">
              Ver fluxo de profissionais
              <span aria-hidden className="ml-2 inline-block text-xl">→</span>
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
