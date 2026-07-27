import { FaRegCircleCheck } from "react-icons/fa6";

export default function NavigatingChangeSection() {
   return (
      <section className="bg-[#04383D] min-h-[466px] py-[100px] relative">
         <img src="/images/bg-infrastructure-support.webp" alt="background infrastructure support" className="w-[100px] h-auto object-contain absolute right-0 top-0 rotate-180 opacity-50" />
         <div className="width-wrapper max-w-7xl px-8 mx-auto text-white">
            <div className="content">
               <h2 className="font-space text-[28px] leading-12 capitalize font-medium  wow animate__animated animate__zoomIn" data-wow-delay="0.2s">
                  <span className="text-[#29abe2]">Navigating Change: </span>Adaptive Strategies for Dynamic Businesses
               </h2>
               <p className="mb-4 font-dosis text-lg wow animate__animated animate__zoomIn" data-wow-delay="0.4s">
                  Change is the only constant, and nowhere is it more prevalent than in the technological landscapes of modern businesses. Whether you're scaling operations, integrating new systems, or pivoting your business model, our support extends far beyond technical fixes. We provide strategic guidance, helping your infrastructure evolve with your business.
               </p>

               <p className="mb-4 font-dosis text-lg wow animate__animated animate__zoomIn" data-wow-delay="0.6s">
                  <FaRegCircleCheck className="mb-1 me-2 text-lg inline text-[#29abe2]" />
                  <strong className="text-[#29abe2]">Strategic Support During Transitions: </strong>
                  Offering expert guidance and robust solutions as your business undergoes structural changes or technological upgrades.
               </p>
               <p className="mb-3 font-dosis text-lg wow animate__animated animate__zoomIn" data-wow-delay="0.8s">
                  <FaRegCircleCheck className="mb-1 me-2 text-lg inline text-[#29abe2]" />
                  <strong className="text-[#29abe2]">Bespoke Solutions for Unique Challenges: </strong>
                  Tailoring our approach to meet your specific operational needs and industry requirements, ensuring a seamless transition phase.
               </p>
            </div>
         </div>
      </section>
   );
}
