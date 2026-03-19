import React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "h-11 md:h-12 w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 text-[var(--text-primary)] placeholder:text-[var(--text-low)] focus:border-[var(--accent-blue)]/50 focus:outline-none focus:ring-1 focus:ring-[var(--accent-blue)]/30 transition-colors",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
