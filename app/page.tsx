"use server"

import {
  FAQSection,
  HeroSection,
  JoinUsSection,
  LandingWrapper,
  ServicesSection,
  TestimonialsSection,
} from "@components";

export default async function Home() {
  return (
    <LandingWrapper>
      <HeroSection />
      <ServicesSection />
      <JoinUsSection />
      <TestimonialsSection />
      <FAQSection />
    </LandingWrapper>
  );
}
