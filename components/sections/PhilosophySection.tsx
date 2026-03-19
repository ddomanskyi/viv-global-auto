import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SECTION_IDS } from "@/lib/constants";

const PHILOSOPHY_TITLE = "Наша філософія";
const PHILOSOPHY_TEXT =
  "Ми не просто продаємо автомобілі — ми продаємо впевненість і спокій. Кожен клієнт має знати, що його інвестиція захищена професіоналізмом та чесністю VIV Global Auto.";

export function PhilosophySection() {
  return (
    <Section id={SECTION_IDS.philosophy} className="bg-[var(--surface)]">
      <Container className="max-w-4xl text-center">
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-white md:text-5xl">
          {PHILOSOPHY_TITLE}
        </h2>
        <p className="text-xl leading-relaxed text-[var(--text-muted)] opacity-60 italic">
          &ldquo;{PHILOSOPHY_TEXT}&rdquo;
        </p>
        <div className="mt-12 flex justify-center" aria-hidden>
          <div className="h-px w-20 bg-[var(--text-muted)]/30" />
        </div>
      </Container>
    </Section>
  );
}
