import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { Separator } from "@/components/ui/separator";
import { InstagramIcon, LinkedInIcon } from "@/components/icons/social";

const SEGMENTS = [
  { href: "/escolas", label: "Para Escolas" },
  { href: "/profissionais", label: "Para Profissionais" },
  { href: "/familias", label: "Para Familias" },
  { href: "/parceiros", label: "Para Parceiros" },
];

const INSTITUCIONAL = [
  { href: "/parceiros#modelo", label: "Modelo de negocio" },
  { href: "/parceiros#equipe", label: "Equipe fundadora" },
  { href: "/parceiros#impacto", label: "Dados de impacto" },
  { href: "/familias#consentimento", label: "Termo de consentimento" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-ink-900/8 bg-night-950 text-bone-50">
      <Container size="xl" className="py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo variant="white" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone-50/55">
              Plataforma que integra unidades moveis odontologicas a coordenacao digital,
              levando saude bucal de qualidade a criancas em escolas publicas.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-bone-50/55">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aurora-mint" />
                Franca, Sao Paulo — Brasil
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-aurora-mint" />
                contato@sorrisoemmovimento.com.br
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-aurora-mint" />
                +55 (16) 9 9999-0000
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-bone-50/40">
              Segmentos
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SEGMENTS.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-bone-50/65 transition-colors hover:text-bone-50"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-bone-50/40">
              Institucional
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {INSTITUCIONAL.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-bone-50/65 transition-colors hover:text-bone-50"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-bone-50/10 transition-colors hover:border-aurora-mint hover:bg-aurora-mint/10 hover:text-bone-50"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-bone-50/10 transition-colors hover:border-aurora-mint hover:bg-aurora-mint/10 hover:text-bone-50"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-bone-50/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-bone-50/40 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Sorriso em Movimento. Todos os direitos
            reservados.
          </p>
          <p>
            MVP desenvolvido para o <span className="font-semibold text-bone-50/65">Sebrae For Startups</span>.
          </p>
        </div>
      </Container>
    </footer>
  );
}
