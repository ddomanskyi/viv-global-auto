"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const PROCESS_TITLE = "Процес роботи";

const STEPS = [
  { num: "01", title: "Консультація", text: "Аналіз ринку, підбір моделі та фіксація бюджету." },
  { num: "02", title: "Підбір та перевірка", text: "Пошук кращих лотів та детальна інспекція техстану." },
  { num: "03", title: "Торги та покупка", text: "Професійна участь в аукціоні та оформлення власності." },
  { num: "04", title: "Логістика", text: "Транспортування в порт та морська доставка під контролем." },
  { num: "05", title: "Розмитнення", text: "Брокерський супровід та оплата усіх митних платежів." },
  { num: "06", title: "Фінал", text: "Підготовка, сертифікація та видача авто клієнту." },
];

export function ProcessSection() {
  return (
    <Section
      id={SECTION_IDS.process}
      className="graphite-gradient scroll-mt-20 overflow-hidden md:scroll-mt-24"
    >
      <Container className="flex flex-col items-center">
        <h2 className="mb-12 w-full max-w-md text-center text-3xl font-bold leading-tight text-white md:mb-24 md:max-w-none md:text-4xl">
          {PROCESS_TITLE}
        </h2>
        <div className="relative isolate z-10 w-full max-w-sm md:max-w-none">
          <div className="relative z-10 flex flex-col items-center gap-10 md:flex-row md:justify-between md:gap-4 md:pt-0">
            <div
              className="pointer-events-none absolute top-8 hidden h-px bg-white/5 md:block"
              style={{ left: "2rem", right: `calc(${100 / STEPS.length}% - 2rem)` }}
              aria-hidden
            />
            {STEPS.map(({ num, title, text }, i) => {
              return (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.25, delay: i * 0.05 }}
                className="group relative z-10 flex flex-col items-center text-center md:flex-1 md:items-start md:text-left"
              >
                <div
                  className={cn(
                    "relative z-20 mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/5 text-lg font-bold text-white transition-all md:mb-8 md:h-16 md:w-16 md:text-xl",
                    "bg-[var(--surface-container-high)] group-hover:border-white/20"
                  )}
                >
                  {num}
                </div>
                <h5 className="mb-2 text-base font-bold text-white md:mb-3">
                  {title}
                </h5>
                <p className="max-w-[260px] text-[11px] leading-relaxed text-[var(--text-muted)] opacity-60 md:max-w-none">
                  {text}
                </p>
              </motion.div>
            );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
