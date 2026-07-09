import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.25em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pulsar disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border border-[var(--c-accent)] bg-[var(--c-accent-soft)] text-starlight hover:shadow-[0_0_30px_-6px_var(--c-accent)] hover:bg-[var(--c-accent)] hover:text-void",
        ghost:
          "border border-starlight/15 text-starlight/70 hover:border-starlight/50 hover:text-starlight",
        gold: "border border-cosmic-gold/60 text-cosmic-gold hover:bg-cosmic-gold hover:text-void hover:shadow-[0_0_30px_-6px_#FFD166]",
      },
      size: {
        default: "px-7 py-3.5",
        sm: "px-4 py-2 text-[10px]",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
