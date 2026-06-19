import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article" | "header" | "footer" | "main";
  spacing?: "none" | "sm" | "md" | "lg" | "xl" | "editorial";
  tone?:
    | "default"
    | "primary"
    | "bone"
    | "bone-warm"
    | "night"
    | "forest"
    | "aurora";
}

const spacingMap = {
  none: "py-0",
  sm: "py-14 sm:py-20",
  md: "py-20 sm:py-28",
  lg: "py-24 sm:py-36",
  xl: "py-28 sm:py-44",
  editorial: "py-32 sm:py-48 lg:py-56",
};

const toneMap = {
  default: "bg-background",
  primary: "bg-night-950 text-bone-50",
  bone: "bg-bone-50",
  "bone-warm": "bg-bone-100",
  night: "bg-night-950 text-bone-50",
  forest: "bg-forest-950 text-bone-50",
  aurora: "bg-aurora-night text-bone-50",
};

export function Section({
  className,
  as: Tag = "section",
  spacing = "lg",
  tone = "default",
  ...props
}: SectionProps) {
  return (
    <Tag
      className={cn("relative overflow-hidden", spacingMap[spacing], toneMap[tone], className)}
      {...props}
    />
  );
}
