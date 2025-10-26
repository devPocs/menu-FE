import React from "react";
import { cn } from "@/lib/utils";

interface BoxProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

/**
 * Box component - Tailwind equivalent of Chakra UI Box
 * A simple div wrapper with consistent styling utilities
 */
export const Box = React.forwardRef<HTMLDivElement, BoxProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn(className)} {...props}>
        {children}
      </div>
    );
  }
);

Box.displayName = "Box";

interface FlexProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  direction?: "row" | "column";
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around";
  wrap?: "wrap" | "nowrap";
  gap?: string | number;
}

/**
 * Flex component - Tailwind equivalent of Chakra UI Flex
 */
export const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  (
    { children, className, direction = "row", align, justify, wrap, ...props },
    ref
  ) => {
    const flexClasses = cn(
      "flex",
      {
        "flex-row": direction === "row",
        "flex-col": direction === "column",
        "items-start": align === "start",
        "items-center": align === "center",
        "items-end": align === "end",
        "items-stretch": align === "stretch",
        "justify-start": justify === "start",
        "justify-center": justify === "center",
        "justify-end": justify === "end",
        "justify-between": justify === "between",
        "justify-around": justify === "around",
        "flex-wrap": wrap === "wrap",
        "flex-nowrap": wrap === "nowrap",
      },
      className
    );

    return (
      <div ref={ref} className={flexClasses} {...props}>
        {children}
      </div>
    );
  }
);

Flex.displayName = "Flex";

interface VStackProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  spacing?: number;
  align?: "start" | "center" | "end" | "stretch";
}

/**
 * VStack component - Tailwind equivalent of Chakra UI VStack
 */
export const VStack = React.forwardRef<HTMLDivElement, VStackProps>(
  ({ children, className, spacing = 4, align = "stretch", ...props }, ref) => {
    const stackClasses = cn(
      "flex flex-col",
      {
        "items-start": align === "start",
        "items-center": align === "center",
        "items-end": align === "end",
        "items-stretch": align === "stretch",
        [`gap-${spacing}`]: spacing,
      },
      className
    );

    return (
      <div ref={ref} className={stackClasses} {...props}>
        {children}
      </div>
    );
  }
);

VStack.displayName = "VStack";
