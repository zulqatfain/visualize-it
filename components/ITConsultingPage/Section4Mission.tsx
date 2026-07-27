import Image from "next/image";
import { FaRegCircleCheck } from "react-icons/fa6";

export default function Section4Mission() {
   return (
      <section className="bg-[#04383D]">
         <div className="max-w-7xl px-8 mx-auto h-[575px]">
            <div className="relative h-full wrapper-inner">
               <div className="content-box absolute bottom-0 left-0 w-[1020px] h-[445px] bg-[#29abe2] z-10 text-white p-[50px]">
                  <h2 className="font-space text-[42px] leading-13 mb-1 font-bold wow animate__animated animate__zoomIn capitalize" data-wow-delay="0.2s">
                     Outcome-Centric Approach: Tangible Success, Measurable Growth
                  </h2>
                  <p className="mb-4 font-dosis text-lg wow animate__animated animate__zoomIn" data-wow-delay="0.4s">
                     Our commitment is solidified in the tangible success of your business. We pivot from abstract concepts to real-world impact, driving your business forward with visible, measurable outcomes, enriching stakeholder value, and enhancing your market stature.
                  </p>
                  <p className="mb-4 font-dosis text-lg wow animate__animated animate__zoomIn" data-wow-delay="0.6s">
                     <FaRegCircleCheck className="mb-1 me-2 text-lg inline" />
                     <strong>Value Creation: </strong>
                     Every strategic element is designed with your brand enhancement in mind, from operational efficiencies to market positioning, ensuring a holistic elevation in stakeholder value.
                  </p>
                  <p className="mb-3 font-dosis text-lg wow animate__animated animate__zoomIn" data-wow-delay="0.8s">
                     <FaRegCircleCheck className="mb-1 me-2 text-lg inline" />
                     <strong>Celebrating Milestones: </strong>
                     We journey with you, marking each milestone, learning from every challenge, and collectively celebrating the triumphs of your strategic IT endeavours.
                  </p>
               </div>
               <div className="image-wrapper ms-auto w-[400px] h-full relative z-5">
                  <Image src="/images/success-bg.webp" alt="success" fill className="object-cover object-right" />
               </div>
            </div>
         </div>
      </section>
   );
}
