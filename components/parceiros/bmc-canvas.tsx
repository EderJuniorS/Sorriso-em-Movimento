import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import {
  Boxes,
  Coins,
  HandshakeIcon as Handshake,
  Heart,
  Lightbulb,
  Megaphone,
  PackageOpen,
  RouteIcon as Route,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const BLOCKS = [
  {
    id: "parceiros",
    title: "Parceiros-Chave",
    icon: Handshake,
    items: [
      "Unifran (formacao e pesquisa)",
      "Santa Casa (encaminhamentos)",
      "Secretarias municipais de educacao",
    ],
  },
  {
    id: "atividades",
    title: "Atividades-Chave",
    icon: Boxes,
    items: [
      "Operacao das unidades moveis",
      "Gestao da plataforma de coordenacao",
      "Captacao e treinamento de voluntarios",
    ],
  },
  {
    id: "recursos",
    title: "Recursos-Chave",
    icon: PackageOpen,
    items: [
      "Frota de unidades moveis equipadas",
      "Plataforma de gestao de pacientes",
      "Rede de profissionais voluntarios",
    ],
  },
  {
    id: "proposta",
    title: "Proposta de Valor",
    icon: Lightbulb,
    highlight: true,
    items: [
      "Atendimento odontologico preventivo no territorio da escola",
      "Plataforma digital de coordenacao e prontuario",
      "Reducao de faltas por dor de dente",
    ],
  },
  {
    id: "relacionamento",
    title: "Relacionamento",
    icon: Heart,
    items: [
      "Atendimento presencial humanizado",
      "Suporte por WhatsApp para responsaveis",
      "Relatorios mensais para escolas e parceiros",
    ],
  },
  {
    id: "segmentos",
    title: "Segmentos de Cliente",
    icon: Users,
    items: [
      "Escolas publicas municipais e estaduais",
      "Familias em situacao de vulnerabilidade",
      "Investidores de impacto e patrocinadores",
    ],
  },
  {
    id: "canais",
    title: "Canais",
    icon: Route,
    items: [
      "Convenios com secretarias municipais de educacao",
      "Parcerias com instituicoes de ensino (Unifran)",
      "Plataforma web + app para familias",
    ],
  },
  {
    id: "receitas",
    title: "Fontes de Receita",
    icon: Coins,
    items: [
      "Contratos com poder publico (PPP social)",
      "Patrocinio corporativo de saude",
      "Editais de impacto (BNDES, Finep, SEBRAE)",
    ],
  },
  {
    id: "custos",
    title: "Estrutura de Custos",
    icon: Megaphone,
    items: [
      "Manutencao e operacao da frota",
      "Salarios da equipe tecnica fixa",
      "Tecnologia, marketing e captacao",
    ],
  },
];

export function BmcCanvas() {
  return (
    <Section spacing="lg" id="modelo" tone="primary">
      {/* Aurora glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-aurora-emerald/8 blur-[140px]" />
        <div className="absolute -right-32 bottom-1/3 h-[360px] w-[360px] rounded-full bg-aurora-cyan/8 blur-[120px]" />
      </div>

      <Container size="xl">
        <Reveal>
          <SectionHeader
            eyebrow="Business Model Canvas"
            title={
              <>
                Como o <span className="text-aurora-emerald">Sorriso em Movimento</span> se
                sustenta
              </>
            }
            description="Modelo desenhado para gerar impacto social mensuravel com sustentabilidade financeira. Cada bloco abaixo foi validado em conversas com a banca avaliadora do programa."
            light
          />
        </Reveal>

        {/* Desktop: 4-col Bento Grid */}
        <div className="mt-12 hidden overflow-x-auto pb-2 lg:block">
          <div className="grid min-w-[920px] grid-cols-4 gap-px bg-white/[0.04]">
            {/* Col 1 — parceiros / atividades / recursos */}
            <div className="flex flex-col">
              <BentoBlock id="parceiros" />
              <BentoBlock id="atividades" />
              <BentoBlock id="recursos" />
            </div>
            {/* Col 2 — proposta + relacionamento */}
            <div className="flex flex-col">
              <BentoBlock id="proposta" />
              <BentoBlock id="relacionamento" />
            </div>
            {/* Col 3 — segmentos + canais */}
            <div className="flex flex-col">
              <BentoBlock id="segmentos" />
              <BentoBlock id="canais" />
            </div>
            {/* Col 4 — receitas + custos */}
            <div className="flex flex-col">
              <BentoBlock id="receitas" />
              <BentoBlock id="custos" />
            </div>
          </div>
        </div>

        {/* Mobile: vertical stack */}
        <ul className="mt-10 flex flex-col gap-px lg:hidden">
          {BLOCKS.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.04}>
              <li>
                <BentoBlock id={b.id} mobile />
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

function BentoBlock({
  id,
  mobile = false,
}: {
  id: string;
  mobile?: boolean;
}) {
  const block = BLOCKS.find((b) => b.id === id);
  if (!block) return null;
  const Icon = block.icon;

  return (
    <div
      className={cn(
        "flex h-full flex-col p-5 transition-all",
        block.highlight
          ? "bg-emerald-500/[0.06]"
          : "bg-white/[0.02] hover:bg-white/[0.04]",
        !mobile && "border-b border-r border-white/[0.06] last:border-b-0",
        mobile && "border border-white/[0.06] rounded-lg bg-white/[0.02]"
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "inline-flex h-7 w-7 items-center justify-center rounded-lg",
            block.highlight
              ? "bg-aurora-emerald/15 text-aurora-emerald"
              : "bg-white/[0.06] text-bone-50/50"
          )}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <h3
          className={cn(
            "font-display text-sm font-semibold tracking-tight",
            block.highlight ? "text-aurora-emerald" : "text-bone-50/80"
          )}
        >
          {block.title}
        </h3>
      </div>

      {/* Items */}
      <ul className="mt-3 space-y-1.5">
        {block.items.map((it, i) => (
          <li key={i} className="flex gap-2 text-xs leading-relaxed text-bone-50/55">
            <span
              aria-hidden
              className="mt-[5px] inline-block h-1 w-1 shrink-0 rounded-full bg-bone-50/25"
            />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
