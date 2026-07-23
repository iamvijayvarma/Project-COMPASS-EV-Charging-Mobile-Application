import * as React from "react";
import { cn } from "./utils";

const GlassCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'subtle' | 'interactive' | 'premium' }>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    
    const variants = {
      default: "bg-card/50 backdrop-blur-[var(--glass-blur-standard)] border border-white/[0.06] shadow-[var(--glass-shadow-standard)]",
      subtle: "bg-card/30 backdrop-blur-[var(--glass-blur-subtle)] border border-white/[0.05] shadow-[var(--glass-shadow-subtle)]",
      interactive: "bg-card/50 backdrop-blur-[var(--glass-blur-standard)] border border-white/[0.06] shadow-[var(--glass-shadow-standard)] hover:bg-white/[0.04] transition-colors cursor-pointer active:scale-[0.98]",
      premium: "bg-gradient-to-br from-primary/20 to-card/50 backdrop-blur-[var(--glass-blur-elevated)] border border-primary/20 shadow-[var(--glass-shadow-premium)]",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "micro-card rounded-[24px] overflow-hidden relative",
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";

export { GlassCard };
