import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { SocialSection } from "@/components/sections/SocialSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SocialSection />
        <AboutSection />
        <TrustSection />
        <ServicesSection />
        <ProcessSection />
        <ReviewsSection />
        <ContactSection />
        <PhilosophySection />
      </main>
      <Footer />
    </>
  );
}
