import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-blue)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50 min-h-[44px] h-12 px-6 md:px-8",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--surface-card)] text-[var(--text-primary)] border border-[var(--border-medium)] hover:border-white/20 hover:bg-[#1a1a1a]",
        secondary:
          "bg-transparent text-[var(--text-primary)] border border-[var(--border-medium)] hover:border-[var(--accent-blue)]/40 hover:bg-[var(--accent-blue)]/5",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, className }))}
      {...props}
    />
  );
}
