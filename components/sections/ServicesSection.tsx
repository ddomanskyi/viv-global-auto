"use client";

import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SECTION_IDS } from "@/lib/constants";

const SERVICES_TITLE = "Повний цикл під одним дахом";
const SERVICES_INTRO =
  "VIV Global Auto — це не просто посередник, а повноцінна інфраструктура для професійного імпорту авто під ключ.";

const SERVICES = [
  {
    title: "Аналітика та вибір",
    text: "Глибокий аналіз ринку для пошуку лотів із найкращою вигодою.",
  },
  {
    title: "Митниця та брокери",
    text: "Власна команда брокерів забезпечує швидке та законне розмитнення.",
  },
  {
    title: "Сертифікація та СТО",
    text: "Партнерські СТО для підготовки авто та проходження сертифікації без затримок.",
  },
  {
    title: "Власний транспорт",
    text: "Доставляємо авто по Україні власними автовозами, що гарантує збереженість.",
  },
];

export function ServicesSection() {
  return (
    <Section id={SECTION_IDS.services} className="graphite-gradient">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="mb-10 text-center text-4xl font-bold text-white md:text-left">
              {SERVICES_TITLE}
            </h2>
            <p className="mb-10 text-center text-lg leading-relaxed text-[var(--text-muted)] opacity-60 md:text-left">
              {SERVICES_INTRO}
            </p>
            <ul className="space-y-6">
              {SERVICES.map(({ title, text }) => (
                <li key={title} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-blue)]" aria-hidden />
                  <div>
                    <h5 className="mb-1 font-bold text-white">{title}</h5>
                    <p className="text-sm text-[var(--text-muted)] opacity-60">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-full bg-[var(--accent-blue)]/5 blur-3xl" aria-hidden />
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-4">
                <div className="group relative h-56 overflow-hidden rounded-xl border border-white/5 bg-white/5 sm:h-64">
                  <Image
                    src="/images/whole_cycle_1.png"
                    alt="Огляд процесу імпорту автомобіля"
                    fill
                    className="object-cover grayscale opacity-40"
                    sizes="(min-width: 1024px) 22vw, 42vw"
                  />
                </div>
                <div className="flex h-44 flex-col items-center justify-center gap-2 rounded-xl border border-white/5 bg-white/5 p-5 text-center sm:h-48 sm:p-8">
                  <span className="text-3xl font-bold text-[var(--text-white)] sm:text-4xl">100%</span>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-white/40 sm:text-[10px]">Контроль якості</p>
                </div>
              </div>

              <div className="space-y-4 pt-8">
                <div className="flex h-44 flex-col items-center justify-center rounded-xl border border-white/5 bg-white/5 p-5 text-center sm:h-48 sm:p-8">
                  <span className="text-3xl font-bold leading-tight text-white sm:text-4xl">Повний супровід</span>
                  <p className="mt-2 text-[9px] font-bold uppercase tracking-widest text-white/40 sm:mt-3 sm:text-[10px]">усіх процесів</p>
                </div>
                <div className="group relative h-56 overflow-hidden rounded-xl border border-white/5 bg-white/5 sm:h-64">
                  <Image
                    src="/images/whole_cycle_2.png"
                    alt="Логістика та доставка авто"
                    fill
                    className="object-cover grayscale opacity-40"
                    sizes="(min-width: 1024px) 22vw, 42vw"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
