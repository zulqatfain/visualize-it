import ServiceCard from "@/components/services/ServiceCard";
import { services } from "@/data/services/services";

export default function ServicesSection() {
   return (
      <section className="relative overflow-hidden bg-[linear-gradient(to_right_top,_#00a99d,_#004d7a,_#008793,_#04383d)]">
         <div className="relative mx-auto w-7xl px-8 pt-22 pb-30">
            <h2 className="mb-16 text-center font-space text-[42px] font-bold text-white">
               Our Core Services
            </h2>

            <div className="flex flex-wrap gap-8">
               {services.map((service) => (
                  <div
                     key={service.title}
                     className="basis-full md:basis-[calc(50%-1rem)] lg:basis-[calc(33.333%-1.34rem)]">
                     <ServiceCard {...service} />
                  </div>
               ))}
            </div>
         </div>
      </section>
   );
}
