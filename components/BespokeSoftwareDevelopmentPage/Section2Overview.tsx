import Image from "next/image";
import { FaRegCircleCheck } from "react-icons/fa6";

export default function Section2Overview() {
   return (
      <section className="min-h-[882] bg-[url('/images/bespoke-bg.webp')] bg-cover bg-right relative pt-[100] overflow-hidden">
         {/* Overlay */}
         <div className="absolute inset-0 bg-[linear-gradient(160deg,_rgba(50,50,50,0.8)_20%,_rgba(50,50,50,0.75)_40%,_rgba(50,50,50,0.1)_80%,_rgba(50,50,50,0)_100%)]" />

         <div className="width-wrapper max-w-7xl px-8 mx-auto relative z-10">
            <h2 className="mb-4 text-[42px] leading-12 capitalize font-space font-bold text-white wow animate__animated animate__zoomIn" wow-data-delay="0.2s">
               bespoke software development: catalyzing your business advantage
            </h2>
            <p className="font-dosis text-lg text-white wow animate__animated animate__zoomIn" wow-data-delay="0.4s">
               In the digital arena, generic solutions are the adversaries of innovation. Visualize IT Services recognizes that customized software isn't a luxury in the quest for market prominence but a necessity. Our software development service is the crucible where technological prowess and strategic business insights merge, forging unparalleled tools tailored to vault your business ahead of the competition.
            </p>

            <div className="wrapper-inner flex justify-between px-12 mt-12.5">
               {/* Image */}
               <div className="-mr-[100%] relative h-[432px] w-[calc(50%+50px)] overflow-hidden rounded-lg wow animate__animated animate__slideInLeft" data-wow-delay="0.1s">
                  <Image src="/images/bespoke-software-development.webp" alt="bespoke software development" fill className="object-cover object-center" />
               </div>

               {/* Content */}
               <div className="relative z-10 mt-12 w-[54.2%] overflow-hidden rounded-t-lg bg-[#D6F7ED] p-[30px] text-black wow animate__animated animate__zoomIn" data-wow-delay="0.3s">
                  <h3 className="font-space text-[28px] mb-2 font-medium leading-9">Meticulous Planning: Your Roadmap to Digital Superiorit</h3>

                  <p className="mb-4 font-dosis text-lg">Every monumental build begins with a blueprint. Our approach to software development is entrenched in comprehensive road mapping, charting a course that's about confronting present challenges and harnessing future opportunities. This strategic foresight ensures that our software solutions align with your business aspirations and operational architecture.</p>

                  <p className="mb-4 font-dosis text-lg">
                     <strong className="font-dosis text-lg font-bold text-[#00a99d]">
                        <FaRegCircleCheck className="me-2 mb-[4.5px] inline text-xl" />
                        <span>Strategic IT Management: </span>
                     </strong>
                     We interlace our development process with astute IT strategy, ensuring your software solutions are cohesive with your broader technological ecosystem.
                  </p>

                  <p className="mb-4 font-dosis text-lg">
                     <strong className="font-dosis text-lg font-bold text-[#00a99d]">
                        <FaRegCircleCheck className="me-2 mb-[4.5px] inline text-xl" />
                        <span>Bespoke Design Philosophy: </span>
                     </strong>
                     Rejecting the one-size-fits-all paradigm, our experts delve into your business, creating software attuned to your unique operational rhythm and market niche.
                  </p>
               </div>
            </div>
         </div>
      </section>
   );
}
