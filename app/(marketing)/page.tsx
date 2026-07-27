import Section6CTA from "@/components/HomePage/Section6CTA";
import Section2Overview from "@/components/HomePage/Section2Overview";
import Section1Hero from "@/components/HomePage/Section1Hero";
import Section3Services from "@/components/HomePage/Section3Services";
import Section4AboutUs from "@/components/HomePage/Section4AboutUs";
import Section5Mission from "@/components/HomePage/Section5Mission";

export default function HomePage() {
   return (
      <>
         <Section1Hero />
         <Section2Overview />
         <Section3Services />
         <Section4AboutUs />
         <Section5Mission />
         <Section6CTA />
      </>
   );
}
