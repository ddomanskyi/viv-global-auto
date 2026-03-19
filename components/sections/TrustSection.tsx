"use client";

import { motion } from "framer-motion";
import { FileText, ShieldCheck, Shield, Wallet, Globe2, CreditCard } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const TRUST_TITLE = "Чому нам довіряють";

const TRUST_CARDS = [
  {
    title: "Юридична безпека",
    text: "Робота виключно за офіційним договором. Повна перевірка історії та документів на кожне авто.",
    icon: FileText,
  },
  {
    title: "Технічний контроль",
    text: "Детальні фото- та відеозвіти. Інспекція нашими фахівцями на місці перед покупкою.",
    icon: ShieldCheck,
  },
  {
    title: "Повний супровід",
    text: "Ми контролюємо кожен етап: від першого підбору до фінальної постановки на облік.",
    icon: Shield,
  },
  {
    title: "Фінансова прозорість",
    text: "Ніяких прихованих комісій. Ви отримуєте детальний розрахунок усіх витрат заздалегідь.",
    icon: Wallet,
  },
  {
    title: "Глобальна логістика",
    text: "Налагоджені ланцюги поставок. Власний експедиторський контроль у портах.",
    icon: Globe2,
  },
  {
    title: "Гнучкість оплати",
    text: "Можливість придбання автомобіля в кредит або лізинг через банки-партнери.",
    icon: CreditCard,
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export function TrustSection() {
  return (
    <Section id={SECTION_IDS.advantages} className="bg-[var(--background)]">
      <Container>
        <div className="mb-24 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white">{TRUST_TITLE}</h2>
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/5 bg-white/5 md:grid-cols-2 lg:grid-cols-3"
        >
          {TRUST_CARDS.map(({ title, text, icon: Icon }) => (
            <motion.div
              key={title}
              variants={item}
              className={cn(
                "bg-[#0D0D0D] p-12 transition-colors hover:bg-[var(--surface-container-high)] group"
              )}
            >
              <Icon
                className="mb-6 h-8 w-8 text-white/30 transition-colors group-hover:text-[var(--accent-blue)]"
                aria-hidden
              />
              <h4 className="mb-4 text-lg font-bold text-white">{title}</h4>
              <p className="text-xs leading-relaxed text-[var(--text-muted)] opacity-60">
                {text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
