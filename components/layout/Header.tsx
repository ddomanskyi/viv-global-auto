"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { NAV_ITEMS } from "@/lib/constants";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 w-full glass-nav">
      <div className="mx-auto flex max-w-[1920px] items-center justify-between px-6 py-4 md:px-8">
        <Logo href="/" className="text-2xl font-bold tracking-tighter" />

        <nav
          aria-label="Головна навігація"
          className="hidden items-center gap-10 md:flex"
        >
          {NAV_ITEMS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-medium tracking-tight text-[var(--text-muted)] transition-colors duration-300 hover:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <div className="hidden items-center gap-4 text-[var(--text-muted)] sm:flex">
            <SocialLinks className="flex" iconSize="sm" />
          </div>
          <Link
            href="#contact"
            className="hidden rounded-lg bg-white px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-black transition-all hover:bg-[var(--accent-blue)] hover:text-white md:inline-flex md:items-center md:gap-2 btn-glow"
          >
            Написати нам
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center text-white md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Закрити меню" : "Відкрити меню"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[var(--border-ghost)] bg-[var(--background)]/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {NAV_ITEMS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-white transition-colors hover:bg-white/5"
              >
                {label}
              </Link>
            ))}
            <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-ghost)] pt-4">
              <SocialLinks iconSize="sm" />
            </div>
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-lg bg-white px-4 text-sm font-bold uppercase tracking-widest text-black hover:bg-[var(--accent-blue)] hover:text-white"
            >
              Написати нам
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
