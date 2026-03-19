"use client";

import { Instagram, Facebook, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SOCIAL_LINKS } from "@/lib/constants";

const platformConfig = {
  instagram: {
    href: SOCIAL_LINKS.instagram,
    label: "Instagram",
    ariaLabel: "Перейти в Instagram",
    icon: Instagram,
  },
  tiktok: {
    href: SOCIAL_LINKS.tiktok,
    label: "TikTok",
    ariaLabel: "Перейти в TikTok",
    icon: TikTokIcon,
  },
  facebook: {
    href: SOCIAL_LINKS.facebook,
    label: "Facebook",
    ariaLabel: "Перейти у Facebook",
    icon: Facebook,
  },
} as const;

type Platform = keyof typeof platformConfig;

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

interface SocialButtonProps {
  platform: Platform;
  className?: string;
  variant?: "default" | "compact" | "primary";
}

export function SocialButton({
  platform,
  className,
  variant = "default",
}: SocialButtonProps) {
  const config = platformConfig[platform];
  const Icon = config.icon;
  const isPrimary = variant === "primary";

  return (
    <Link
      href={config.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-bold uppercase tracking-[0.2em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-blue)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",
        "min-h-[44px] h-12 px-6 md:px-8 text-[10px]",
        isPrimary &&
          "bg-white text-black hover:bg-[var(--accent-blue)] hover:text-white btn-glow group",
        !isPrimary &&
          "border border-white/5 bg-white/5 text-white hover:bg-white/10",
        variant === "compact" && "h-10 min-h-0 px-4 text-xs tracking-wider",
        className
      )}
      aria-label={config.ariaLabel}
    >
      <Icon className="h-5 w-5 shrink-0" aria-hidden />
      <span>{config.label}</span>
      {isPrimary && (
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      )}
    </Link>
  );
}
