import CTASection from "@/components/HomePage/CTASection";
import CompanyOverviewSection from "@/components/HomePage/CompanyOverviewSection";
import HeroSection from "@/components/HomePage/HeroSection";
import ServicesSection from "@/components/HomePage/ServicesSection";
import StressFreeSection from "@/components/HomePage/StressFreeSection";
import WhyUsSection from "@/components/HomePage/WhyUsSection";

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
