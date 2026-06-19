import * as React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "default" | "white" | "compact";
}

export function Logo({ className, variant = "default" }: LogoProps) {
  const tone = variant === "white" ? "text-bone-50" : "text-ink-900";
  const sub = variant === "white" ? "text-aurora-mint" : "text-aurora-emerald";
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-night-900 to-aurora-emerald text-bone-50 shadow-leaf"
      >
        <ToothMark className="h-5 w-5" />
      </span>
      <div className="flex flex-col leading-none">
        <span className={cn("font-display text-base font-bold tracking-tight", tone)}>
          Sorriso
        </span>
        <span className={cn("text-[10px] font-semibold uppercase tracking-[0.18em]", sub)}>
          em movimento
        </span>
      </div>
    </div>
  );
}

/** Tooth + motion path mark — original SVG. */
function ToothMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M7.5 3.5C5.5 3.5 4 5 4 7c0 2 .8 3.5 1.3 5 .4 1.2.7 2.5.9 4 .1 1.5.2 4.5 1.6 4.5 1 0 1.5-1.2 1.8-2.4.3-1 .6-2.4 1.9-2.4s1.6 1.4 1.9 2.4c.3 1.2.8 2.4 1.8 2.4 1.4 0 1.5-3 1.6-4.5.2-1.5.5-2.8.9-4 .5-1.5 1.3-3 1.3-5 0-2-1.5-3.5-3.5-3.5-1.4 0-2 .8-4 .8s-2.6-.8-4-.8Z" />
    </svg>
  );
}
