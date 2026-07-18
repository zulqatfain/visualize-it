import CTASection from "@/components/CTASection/CTASection";
import CompanyOverviewSection from "@/components/OverviewSection/CompanyOverviewSection";
import HeroSection from "@/components/HeroSection/HeroSection";
import ServicesSection from "@/components/ServicesSection/ServicesSection";
import StressFreeSection from "@/components/StressFreeSection/StressFreeSection";
import WhyUsSection from "@/components/WhyUsSection/WhyUsSection";
import Footer from "@/components/Footer/Footer";

export default function HomePage() {
   return (
      <>
         <main>
            <HeroSection />
            <CompanyOverviewSection />
            <ServicesSection />
            <WhyUsSection />
            <StressFreeSection />
            <CTASection />
         </main>

         <Footer />
      </>
   );
}
