# VIV Global Auto

One-page landing website for VIV Global Auto — international car import company (Ukraine). The site directs visitors to social media (Instagram, TikTok, Facebook) and provides a contact form.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Placeholders

- **Social links** (Instagram, TikTok, Facebook) and any contact URLs are placeholders. Update them in `lib/constants.ts` before production.
- **Logo:** add `viv-logo.png` (and optional `viv-logo-mark.png`) to `public/logo/` and use in `components/shared/Logo.tsx` if you switch from the text fallback.
- **OG image:** add `og-image.jpg` (1200×630 recommended) to `public/og/` for social previews. Base URL is set in `lib/seo.ts`; set `NEXT_PUBLIC_SITE_URL` in production if different.
- **Contact form** submits to a placeholder handler; connect to your API or email service in `components/sections/ContactSection.tsx` and/or add an API route.

## Editing content

- **Navigation and section IDs:** `lib/constants.ts` (`NAV_ITEMS`, `SECTION_IDS`, `SOCIAL_LINKS`).
- **Section copy:** each section component in `components/sections/` holds its own title and body text (e.g. `HeroSection.tsx`, `SocialSection.tsx`, `AboutSection.tsx`).
- **SEO title/description and site URL:** `lib/seo.ts`.

## Tech stack

- Next.js (App Router), TypeScript, Tailwind CSS
- Framer Motion (subtle animations), React Hook Form, Zod, Lucide React
- ESLint, Prettier
