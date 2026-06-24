import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { Sparkles } from "lucide-react";
import { LinkedInIcon } from "@/components/icons/social";

interface Member {
  nome: string;
  papel: string;
  bio: string;
  image: string;
  linkedin?: string;
  github?: string;
  email?: string;
  destaque?: string;
}

const TEAM: Member[] = [
  {
    nome: "Caleandra Santos",
    papel: "CEO & LÍDER",
    bio: "Visionária por trás do modelo de negócio, responsável pela estratégia global e por garantir a expansão escalável do impacto social nas escolas.",
    image: "/image/Caleandra.jpeg",
    linkedin: "https://www.linkedin.com/in/caleandra-santos-5b7b18339/",
    email: "#",
    destaque: "Liderança & estratégia",
  },
  {
    nome: "Éder Junior",
    papel: "CO-FUNDADOR & PROGRAMADOR",
    bio: "Arquiteto da plataforma tecnológica, garantindo escalabilidade, segurança de dados em nuvem e uma experiência digital sem atritos.",
    image: "/image/Eder.jpeg",
    linkedin: "https://www.linkedin.com/in/ederjuniormatossilva/",
    github: "#",
    email: "#",
    destaque: "Plataforma & dados",
  },
  {
    nome: "Jazmin Souza",
    papel: "CO-FUNDADORA & MARKETING",
    bio: "Estrategista de crescimento e marca, conectando a missão do projeto com o ecossistema de escolas, profissionais parceiros e investidores.",
    image: "/image/Jazmin.jpeg",
    linkedin: "https://www.linkedin.com/in/jazmin-maria-martins-de-sousa-24a061356/",
    email: "#",
    destaque: "Marketing & growth",
  },
  {
    nome: "Alicya Alecrim",
    papel: "CO-FUNDADORA & DESIGN",
    bio: "Guardiã da experiência visual e UX, traduzindo o cuidado e o rigor clínico em uma interface digital premium, fluida e acessível.",
    image: "/image/Alicya.jpeg",
    linkedin: "https://www.linkedin.com/in/alicya-alecrim-68b10a352/",
    email: "#",
    destaque: "Design & UX",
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
                {/* Portrait — photo with editorial treatment */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ink-900/4">
                  <img
                    src={m.image}
                    alt={m.nome}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500"
                  />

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

                {/* Social — apenas LinkedIn */}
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
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
