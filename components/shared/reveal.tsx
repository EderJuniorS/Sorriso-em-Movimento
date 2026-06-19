"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.21, 0.6, 0.35, 1] },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.21, 0.6, 0.35, 1] } },
};

const blurIn: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)" },
  visible: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.7 } },
};

type Variant = "fadeUp" | "fadeIn" | "scaleIn" | "blurIn";

const variantMap: Record<Variant, Variants> = {
  fadeUp,
  fadeIn,
  scaleIn,
  blurIn,
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "ul" | "header";
  variant?: Variant;
  amount?: number;
  once?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  duration,
  className,
  as = "div",
  variant = "fadeUp",
  amount = 0.2,
  once = true,
}: RevealProps) {
  const Comp = motion[as] as typeof motion.div;
  const variants = variantMap[variant];
  return (
    <Comp
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        ...variants,
        visible: {
          ...(typeof variants.visible === "object" ? variants.visible : {}),
          transition: {
            ...(typeof (variants.visible as Record<string, unknown>).transition === "object"
              ? ((variants.visible as Record<string, unknown>).transition as Record<string, unknown>)
              : {}),
            duration: duration ?? (typeof (variants.visible as Record<string, unknown>).transition === "object"
              ? (variants.visible as Record<string, unknown>).transition as { duration?: number }
              : undefined)?.duration ?? 0.6,
            delay,
            ease: [0.21, 0.6, 0.35, 1],
          },
        },
      }}
      className={cn(className)}
    >
      {children}
    </Comp>
  );
}

/** Container que orquestra stagger dos filhos Reveal. */
export function RevealStagger({
  children,
  className,
  staggerChildren = 0.08,
  delayChildren = 0.05,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  staggerChildren?: number;
  delayChildren?: number;
  as?: "div" | "ul" | "ol" | "section";
}) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren, delayChildren },
        },
      }}
      className={cn(className)}
    >
      {children}
    </Comp>
  );
}

/** Item filho que responde ao stagger do pai RevealStagger. */
export function RevealItem({
  children,
  className,
  as = "div",
  variant = "fadeUp",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
  variant?: Variant;
}) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      variants={variantMap[variant]}
      className={cn(className)}
    >
      {children}
    </Comp>
  );
}
