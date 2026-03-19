import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  href?: string;
}

export function Logo({ className, href = "/" }: LogoProps) {
  const content = (
    <span
      className={cn(
        "text-[var(--text-primary)]",
        className
      )}
    >
      VIV Global Auto
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-blue)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] rounded">
        {content}
      </Link>
    );
  }

  return content;
}
