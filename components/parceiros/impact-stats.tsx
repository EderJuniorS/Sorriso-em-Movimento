import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { LineChart } from "lucide-react";

const KPIS = [
  { label: "ROI social (SROI)", value: "R$ 3,2", sub: "para cada R$ 1 investido" },
  { label: "Custo por aluno", value: "R$ 18", sub: "por ciclo de 6 meses" },
  { label: "Breakeven operacional", value: "Mês 11", sub: "considerando 5 vans ativas" },
  { label: "Payback para patrocinador", value: "14 meses", sub: "modelo com 1 van piloto" },
];

const PROJECTION = [
  { year: "Ano 1", vans: 3, alunos: 3600, receita: "R$ 360k" },
  { year: "Ano 2", vans: 7, alunos: 8400, receita: "R$ 1,1M" },
  { year: "Ano 3", vans: 15, alunos: 18000, receita: "R$ 2,4M" },
];

export function ImpactStats() {
  return (
    <Section spacing="lg" id="impacto">
      <Container size="xl">
        <Reveal>
          <SectionHeader
            eyebrow="Viabilidade financeira"
            title={
              <>
                Numeros que sustentam a <span className="text-aurora-emerald">escala</span>
              </>
            }
            description="Cenarios conservadores baseados no piloto real de 12 meses. A planilha completa e compartilhada na primeira conversa com a banca."
          />
        </Reveal>

        {/* KPI — números tipográficos massivos, sem caixas */}
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {KPIS.map((k, i) => (
            <Reveal key={k.label} delay={i * 0.05}>
              <div className="flex flex-col">
                <span className="font-numeric text-4xl font-bold leading-none tracking-tight text-aurora-emerald sm:text-5xl lg:text-6xl">
                  {k.value}
                </span>
                <span className="mt-3 text-xs font-semibold uppercase tracking-wider text-ink-500">
                  {k.label}
                </span>
                <span className="mt-0.5 text-sm text-ink-500/70">{k.sub}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Tabela financeira — lista monoespaçada editorial */}
        <Reveal delay={0.2}>
          <div className="mt-16 rounded-2xl border border-ink-900/8 bg-bone-50/60 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 border-b border-ink-900/8 pb-4">
              <LineChart className="h-4 w-4 text-aurora-emerald" />
              <h3 className="font-display text-base font-semibold text-ink-900">
                Cenario de projecao
              </h3>
            </div>
            <p className="mt-3 text-xs text-ink-500">
              Premissas: ticket medio de parceria institucional + patrocinio corporativo.
            </p>

            {/* Cabeçalho — desktop */}
            <div className="mt-6 hidden grid-cols-12 gap-4 border-b border-ink-900/8 pb-3 text-xs font-semibold uppercase tracking-wider text-ink-500 sm:grid">
              <div className="col-span-3">Periodo</div>
              <div className="col-span-3 text-right">Vans ativas</div>
              <div className="col-span-3 text-right">Alunos / ano</div>
              <div className="col-span-3 text-right">Receita estimada</div>
            </div>

            {/* Linhas */}
            <div className="divide-y divide-ink-900/6">
              {PROJECTION.map((row) => (
                <div
                  key={row.year}
                  className="grid grid-cols-2 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="col-span-2 sm:col-span-3">
                    <span className="font-display text-base font-semibold text-ink-900">
                      {row.year}
                    </span>
                  </div>
                  <div className="col-span-1 text-right sm:col-span-3">
                    <span className="font-mono text-sm text-ink-700">{row.vans}</span>
                  </div>
                  <div className="col-span-1 text-right sm:col-span-3">
                    <span className="font-mono text-sm text-ink-700">
                      {row.alunos.toLocaleString("pt-BR")}
                    </span>
                  </div>
                  <div className="col-span-2 text-right sm:col-span-3">
                    <span className="font-mono text-sm font-semibold text-aurora-emerald">
                      {row.receita}
                    </span>
                  </div>

                  {/* Labels mobile */}
                  <div className="col-span-2 flex gap-4 text-[10px] uppercase tracking-wider text-ink-400 sm:hidden">
                    <span>{row.vans} vans</span>
                    <span>{row.alunos.toLocaleString("pt-BR")} alunos</span>
                    <span className="ml-auto">{row.receita}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-2 flex items-center gap-2 border-t border-ink-900/6 pt-4 text-xs text-ink-500">
              <LineChart className="h-3 w-3" />
              Numeros ilustrativos. Planilha financeira completa enviada sob NDA.
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
