import { FaRegCircleCheck } from "react-icons/fa6";

export default function Section3Solutions() {
   return (
      <section className="bg-[#10292b] relative py-[100] overflow-hidden">
         {/* Overlay */}
         <div className="absolute inset-0 bg-[url('/images/solutions-bg.svg'),url('/images/solutions-bg.svg')] bg-[length:cover,cover] bg-[position:left_top,right_bottom] opacity-10" />
         {/* STARS */}
         <img src="/images/star.svg" alt="" className="star absolute w-[40] top-[30] right-[50] animate-star-pulse" />
         <img src="/images/star.svg" alt="" className="star absolute w-[26] top-[100] left-[14] animate-star-pulse" />

         <div className="max-w-7xl px-8 mx-auto">
            {/* Content */}
            <div className="relative z-10 overflow-hidden text-white">
               <div className="content1 mb-8">
                  <h3 className="font-space text-[28px] mb-2 font-medium leading-9 wow animate__animated animate__fadeInLeft" data-wow-delay="0.1s">
                     Crafting Unique Solutions: Your Toolkit for Market Mastery
                  </h3>

                  <p className="mb-4 font-dosis text-lg wow animate__animated animate__zoomIn" data-wow-delay="0.3s">
                     Our expertise extends beyond standard applications, venturing into cross-platform and bespoke digital solutions. By embracing this versatile approach, we equip your business with the agility to navigate the marketplace's complexities, ensuring optimal interactions across various user touchpoints and technological interfaces.
                  </p>

                  <div className=" wow animate__animated animate__zoomIn" data-wow-delay="0.5s">
                     <h4 className="font-dosis text-lg font-bold text-[#00a99d]">
                        <FaRegCircleCheck className="me-2 mb-[4.5px] inline text-xl" />
                        <span>Cross-Platform Proficiency: </span>
                     </h4>
                     <p className="mb-4 font-dosis text-lg">Expanding your digital reach through software that operates seamlessly across diverse platforms, enhancing user experience and operational fluidity.</p>
                  </div>

                  <div className="wow animate__animated animate__zoomIn" data-wow-delay="0.7s">
                     <h4 className="font-dosis text-lg font-bold text-[#00a99d]">
                        <FaRegCircleCheck className="me-2 mb-[4.5px] inline text-xl" />
                        <span>Future-Proof Architecture: </span>
                     </h4>
                     <p className="mb-4 font-dosis text-lg">We build with tomorrow in mind, ensuring your software doesn't just meet current industry standards but sets new ones, readying you for future market revolutions.</p>
                  </div>
               </div>

               <div className="content2">
                  <h3 className="font-space text-[28px] mb-2 font-medium leading-9  wow animate__animated animate__fadeInRight" wow-data-delay="0.1s">
                     Performance-Driven Development: Maximizing Your Software ROI
                  </h3>

                  <p className="mb-4 font-dosis text-lg wow animate__animated animate__zoomIn" data-wow-delay="0.3s">
                     The true measure of software isn't just in its functionality—it's in its contribution to your business objectives. We emphasize high-performance outputs and tangible returns on investment, ensuring every line of code weaves into your strategic roadmap, enhancing efficiency and driving business growth.
                  </p>

                  <div className="wow animate__animated animate__zoomIn" data-wow-delay="0.5s">
                     <h4 className="font-dosis text-lg font-bold text-[#00a99d]">
                        <FaRegCircleCheck className="me-2 mb-[4.5px] inline text-xl" />
                        <span>Custom Connectivity: </span>
                     </h4>
                     <p className="mb-4 font-dosis text-lg">Our software solutions resonate with your business persona, offering features and capabilities directly linked to your specific operational needs and growth targets.</p>
                  </div>

                  <div className="wow animate__animated animate__zoomIn" data-wow-delay="0.7s">
                     <h4 className="font-dosis text-lg font-bold text-[#00a99d]">
                        <FaRegCircleCheck className="me-2 mb-[4.5px] inline text-xl" />
                        <span>Measurable Success Indicators: </span>
                     </h4>
                     <p className="mb-4 font-dosis text-lg">We establish concrete performance metrics beyond theoretical gains, demonstrating your software's direct impact on business success.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
