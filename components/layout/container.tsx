import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "full";
  /** Editorial asymmetric padding. Default is centered with equal gutters. */
  asymmetric?: "default" | "left" | "right" | "wide";
}

const sizes = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-[1400px]",
  full: "max-w-none",
};

const asymMetrics = {
  default: "px-5 sm:px-6 lg:px-8",
  left: "pl-5 pr-5 sm:pl-8 sm:pr-8 lg:pl-16 lg:pr-8",
  right: "pl-5 pr-5 sm:pl-8 sm:pr-8 lg:pl-8 lg:pr-16",
  wide: "px-5 sm:px-8 lg:px-12",
};

export function Container({
  className,
  size = "lg",
  asymmetric = "default",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        sizes[size],
        asymMetrics[asymmetric],
        className
      )}
      {...props}
    />
  );
}
