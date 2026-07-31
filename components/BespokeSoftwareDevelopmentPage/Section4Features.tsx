import Image from "next/image";
import { FaRegCircleCheck } from "react-icons/fa6";

export default function Section4Features() {
   return (
      <section className="min-h-[1014] bg-[#9BF1F9] overflow-hidden py-[100]">
         <div className="max-w-7xl px-8 mx-auto flex gap-6 items-end">
            {/* LEFT */}
            <div className="w-1/2">
               <div className="wrapper-inner">
                  {/* Image */}
                  <div className="relative h-[432px] w-full overflow-hidden rounded-md wow animate__animated animate__fadeInLeft">
                     <Image src="/images/agile-methodologies.webp" alt="agile methodologies" fill className="object-cover object-center" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 mt-[-200] ms-auto w-[80%] overflow-hidden bg-[#04383db3] p-[20px] text-white wow animate__animated animate__slideInUp" data-wow-delay="0.3s">
                     <h3 className="font-space text-[28px] mb-2 font-medium leading-9">Agile Methodologies: Accelerating Your Time-to-Market</h3>

                     <p className="mb-4 font-dosis text-lg">In the fast-paced digital sphere, speed is as crucial as precision. Our agile approach to software development is designed to compress your time-to-market, rapidly transitioning from concept to deployment. This methodology fosters an environment of continuous improvement, adapting to real-time feedback and evolving market trends.</p>

                     <h4 className="font-dosis text-lg font-bold text-white">
                        <FaRegCircleCheck className="me-2 mb-[4.5px] inline text-xl" />
                        <span>Swift Prototyping: </span>
                     </h4>
                     <p className="mb-4 font-dosis text-lg">Quick iterations and prototypes enable immediate validation of concepts and functionalities, ensuring the final product is refined and market-ready.</p>

                     <h4 className="font-dosis text-lg font-bold text-white">
                        <FaRegCircleCheck className="me-2 mb-[4.5px] inline text-xl" />
                        <span>Adaptive Development Cycle: </span>
                     </h4>
                     <p className="mb-4 font-dosis text-lg">Flexibility is ingrained in our process, accommodating changes and new insights, guaranteeing your software is a proper market fit.</p>
                  </div>
               </div>
            </div>

            {/* RIGHT */}
            <div className="w-1/2">
               <div className="wrapper-inner">
                  {/* Image */}
                  <div className="relative h-[432px] w-full overflow-hidden rounded-md wow animate__animated animate__fadeInRight" data-wow-delay="0.5s">
                     <Image src="/images/cutting-edge.webp" alt="cutting-edge" fill className="object-cover object-center" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 mt-[-200] ms-auto w-[80%] overflow-hidden bg-[#04383db3] p-[20px] text-white wow animate__animated animate__slideInUp" data-wow-delay="0.7s">
                     <h3 className="font-space text-[28px] mb-2 font-medium leading-9">Empowering Your Business with Cutting-Edge Technology</h3>

                     <p className="mb-4 font-dosis text-lg">Visualize IT Services doesn't just deliver software; we provide a competitive edge. Our solutions are infused with the latest technological innovations, giving you the prowess to lead in your industry. From artificial intelligence to advanced analytics, we embed your software with capabilities that transcend ordinary functionality.</p>

                     <h4 className="font-dosis text-lg font-bold text-white">
                        <FaRegCircleCheck className="me-2 mb-[4.5px] inline text-xl" />
                        <span>Innovative Feature Integration: </span>
                     </h4>
                     <p className="mb-4 font-dosis text-lg">Stand out in your sector with software that houses the latest tech features, offering your stakeholders unmatched user experience and operational excellence.</p>

                     <h4 className="font-dosis text-lg font-bold text-white">
                        <FaRegCircleCheck className="me-2 mb-[4.5px] inline text-xl" />
                        <span>Strategic Tech Advancements: </span>
                     </h4>
                     <p className="mb-4 font-dosis text-lg">Stay ahead of technological curves with our finger on the pulse of tech evolution, ensuring your software is a beacon of innovation.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
