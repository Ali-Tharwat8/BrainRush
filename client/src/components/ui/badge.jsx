import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-neon-cyan text-black hover:bg-neon-cyan/80 shadow-[0_0_10px_rgba(34,211,238,0.4)]",
        secondary:
          "border-transparent bg-neon-purple text-white hover:bg-neon-purple/80 shadow-[0_0_10px_rgba(168,85,247,0.4)]",
        destructive:
          "border-transparent bg-red-600 text-white hover:bg-red-700 shadow-[0_0_10px_rgba(220,38,38,0.4)]",
        outline:
          "text-foreground border-white/20 hover:border-neon-cyan/50 hover:text-neon-cyan",
        // Custom Variants for our theme
        "neon-blue":
          "border-neon-blue/50 bg-neon-blue/10 text-neon-blue hover:bg-neon-blue/20",
        "neon-purple":
          "border-neon-purple/50 bg-neon-purple/10 text-neon-purple hover:bg-neon-purple/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({ className, variant, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
