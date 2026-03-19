import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/shared/Logo";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { SOCIAL_LINKS } from "@/lib/constants";

const FOOTER_DESCRIPTION =
  "Встановлюємо нові стандарти імпорту автомобілів, де на першому місці стоять ваша безпека та задоволення від покупки.";
const COPYRIGHT = "© 2026 VIV Global Auto. Усі права захищені.";

const FOOTER_NAV = [
  {
    title: "Навігація",
    links: [
      { label: "Про нас", href: "#about" },
      { label: "Послуги", href: "#services" },
      { label: "Контакти", href: "#contact" },
    ],
  },
  {
    title: "Соціальні мережі",
    links: [
      { label: "Instagram", href: SOCIAL_LINKS.instagram },
      { label: "TikTok", href: SOCIAL_LINKS.tiktok },
      { label: "Facebook", href: SOCIAL_LINKS.facebook },
    ],
  },
  {
    title: "Юридично",
    links: [
      { label: "Політика конфіденційності", href: "#" },
      { label: "Умови надання послуг", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[var(--background)] pt-24 pb-12">
      <Container>
        <div className="mb-20 flex flex-col gap-12 md:flex-row md:justify-between md:items-start">
          <div className="max-w-xs">
            <Logo href="/" className="mb-6 block text-2xl font-bold text-white" />
            <p className="text-sm leading-relaxed text-[var(--text-muted)] opacity-50">
              {FOOTER_DESCRIPTION}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12 sm:grid-cols-3">
            {FOOTER_NAV.map(({ title, links }) => (
              <div key={title} className="flex flex-col gap-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                  {title}
                </span>
                {links.map(({ label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    className="text-sm text-[var(--text-muted)] transition-colors hover:text-white"
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6 border-t border-white/5 pt-12 md:flex-row md:justify-between md:items-center">
          <p className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] opacity-40">
            {COPYRIGHT}
          </p>
          <div className="flex gap-8">
            <SocialLinks className="text-lg text-[var(--text-muted)] opacity-40 [&>a:hover]:opacity-100 [&>a:hover]:text-white" iconSize="sm" />
          </div>
        </div>
      </Container>
    </footer>
  );
}
