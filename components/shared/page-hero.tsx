import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Noise } from "@/components/effects/noise";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  eyebrowClassName?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  primaryCta?: { href: string; label: string; icon?: React.ReactNode };
  secondaryCta?: { href: string; label: string };
  breadcrumbs?: { label: string; href?: string }[];
  align?: "left" | "center";
  tone?: "default" | "primary" | "mint" | "amber" | "bone";
  className?: string;
}

const toneMap = {
  default: "bg-bone-50",
  primary: "bg-gradient-to-b from-sky-50 via-white to-white",
  mint: "bg-gradient-to-b from-mint-50 via-white to-white",
  amber: "bg-gradient-to-b from-amber-50 via-white to-white",
  bone: "bg-bone-50",
};

export function PageHero({
  eyebrow,
  eyebrowClassName,
  title,
  description,
  primaryCta,
  secondaryCta,
  breadcrumbs,
  align = "left",
  tone = "default",
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-border/60",
        toneMap[tone],
        className
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      {/* Soft halos */}
      <div
        aria-hidden
        className="absolute -top-32 -right-24 -z-10 h-96 w-96 rounded-full bg-mint-300/25 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-24 -z-10 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl"
      />
      <Noise opacity={0.035} blend="multiply" className="-z-10" />

      <Container size="xl" className="relative py-14 sm:py-20 lg:py-24">
        {breadcrumbs?.length ? (
          <nav
            aria-label="Trilha"
            className="mb-6 flex flex-wrap items-center gap-1 text-sm text-muted-foreground"
          >
            {breadcrumbs.map((b, i) => (
              <span key={i} className="inline-flex items-center gap-1">
                {b.href ? (
                  <Link href={b.href} className="transition-colors hover:text-foreground">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-foreground/80">{b.label}</span>
                )}
                {i < breadcrumbs.length - 1 ? (
                  <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                ) : null}
              </span>
            ))}
          </nav>
        ) : null}

        <div
          className={cn(
            "flex flex-col gap-5",
            align === "center" ? "items-center text-center" : "items-start text-left",
            align === "center" ? "mx-auto max-w-3xl" : "max-w-3xl"
          )}
        >
          <Badge variant="default" className={cn("uppercase tracking-wider bg-emerald-100 text-emerald-800 border-emerald-200", eyebrowClassName)}>
            {eyebrow}
          </Badge>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[60px] text-balance">
            {title}
          </h1>
          {description ? (
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty">
              {description}
            </p>
          ) : null}
          {(primaryCta || secondaryCta) && (
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              {primaryCta ? (
                <Button asChild variant="aurora" size="lg" className="w-full sm:w-auto">
                  <Link href={primaryCta.href}>
                    {primaryCta.icon}
                    {primaryCta.label}
                  </Link>
                </Button>
              ) : null}
              {secondaryCta ? (
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                </Button>
              ) : null}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
