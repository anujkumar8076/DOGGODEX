import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { RarityShowcase } from "@/components/landing/RarityShowcase";
import { CTASection } from "@/components/landing/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <RarityShowcase />
      <CTASection />
    </>
  );
}
