import CTASection from "@/components/HomePage/CTASection/CTASection";
import CompanyOverviewSection from "@/components/HomePage/OverviewSection/CompanyOverviewSection";
import HeroSection from "@/components/HomePage/HeroSection/HeroSection";
import ServicesSection from "@/components/HomePage/ServicesSection/ServicesSection";
import StressFreeSection from "@/components/HomePage/StressFreeSection/StressFreeSection";
import WhyUsSection from "@/components/HomePage/WhyUsSection/WhyUsSection";
import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Header/Navbar";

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
