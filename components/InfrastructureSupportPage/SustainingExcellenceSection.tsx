import Image from "next/image";
import { FaRegCircleCheck } from "react-icons/fa6";

export default function SustainingExcellenceSection() {
   return (
      <section
         className="min-h-[800] bg-[#10292b] relative py-[100] overflow-hidden
         before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-[url('/images/motif.svg')] before:bg-cover before:bg-center before:opacity-12
      ">
         <div className="max-w-7xl px-8 mx-auto">
            <div className="wrapper-inner flex justify-between">
               {/* Content */}
               <div className="relative z-10 mt-[100] w-[55%] bg-[#04383db3] rounded-lg overflow-hidden text-white p-[30]  wow animate__animated animate__zoomIn" data-wow-delay="0.3s">
                  <h2 className="font-space text-[42px] leading-12 font-bold">
                     <span className="text-[#00a99d]">Sustaining Excellence </span>
                  </h2>
                  <h2 className="font-space text-[42px] mb-4 leading-12 font-bold">The Path to Industry Leadership</h2>
                  <p className="mb-4 font-dosis text-lg">With the restoration of optimal functionality, our focus shifts to the sustained excellence of your IT backbone. We nurture your infrastructure's growth through meticulous maintenance protocols, strategic upgrades, and a proactive approach towards potential market shifts, guiding your business towards its pinnacle.</p>
                  <h3 className="font-dosis text-lg text-[#00a99d] font-bold">
                     <FaRegCircleCheck className="mb-[4.5] me-2 text-xl inline" />
                     Routine Excellence:
                  </h3>
                  <p className="mb-4 font-dosis text-lg">Implementing systematic checks and balances, ensuring your IT systems function flawlessly, and supporting your daily business rhythm.</p>
                  <h3 className="font-dosis text-lg text-[#00a99d] font-bold">
                     <FaRegCircleCheck className="mb-[4.5] me-2 text-xl inline" />
                     Strategic Foresight:
                  </h3>
                  <p className="mb-4 font-dosis text-lg">Preparing your infrastructure for future challenges and opportunities, cementing your position as an industry frontrunner.</p>
               </div>

               {/* Image */}
               <div className="-ml-[100%] w-[calc(50%+36px)] h-[456px] bg-blue-300 rounded-lg overflow-hidden relative  wow animate__animated animate__slideInRight" data-wow-delay="0.1s">
                  <Image src="/images/path-to-leadership.webp" alt="leadership" fill className="object-cover object-center" />
               </div>
            </div>
         </div>
      </section>
   );
}
