import CTASection from "@/components/ctasection/CTASection";
import CompanyOverviewSection from "@/components/home/CompanyOverviewSection";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/services/ServicesSection";
import StressFreeSection from "@/components/stressfree/StressFreeSection";
import WhyUsSection from "@/components/whyus/WhyUsSection";

export default function HomePage() {
   return (
      <>
         <HeroSection />
         <CompanyOverviewSection />
         <ServicesSection />
         <WhyUsSection />
         <StressFreeSection />
         <CTASection />
      </>
   );
}
