import BannerSection from "@/components/InfrastructureSupportPage/BannerSection";
import CTASectionCustom from "@/components/InfrastructureSupportPage/CTASectionCustom";
import FeaturesSection from "@/components/InfrastructureSupportPage/FeaturesSection";
import NavigatingChangeSection from "@/components/InfrastructureSupportPage/NavigatingChangeSection";
import SustainingExcellenceSection from "@/components/InfrastructureSupportPage/SustainingExcellenceSection";
import UnparalleledSection from "@/components/InfrastructureSupportPage/UnparalleledSection";

export default function InfrastructureSupportPage() {
   return (
      <>
         <BannerSection />
         <UnparalleledSection />
         <NavigatingChangeSection />
         <FeaturesSection />
         <SustainingExcellenceSection />
         <CTASectionCustom />
      </>
   );
}
