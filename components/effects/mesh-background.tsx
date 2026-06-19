import * as React from "react";
import { cn } from "@/lib/utils";
import { Noise } from "@/components/effects/noise";

type Tone = "clinical" | "warm" | "mint" | "sky" | "dark";

interface MeshBackgroundProps {
  tone?: Tone;
  showGrid?: boolean;
  showNoise?: boolean;
  className?: string;
}

const toneClass: Record<Tone, string> = {
  clinical: "bg-mesh-clinical",
  warm: "bg-mesh-warm",
  mint: "bg-mesh-mint",
  sky: "bg-mesh-clinical",
  dark: "bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950",
};

/**
 * Editorial background: mesh gradient + optional grid + noise grain.
 * Use as a <section> wrapper or absolute layer.
 */
export function MeshBackground({
  tone = "clinical",
  showGrid = false,
  showNoise = true,
  className,
}: MeshBackgroundProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className={cn("absolute inset-0", toneClass[tone])} />
      {showGrid ? (
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      ) : null}
      {/* Floating orbs for depth */}
      <div className="absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-mint-300/30 blur-3xl animate-float-slow" />
      <div className="absolute -bottom-32 left-[-10%] h-[420px] w-[420px] rounded-full bg-sky-300/30 blur-3xl animate-float-slow" style={{ animationDelay: "-3s" }} />
      {showNoise ? <Noise opacity={0.04} blend="overlay" /> : null}
    </div>
  );
}
