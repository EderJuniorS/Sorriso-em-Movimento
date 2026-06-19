import * as React from "react";
import { cn } from "@/lib/utils";

interface NoiseProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Opacity of the grain layer (0-1). */
  opacity?: number;
  /** Mix blend mode. Default "overlay" works on most surfaces. */
  blend?: React.CSSProperties["mixBlendMode"];
}

/**
 * Subtle SVG grain overlay — applied as a fixed/absolute layer.
 * Uses feTurbulence for a print-quality noise without external assets.
 */
export function Noise({
  className,
  opacity = 0.035,
  blend = "overlay",
  ...props
}: NoiseProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{ mixBlendMode: blend, opacity }}
      {...props}
    >
      <svg
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <filter id="noise-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="saturate"
            values="0"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-filter)" />
      </svg>
    </div>
  );
}
