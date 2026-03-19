import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-blue)] shadow-[0_0_8px_rgba(77,124,255,0.8)]" />
      <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--text-white)]">
        {children}
      </span>
    </span>
  );
}
