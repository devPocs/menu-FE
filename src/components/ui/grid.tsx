import React from "react";
import { cn } from "@/lib/utils";

interface SimpleGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  columns?:
    | number
    | { base?: number; sm?: number; md?: number; lg?: number; xl?: number };
  spacing?: number | string;
  minChildWidth?: string;
}

/**
 * SimpleGrid component - Tailwind equivalent of Chakra UI SimpleGrid
 * Supports responsive columns and consistent spacing
 */
export const SimpleGrid = React.forwardRef<HTMLDivElement, SimpleGridProps>(
  (
    { children, className, columns = 1, spacing = 4, minChildWidth, ...props },
    ref
  ) => {
    let gridClasses = "grid";

    // Handle columns prop - can be number or responsive object
    if (typeof columns === "number") {
      gridClasses += ` grid-cols-${columns}`;
    } else if (typeof columns === "object") {
      // Handle responsive columns
      if (columns.base) gridClasses += ` grid-cols-${columns.base}`;
      if (columns.sm) gridClasses += ` sm:grid-cols-${columns.sm}`;
      if (columns.md) gridClasses += ` md:grid-cols-${columns.md}`;
      if (columns.lg) gridClasses += ` lg:grid-cols-${columns.lg}`;
      if (columns.xl) gridClasses += ` xl:grid-cols-${columns.xl}`;
    }

    // Handle spacing
    if (typeof spacing === "number") {
      gridClasses += ` gap-${spacing}`;
    } else if (typeof spacing === "string") {
      gridClasses += ` ${spacing}`;
    }

    // Handle minChildWidth with CSS Grid auto-fit
    if (minChildWidth) {
      gridClasses = `grid gap-${spacing}`;
      const style = {
        gridTemplateColumns: `repeat(auto-fit, minmax(${minChildWidth}, 1fr))`,
      };

      return (
        <div
          ref={ref}
          className={cn(gridClasses, className)}
          style={style}
          {...props}
        >
          {children}
        </div>
      );
    }

    return (
      <div ref={ref} className={cn(gridClasses, className)} {...props}>
        {children}
      </div>
    );
  }
);

SimpleGrid.displayName = "SimpleGrid";
