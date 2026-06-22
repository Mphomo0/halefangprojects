import HeroSection from "@/components/sections/HeroSection";
import StatsBar from "@/components/sections/StatsBar";
import ServicesPreview from "@/components/sections/ServicesPreview";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";
import Certifications from "@/components/sections/Certifications";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ServicesPreview />
      <FeaturedProjects />
      <Certifications />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
