import ServiceCard from "@/components/services/ServiceCard";
import { services } from "@/data/services/services";

export default function ServicesSection() {
   return (
      <section className="relative overflow-hidden bg-[linear-gradient(to_right_top,_#00a99d,_#004d7a,_#008793,_#04383d)]">
         <div className="w-7xl relative mx-auto px-8 pt-22 pb-30">
            <h2 className="mb-16 text-center font-space text-[42px] font-bold text-white">
               Our Core Services
            </h2>

            <div className="grid gap-8 lg:grid-cols-3">
               {services.map((service) => (
                  <ServiceCard key={service.title} {...service} />
               ))}
            </div>
         </div>
      </section>
   );
}
