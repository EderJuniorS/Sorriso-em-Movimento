import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { Mail, Sparkles } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";
import { cn } from "@/lib/utils";

interface Member {
  nome: string;
  papel: string;
  bio: string;
  initials: string;
  linkedin?: string;
  github?: string;
  email?: string;
  destaque?: string;
}

const TEAM: Member[] = [
  {
    nome: "Mariana Oliveira",
    papel: "CEO & Co-fundadora",
    bio: "Odontopediatra, 8 anos de atuacao em saude publica. Mestre em Saude Coletiva pela USP-RP.",
    initials: "MO",
    linkedin: "#",
    email: "#",
    destaque: "Lideranca clinica",
  },
  {
    nome: "Rafael Teixeira",
    papel: "CTO & Co-fundador",
    bio: "Engenheiro de software, ex-olist. Especialista em produtos digitais de saude (LGPD, RDC).",
    initials: "RT",
    linkedin: "#",
    github: "#",
    email: "#",
    destaque: "Plataforma & dados",
  },
  {
    nome: "Beatriz Lima",
    papel: "COO & Co-fundadora",
    bio: "Administradora com foco em operacoes de impacto. Coordena a rede de voluntarios e escolas.",
    initials: "BL",
    linkedin: "#",
    email: "#",
    destaque: "Operacoes & parcerias",
  },
  {
    nome: "Prof. Dr. Carlos Souza",
    papel: "Mentor · Unifran",
    bio: "Coordenador de Odontologia da Unifran, supervisor clinico e orientador de pesquisa.",
    initials: "CS",
    linkedin: "#",
    email: "#",
    destaque: "Mentor academico",
  },
];

export function TeamGrid() {
  return (
    <Section spacing="lg" id="equipe">
      <Container size="xl">
        <Reveal>
          <SectionHeader
            eyebrow="Equipe fundadora"
            title={
              <>
                Pessoas por tras do <span className="text-aurora-emerald">sorriso</span>
              </>
            }
            description="Combinamos experiencia clinica, tecnologia e gestao publica para tirar o projeto do papel — com o suporte de mentores academicos e da Unifran."
          />
        </Reveal>

        {/* Magazine-style portrait grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.nome} delay={i * 0.06}>
              <article className="group flex flex-col">
                {/* Portrait — large typographic monogram as stand-in for photo */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ink-900/4">
                  <span
                    aria-hidden
                    className="absolute inset-0 flex items-center justify-center select-none"
                  >
                    <span className="font-display text-[5rem] font-bold leading-none tracking-tight text-ink-900/8 sm:text-[6rem] lg:text-[7rem]">
                      {m.initials}
                    </span>
                  </span>

                  {/* Destaque badge overlaid on portrait */}
                  {m.destaque ? (
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full border border-ink-900/8 bg-bone-50/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-600 backdrop-blur-sm">
                      <Sparkles className="h-3 w-3 text-aurora-emerald" />
                      {m.destaque}
                    </span>
                  ) : null}
                </div>

                {/* Text block */}
                <div className="mt-5 space-y-2">
                  <h3 className="font-display text-xl font-semibold leading-tight text-ink-900">
                    {m.nome}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-aurora-emerald">
                    {m.papel}
                  </p>
                  <p className="text-sm leading-relaxed text-ink-500/80">{m.bio}</p>
                </div>

                {/* Social — subtle */}
                <div className="mt-4 flex items-center gap-2">
                  {m.linkedin ? (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`LinkedIn de ${m.nome}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink-900/8 text-ink-400 transition-colors hover:border-aurora-emerald/30 hover:text-aurora-emerald"
                    >
                      <LinkedInIcon className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {m.github ? (
                    <a
                      href={m.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`GitHub de ${m.nome}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink-900/8 text-ink-400 transition-colors hover:border-aurora-emerald/30 hover:text-aurora-emerald"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {m.email ? (
                    <a
                      href={`mailto:${m.email}`}
                      aria-label={`E-mail para ${m.nome}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink-900/8 text-ink-400 transition-colors hover:border-aurora-emerald/30 hover:text-aurora-emerald"
                    >
                      <Mail className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
