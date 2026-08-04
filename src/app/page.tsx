import { AudienceSection } from "@/components/audience-section";
import { FaqSection } from "@/components/faq-section";
import { FinalCta } from "@/components/final-cta";
import { Hero } from "@/components/hero";
import { HowToOrder } from "@/components/how-to-order";
import { ProgramsSection } from "@/components/programs-section";
import { SectionNav } from "@/components/section-nav";
import { SemesterJourney } from "@/components/semester-journey";
import { ServicesOverview } from "@/components/services-overview";
import { TestimonialsSection } from "@/components/testimonials-section";
import { TrustStats } from "@/components/trust-stats";
import { WhyUs } from "@/components/why-us";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStats />
      <SectionNav />
      <ServicesOverview />
      <AudienceSection />
      <WhyUs />
      <SemesterJourney />
      <HowToOrder />
      <ProgramsSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
