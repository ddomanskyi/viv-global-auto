import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ title, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 text-center md:mb-12 md:text-left lg:mb-14", className)}>
      <h2 className="text-[26px] font-semibold leading-tight tracking-tight text-[var(--text-primary)] md:text-3xl lg:text-[32px] xl:text-[40px]">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] md:mx-0 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
