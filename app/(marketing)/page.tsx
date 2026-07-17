import CompanyOverviewSection from "@/components/home/CompanyOverviewSection";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/services/ServicesSection";

export default function HomePage() {
   return (
      <>
         <HeroSection />
         <CompanyOverviewSection />
         <ServicesSection />
      </>
   );
}
