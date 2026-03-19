import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
}

export function Card({ children, className, as: Component = "div" }: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-xl border border-white/5 bg-[var(--surface-card)] p-6 md:p-8 transition-colors card-gradient hover:border-white/10",
        className
      )}
    >
      {children}
    </Component>
  );
}
