import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  maxWidth?: "sm" | "md" | "lg";
  /** Usar paleta clara (bone-50) para secoes em fundo escuro. */
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  maxWidth = "md",
  light = false,
}: SectionHeaderProps) {
  const widths = { sm: "max-w-xl", md: "max-w-2xl", lg: "max-w-3xl" };
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center mx-auto" : "items-start text-left",
        widths[maxWidth],
        className
      )}
    >
      {eyebrow ? (
        <Badge
          variant="default"
          className={cn(
            "uppercase tracking-wider",
            light
              ? "border-emerald-400/20 bg-emerald-500/15 text-emerald-300 backdrop-blur-sm"
              : "bg-emerald-100 text-emerald-800 border-emerald-200"
          )}
        >
          {eyebrow}
        </Badge>
      ) : null}
      <h2 className={cn(
        "font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance",
        light ? "text-bone-50" : "text-foreground",
      )}>
        {title}
      </h2>
      {description ? (
        <p className={cn(
          "text-base sm:text-lg text-pretty leading-relaxed",
          light ? "text-bone-50/65" : "text-muted-foreground",
        )}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
