"use client";

import * as React from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedNumberProps {
  value: number;
  /** Suffix shown after the number (e.g. "%", "k", "M"). */
  suffix?: string;
  /** Prefix shown before the number (e.g. "R$ "). */
  prefix?: string;
  /** Decimal places to show. */
  decimals?: number;
  /** Animation duration in seconds. */
  duration?: number;
  className?: string;
  /** Trigger animation only once when in view. */
  once?: boolean;
}

/**
 * Count-up number with tabular nums and viewport trigger.
 * Honors prefers-reduced-motion by jumping to the final value.
 */
export function AnimatedNumber({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  duration = 1.4,
  className,
  once = true,
}: AnimatedNumberProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, amount: 0.5 });
  const motionValue = useMotionValue(0);
  const display = useTransform(motionValue, (v) =>
    `${prefix}${v.toFixed(decimals)}${suffix}`
  );
  const [reduced] = React.useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  React.useEffect(() => {
    if (reduced) {
      motionValue.set(value);
      return;
    }
    if (inView) {
      const controls = animate(motionValue, value, {
        duration,
        ease: [0.21, 0.6, 0.35, 1],
      });
      return controls.stop;
    }
  }, [inView, value, duration, motionValue, reduced]);

  return (
    <motion.span ref={ref} className={cn("font-numeric tabular-nums", className)}>
      {display}
    </motion.span>
  );
}
