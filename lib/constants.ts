/**
 * Placeholder social and contact URLs. Replace with real links before production.
 */
export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/placeholder",
  tiktok: "https://tiktok.com/@placeholder",
  facebook: "https://facebook.com/placeholder",
} as const;

export const SECTION_IDS = {
  about: "about",
  advantages: "advantages",
  services: "services",
  process: "process",
  reviews: "reviews",
  contact: "contact",
  philosophy: "philosophy",
} as const;

export const NAV_ITEMS = [
  { label: "Про нас", href: "#about" },
  { label: "Послуги", href: "#services" },
  { label: "Процес", href: "#process" },
  { label: "Відгуки", href: "#reviews" },
  { label: "Контакти", href: "#contact" },
] as const;
