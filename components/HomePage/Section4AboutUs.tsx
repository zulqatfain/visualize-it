import Image from "next/image";
import { FaCheck } from "react-icons/fa6";
import { features } from "@/data/whyus/features";
import Feature from "./Feature";

export default function Section4AboutUs() {
   return (
      <section className="bg-[linear-gradient(to_right_top,_#d5fefd_25%,_#e0fdff,_#ffffff,_#ffffff,_#ffffff)] pb-26 pt-40 overflow-hidden">
         <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 lg:flex-row">
            {/* Left */}
            <div className="basis-7/12">
               <h2 className="mb-5 font-space text-[42px] font-bold text-[#1e2432] wow animate__animated animate__fadeInLeft">Why Choose Visualize IT Services?</h2>

               <div className="space-y-4 wow animate__animated animate__fadeInUp">
                  {features.map((feature) => (
                     <Feature key={feature.title} {...feature} />
                  ))}
               </div>
            </div>

            {/* Right */}
            <div className="basis-5/12 wow animate__animated animate__fadeInRight">
               <Image src="/images/why-choose-us2.webp" alt="Why Choose Visualize IT Services" width={650} height={650} className="w-full" />
            </div>
         </div>

         <div className="mx-auto mt-10 max-w-7xl px-6 wow animate__animated animate__fadeIn">
            <p className="font-dosis text-lg leading-relaxed text-gray-700 ">We encourage you to explore our service overview page for a detailed look at how Visualize IT Services can revolutionize your business operations. Discover our services today and take the first step towards a future of optimized IT solutions tailor-made for your success.</p>
         </div>
      </section>
   );
}
