"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const liquidButton = cva(
  "liquid-sheen group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-body font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-sand disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
  {
    variants: {
      variant: {
        // Primary CTA — antique gold liquid glass, deepens to wine on hover
        gold: "bg-gold text-charcoal shadow-[0_12px_32px_-8px_rgba(160,124,54,0.65)] hover:bg-wine hover:text-cream hover:shadow-lift",
        // Glassmorphic translucent
        glass:
          "glass text-charcoal shadow-glass hover:bg-white/75 hover:shadow-luxe",
        // Dark translucent for image overlays
        dark: "glass-dark text-cream hover:bg-white/20",
        // Outline
        outline:
          "border border-charcoal/30 bg-transparent text-charcoal hover:border-wine hover:bg-wine hover:text-cream",
      },
      size: {
        sm: "h-11 px-6 text-[0.95rem]",
        md: "h-[3.25rem] px-8 text-base",
        lg: "h-[3.75rem] px-10 text-lg",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "md",
    },
  }
);

export interface LiquidButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof liquidButton> {
  asChild?: boolean;
}

const LiquidButton = React.forwardRef<HTMLButtonElement, LiquidButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(liquidButton({ variant, size, className }))}
        {...props}
      />
    );
  }
);
LiquidButton.displayName = "LiquidButton";

export { LiquidButton, liquidButton };
