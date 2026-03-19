import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { SocialButton } from "@/components/ui/SocialButton";

const HERO = {
  badge: "Імпорт автомобілів із США, Європи, Кореї та Канади",
  title: "VIV Global Auto",
  subheadline:
    "Професійний підбір та доставка авто з-за кордону. Від аналітики до отримання ключів — ми гарантуємо прозорість і безпеку кожної угоди.",
};

export function HeroSection() {
  return (
    <section
      className="relative flex h-dvh min-h-dvh items-center overflow-hidden pt-24"
      aria-label="Головний екран"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full min-h-full w-full min-w-full origin-center scale-110 object-cover object-[center_62%]"
        aria-hidden
      >
        <source src="/videos/viv_hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--background)]/80 to-[var(--background)]" />
      <div
        className="absolute inset-0 z-0"
        aria-hidden
      >
        <div className="absolute left-1/2 top-1/4 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[var(--accent-blue)] opacity-[0.03] blur-[150px]" />
      </div>

      <div className="relative z-10 w-full">
        <Container className="flex flex-col items-center text-center md:items-start md:text-left">
          <Badge className="mb-8 hidden md:inline-flex">{HERO.badge}</Badge>
          <h1 className="mb-6 whitespace-nowrap text-5xl font-bold leading-[0.9] tracking-tighter text-white md:text-6xl lg:text-7xl xl:text-8xl">
            {HERO.title}
          </h1>
          <p className="mb-12 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)] opacity-90">
            {HERO.subheadline}
          </p>
          <div className="flex w-full max-w-sm flex-col gap-4">
            <SocialButton platform="instagram" variant="primary" className="w-full" />
            <SocialButton platform="tiktok" className="w-full" />
            <SocialButton platform="facebook" className="w-full" />
          </div>
        </Container>
      </div>
    </section>
  );
}
