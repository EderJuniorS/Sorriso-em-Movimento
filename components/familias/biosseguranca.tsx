import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/shared/reveal";
import {
  ShieldCheck,
  Sparkles,
  Syringe,
  HeartPulse,
  FileBadge2,
  Users2,
} from "lucide-react";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Esterilização rigorosa",
    text: "Autoclave Classe B em cada unidade. Instrumentos passam por ciclos validados e rastreáveis, com indicadores químicos e biológicos em cada lote — nada é deixado ao acaso.",
  },
  {
    icon: Sparkles,
    title: "Materiais descartáveis",
    text: "Luvas, máscaras, sugadores, copos e protetores são de uso único e descartados em lixo hospitalar certificado — nenhum item é reutilizado entre pacientes.",
  },
  {
    icon: Syringe,
    title: "Equipe vacinada",
    text: "Todos os profissionais comprovam vacinação em dia e treinamento anual em biossegurança, com plano de contingência documentado para cada unidade móvel.",
  },
  {
    icon: HeartPulse,
    title: "Atendimento humanizado",
    text: "Especialistas em odontopediatria com abordagem lúdica e tempo genuinamente dedicado a cada criança — sem pressa, sem fila de espera, sem atropelo.",
  },
  {
    icon: FileBadge2,
    title: "Documentação completa",
    text: "Cada procedimento gera prontuário digital com identificação do profissional responsável, registro do lote dos materiais e data-hora do atendimento.",
  },
  {
    icon: Users2,
    title: "Consentimento informado",
    text: "Nenhum atendimento ocorre sem o termo digital assinado pelo responsável legal — com validade jurídica plena e revogável a qualquer momento, sem burocracia.",
  },
];

export function Biosseguranca() {
  return (
    <Section spacing="lg" id="biosseguranca">
      <Container size="xl">
        {/* Sticky Sidebar Layout — assimétrico 4+7 em desktop */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20 items-start">
          {/* — Coluna fixa (título da seção) — */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <div className="flex flex-col gap-6">
                <span className="editorial-eyebrow">Biossegurança</span>
                <h2 className="font-display text-5xl leading-[1.05] tracking-tight text-ink-900 sm:text-6xl lg:text-7xl text-balance">
                  Cuidamos do seu filho{" "}
                  <span className="text-aurora-emerald">com o rigor</span>{" "}
                  que você espera
                </h2>
                <p className="text-lg leading-relaxed text-ink-500 sm:text-xl text-pretty">
                  Adotamos protocolos que seguem as normas do CFO e da ANVISA, com
                  rastreabilidade ponta a ponta — do lacre do material à liberação
                  do responsável.
                </p>
                <p className="text-base leading-relaxed text-ink-400 sm:text-lg text-pretty">
                  Nosso compromisso vai além do cuidado clínico. Transformamos a
                  sala de aula em um ambiente seguro e acolhedor, garantindo que o
                  contato da criança com a odontologia seja uma experiência positiva,
                  livre de traumas e totalmente supervisionada por especialistas.
                </p>
                <p className="text-base leading-relaxed text-ink-400 sm:text-lg text-pretty">
                  Para nós, a prevenção nas escolas é o caminho definitivo para
                  erradicar problemas bucais na infância. Ao integrar saúde e
                  educação no mesmo ambiente, removemos barreiras logísticas para
                  os pais e garantimos acesso contínuo a tratamentos de excelência.
                </p>
                <p className="text-base leading-relaxed text-ink-400 sm:text-lg text-pretty">
                  Nossa equipe clínica atua fundamentada na psicologia infantil.
                  Cada etapa é conduzida de forma lúdica e extremamente paciente,
                  respeitando os limites da criança para transformar qualquer medo
                  em curiosidade.
                </p>
                <p className="text-base leading-relaxed text-ink-400 sm:text-lg text-pretty">
                  A família nunca fica no escuro. Você tem acesso integral a
                  laudos, fotos intraorais e um canal de comunicação direto com os
                  dentistas responsáveis, construindo uma ponte de confiança
                  inabalável entre a escola, a clínica e a sua casa.
                </p>
              </div>
            </Reveal>
          </div>

          {/* — Coluna rolável (itens editoriais) — */}
          <div className="flex flex-col divide-y divide-ink-900/8 lg:col-span-7 lg:col-start-6">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06} className="py-12 first:pt-0 last:pb-0">
                <article>
                  <div className="flex items-start gap-6">
                    {/* Ícone monocromático em Verde Oficial */}
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-aurora-emerald/8 text-aurora-emerald">
                      <p.icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-ink-900">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-500 sm:text-base text-pretty">
                        {p.text}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
