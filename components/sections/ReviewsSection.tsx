"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SECTION_IDS } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const REVIEWS_TITLE = "Відгуки клієнтів";
const REVIEWS_NOTE = "Справжні історії щасливих власників";

const REVIEWS = [
  {
    name: "Сергій М.",
    car: "Tesla Model 3 (США)",
    text: "Команда VIV Auto — справжні профі. Допомогли обрати ідеальну Tesla Model 3. Все прозоро, жодних підводних каменів.",
  },
  {
    name: "Олена К.",
    car: "Hyundai Tucson (Корея)",
    text: "Замовляла авто з Кореї. Дуже сподобалось, що на кожному етапі отримувала звіти. Машина в чудовому стані.",
  },
  {
    name: "Андрій П.",
    car: "BMW X5 (Німеччина)",
    text: "Довіряю їм вже друге авто. Цього разу привезли BMW з Німеччини. Сервіс як завжди на висоті.",
  },
  {
    name: "Ірина Л.",
    car: "Audi Q5 (США)",
    text: "Сподобалась чітка комунікація та детальний звіт перед покупкою. Авто приїхало саме в тому стані, як обіцяли.",
  },
  {
    name: "Микола Т.",
    car: "Kia Sportage (Корея)",
    text: "Підібрали варіант під бюджет і без зайвих ризиків. Доставка була в строк, документи оформили швидко.",
  },
  {
    name: "Наталія В.",
    car: "Volkswagen Tiguan (Німеччина)",
    text: "Було важливо отримати прозорий кошторис, і команда все розписала до деталей. Результатом дуже задоволена.",
  },
  {
    name: "Роман С.",
    car: "Ford Escape (США)",
    text: "Класний сервіс від першої консультації до постановки на облік. Завжди були на зв'язку та пояснювали кожен крок.",
  },
  {
    name: "Вікторія Н.",
    car: "Mazda CX-5 (США)",
    text: "Працювали уважно до дрібниць і врахували всі мої побажання по комплектації. Рекомендую VIV Auto друзям.",
  },
];

function Stars() {
  return (
    <div className="mb-6 flex gap-0.5 text-white/20" aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className="h-3 w-3 fill-current" />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
    },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <Section id={SECTION_IDS.reviews} className="bg-[var(--background)]">
      <Container>
        <div className="mb-24 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="text-center md:text-left">
            <h2 className="mb-4 text-4xl font-bold text-white">
              {REVIEWS_TITLE}
            </h2>
            <p className="text-[var(--text-muted)] opacity-60">
              {REVIEWS_NOTE}
            </p>
          </div>
          <div className="flex justify-center gap-4 md:justify-end">
            <button
              type="button"
              onClick={scrollPrev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/5 transition-colors hover:bg-white/5"
              aria-label="Попередній відгук"
            >
              <ChevronLeft className="h-5 w-5 text-white/40" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-lg shadow-white/5 transition-colors hover:bg-[var(--accent-blue)] hover:text-white"
              aria-label="Наступний відгук"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y gap-8 md:gap-6">
            {REVIEWS.map(({ name, car, text }) => (
              <div
                key={name}
                className={cn(
                  "min-w-0 flex-[0_0_100%] md:flex-[0_0_calc((100%-2*1.5rem)/3)]"
                )}
              >
                <Card
                  as="article"
                  className={cn("p-10 card-gradient border-white/5")}
                >
                  <Stars />
                  <p className="mb-8 text-sm leading-relaxed italic text-[var(--text-secondary)] opacity-80">
                    &ldquo;{text}&rdquo;
                  </p>
                  <footer className="flex items-center gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-full border border-white/5 bg-white/5" />
                    <div>
                      <div className="text-[13px] font-bold text-white">
                        {name}
                      </div>
                      <div className="text-[10px] font-bold tracking-wider text-[var(--text-muted)]">
                        {car}
                      </div>
                    </div>
                  </footer>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
