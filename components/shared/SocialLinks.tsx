"use client";

import { Instagram, Facebook } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SOCIAL_LINKS } from "@/lib/constants";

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

const links = [
  { key: "instagram" as const, href: SOCIAL_LINKS.instagram, label: "Instagram", icon: Instagram },
  { key: "tiktok" as const, href: SOCIAL_LINKS.tiktok, label: "TikTok", icon: TikTokIcon },
  { key: "facebook" as const, href: SOCIAL_LINKS.facebook, label: "Facebook", icon: Facebook },
];

interface SocialLinksProps {
  className?: string;
  iconSize?: "sm" | "md";
}

export function SocialLinks({ className, iconSize = "md" }: SocialLinksProps) {
  return (
    <nav aria-label="Соціальні мережі" className={cn("flex items-center gap-2", className)}>
      {links.map(({ key, href, label, icon: Icon }) => (
        <Link
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg p-2 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-blue)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          aria-label={label}
        >
          <Icon
            className={iconSize === "sm" ? "h-4 w-4" : "h-5 w-5"}
            aria-hidden
          />
        </Link>
      ))}
    </nav>
  );
}
