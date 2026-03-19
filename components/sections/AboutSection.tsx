"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SECTION_IDS } from "@/lib/constants";

const ABOUT_TITLE = "Від MVK Cars до VIV Global Auto: еволюція вашої довіри";
const ABOUT_PARAGRAPHS = [
  "Ми пройшли шлях ребрендингу, щоб підкреслити наш глобальний підхід. За 8+ років досвіду ми трансформували імпорт авто в Україні, зробивши його професійним і безпечним.",
  "Сьогодні ми працюємо з аукціонами та майданчиками у понад 10 країнах світу, відкриваючи клієнтам доступ до найкращого світового автопарку.",
];

const STATS = [
  { value: "1000+", label: "Доставлених авто" },
  { value: "8+", label: "Років на ринку" },
  { value: "10+", label: "Країн покриття" },
  { value: "24/7", label: "Підтримка клієнтів" },
];

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80";

export function AboutSection() {
  return (
    <Section id={SECTION_IDS.about} className="graphite-gradient">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3 }}
            className="relative group"
          >
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-white/5 to-transparent" aria-hidden />
            <div className="relative overflow-hidden rounded-xl border border-white/5">
              <Image
                src={ABOUT_IMAGE}
                alt="Деталь преміального автомобіля"
                width={800}
                height={600}
                className="h-[400px] w-full object-cover grayscale brightness-50 md:h-[500px] lg:h-[600px]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <h2 className="mb-10 text-center text-4xl font-bold leading-tight tracking-tight text-white md:text-left md:text-5xl">
              {ABOUT_TITLE}
            </h2>
            <div className="mb-12 space-y-8 text-center md:text-left">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-lg leading-relaxed text-[var(--text-secondary)] opacity-90"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-12">
              {STATS.map(({ value, label }) => (
                <div key={label}>
                  <div className="mb-2 text-4xl font-bold text-white">
                    {value}
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
