"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Camera, PlayCircle, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SOCIAL_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const CARDS = [
  {
    key: "instagram" as const,
    title: "Instagram",
    description:
      "Актуальні лоти, відеоогляди та щоденні звіти про роботу в реальному часі.",
    href: SOCIAL_LINKS.instagram,
    linkText: "Стежити",
    icon: Camera,
  },
  {
    key: "tiktok" as const,
    title: "TikTok",
    description:
      "Швидкі розпаковки, технічні поради та цікаві моменти з процесу доставки.",
    href: SOCIAL_LINKS.tiktok,
    linkText: "Дивитись",
    icon: PlayCircle,
  },
  {
    key: "facebook" as const,
    title: "Facebook",
    description:
      "Детальна аналітика ринку, кейси та відгуки наших задоволених клієнтів.",
    href: SOCIAL_LINKS.facebook,
    linkText: "Приєднатись",
    icon: Users,
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

export function SocialSection() {
  return (
    <Section className="bg-[var(--surface)]">
      <Container>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-8 md:grid-cols-3"
        >
          {CARDS.map(({ key, title, description, href, linkText, icon: Icon }) => (
            <motion.div key={key} variants={item}>
              <Link
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group flex h-full flex-col rounded-xl border border-white/5 p-10 transition-all duration-500 card-gradient",
                  "hover:border-white/10"
                )}
              >
                <div className="mb-8 flex h-10 w-10 items-center justify-center rounded-lg border border-white/5 bg-white/5 transition-colors group-hover:border-[var(--accent-blue)]/30">
                  <Icon className="h-5 w-5 text-white/40 transition-colors group-hover:text-[var(--accent-blue)]" aria-hidden />
                </div>
                <h3 className="mb-4 text-xl font-bold text-white">{title}</h3>
                <p className="mb-8 flex-1 text-sm leading-relaxed text-[var(--text-muted)] opacity-70">
                  {description}
                </p>
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white opacity-40 transition-all group-hover:gap-4 group-hover:opacity-100">
                  {linkText}
                  <span className="text-sm" aria-hidden>→</span>
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
