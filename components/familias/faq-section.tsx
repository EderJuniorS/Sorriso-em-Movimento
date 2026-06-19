"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";

const FAQ = [
  {
    q: "O atendimento na van e seguro para o meu filho(a)?",
    a: "Sim. As unidades seguem protocolo de biosseguranca do CFO, com autoclave Classe B, instrumentais rastreaveis e equipe com treinamento anual. Cada van e inspecionada por um responsavel tecnico antes de cada jornada.",
  },
  {
    q: "O procedimento e dolorido?",
    a: "Nao. A abordagem e essencialmente preventiva: avaliacao, profilaxia (limpeza), aplicacao de fluor e orientacao de higiene. Quando ha necessidade de procedimento invasivo, a crianca e encaminhada para a rede parceira (UBS, Santa Casa ou consultorio conveniado).",
  },
  {
    q: "Quanto custa para a familia?",
    a: "Nada. O programa e financiado por parceiros institucionais e patrocinadores. As familias nao pagam e nao precisam se deslocar — a van vai ate a escola.",
  },
  {
    q: "Como funciona o termo de consentimento?",
    a: "Voce acessa o termo digital nesta pagina, le as informacoes, preenche os dados do aluno e assina eletronicamente. O documento fica armazenado de forma segura e pode ser baixado a qualquer momento.",
  },
  {
    q: "E se meu filho precisar de tratamento continuo?",
    a: "Encaminhamos para a rede de saude publica ou para um dos parceiros. A escola e a familia recebem um relatorio com orientacoes e, quando autorizado, agendamos a continuidade no horario mais conveniente.",
  },
  {
    q: "Quem sao os profissionais que atendem?",
    a: "Dentistas registrados no CRO e estudantes de odontologia da Unifran, todos supervisionados por preceptores. Nenhum atendimento e feito sem a presenca de um responsavel tecnico.",
  },
  {
    q: "Como saberei o que foi feito com meu filho(a)?",
    a: "Voce recebe o prontuario digital por e-mail/WhatsApp em ate 48h apos o atendimento, com fotos (quando autorizado), indicacoes e proximos passos.",
  },
  {
    q: "Posso acompanhar o atendimento?",
    a: "A escola convida os pais para uma visita programada a van. Em casos de ansiedade da crianca, a equipe oferece um canal de videochamada durante o atendimento.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <Section spacing="lg" id="faq" tone="primary">
      {/* Aurora glows no fundo */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-aurora-mint/8 blur-[140px]" />
        <div className="absolute -right-32 bottom-1/4 h-[320px] w-[320px] rounded-full bg-aurora-cyan/10 blur-[120px]" />
      </div>

      <Container size="lg">
        <Reveal>
          <SectionHeader
            eyebrow="Perguntas frequentes"
            title={
              <>
                Duvidas comuns dos <span className="text-aurora-emerald">pais</span> e
                responsaveis
              </>
            }
            description="Reunimos as perguntas mais frequentes durante o piloto. Nao encontrou a sua? Fale com a equipe pelo formulario ao final."
            light
          />
        </Reveal>

        <Reveal delay={0.1}>
          {/* FAQ Tipográfico Editorial — perguntas flutuam sobre fundo escuro */}
          <div className="mx-auto mt-12 max-w-3xl">
            {FAQ.map((item, i) => {
              const isOpen = openIndex === i;

              return (
                <div
                  key={i}
                  className={cn(
                    "border-b border-white/10 transition-opacity duration-300",
                    i === FAQ.length - 1 && "border-0"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:opacity-80"
                    aria-expanded={isOpen}
                  >
                    {/* Pergunta em tipografia serifada */}
                    <span className="font-display text-lg font-semibold tracking-tight text-bone-50 sm:text-xl">
                      {item.q}
                    </span>

                    {/* Ícone +/× minimalista */}
                    <span
                      className={cn(
                        "relative inline-flex h-7 w-7 shrink-0 items-center justify-center transition-transform duration-300",
                        isOpen && "rotate-45"
                      )}
                    >
                      <span className="absolute h-px w-3.5 rounded-full bg-bone-50/40" />
                      <span className="absolute h-3.5 w-px rounded-full bg-bone-50/40" />
                    </span>
                  </button>

                  {/* Resposta com animação suave */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.21, 0.6, 0.35, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 text-base leading-relaxed text-bone-50/60 sm:text-lg">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
