import React from "react";
import { cn } from "@/lib/utils";

interface TextProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  className?: string;
  as?: "p" | "span" | "div" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?:
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "6xl"
    | "7xl"
    | "8xl"
    | "9xl";
  weight?: "normal" | "medium" | "semibold" | "bold";
  color?: "main" | "light" | "muted";
}

/**
 * Text component
 */
export const Text = React.forwardRef<HTMLElement, TextProps>(
  (
    {
      children,
      className,
      as = "p",
      size = "md",
      weight = "normal",
      color = "main",
      ...props
    },
    ref
  ) => {
    const Component = as;

    const textClasses = cn(
      // Base styles
      "leading-relaxed",
      // Size classes - using your custom scale
      {
        "text-xs": size === "xs", // 0.75rem
        "text-sm": size === "sm", // 0.875rem
        "text-md": size === "md", // 1rem (custom)
        "text-lg": size === "lg", // 1.125rem
        "text-xl": size === "xl", // 1.25rem
        "text-2xl": size === "2xl", // 1.5rem
        "text-3xl": size === "3xl", // 1.875rem
        "text-4xl": size === "4xl", // 2.25rem
        "text-5xl": size === "5xl", // 2.5rem
        "text-6xl": size === "6xl", // 3rem
        "text-7xl": size === "7xl", // 3.75rem
        "text-8xl": size === "8xl", // 6rem
        "text-9xl": size === "9xl", // 8rem
      },
      // Weight classes
      {
        "font-normal": weight === "normal",
        "font-medium": weight === "medium",
        "font-semibold": weight === "semibold",
        "font-bold": weight === "bold",
      },
      // Color classes
      {
        "text-foreground": color === "main", // #007A3E
        "text-muted-foreground": color === "light", // #5C5C5C
        "text-muted-foreground/60": color === "muted", // #00000099
      },
      className
    );

    return (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <Component ref={ref as any} className={textClasses} {...props}>
        {children}
      </Component>
    );
  }
);

Text.displayName = "Text";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children?: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: "h1" | "h2" | "h3" | "h4";
}

/**
 * Heading component
 */
export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ children, className, as = "h2", size, ...props }, ref) => {
    const Component = as;

    // Use size prop or infer from 'as' prop
    const headingSize =
      size ||
      (as === "h1" ? "h1" : as === "h2" ? "h2" : as === "h3" ? "h3" : "h4");

    const headingClasses = cn(
      // Base styles
      "font-bold leading-tight text-foreground",
      // Responsive size classes
      {
        // h1: { base: "2xl", md: "3xl", lg: "4xl" }
        "text-2xl md:text-3xl lg:text-4xl": headingSize === "h1",
        // h2: { base: "xl", md: "2xl", lg: "3xl" }
        "text-xl md:text-2xl lg:text-3xl": headingSize === "h2",
        // h3: { base: "lg", md: "xl", lg: "2xl" }
        "text-lg md:text-xl lg:text-2xl": headingSize === "h3",
        // h4: { base: "md", md: "lg" }
        "text-md md:text-lg font-medium": headingSize === "h4",
      },
      className
    );

    return (
      <Component ref={ref} className={headingClasses} {...props}>
        {children}
      </Component>
    );
  }
);

Heading.displayName = "Heading";
