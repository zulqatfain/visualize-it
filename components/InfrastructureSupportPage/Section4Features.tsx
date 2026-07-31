import Image from "next/image";
import { FaRegCircleCheck } from "react-icons/fa6";

export default function Section4Features() {
   return (
      <section className="relative py-[100px] overflow-hidden bg-[#1a9d94] bg-[url('/images/cta-grid.svg')] bg-cover bg-center">
         <div className={`width-wrapper max-w-7xl mx-auto px-8 text-white flex flex-col gap-y-25`}>
            <div className="content1 relative flex gap-6">
               {/* LEFT */}
               <div className="card relative z-10 bg-[#04383D] w-1/2 p-[15px] wow animate__animated animate__fadeInLeft">
                  <h2 className="font-space text-[32px] leading-9.5 mb-1 font-medium capitalize">Troubleshooting with Precision: Restoring and Enhancing Operational Integrity</h2>

                  <p className="mb-4 font-dosis text-lg">We excel in diagnostic acumen, delving deep into your infrastructure to identify the root causes of disruptions. Our troubleshooting transcends quick fixes, aiming for restorative solutions that enhance system integrity and resilience. By synchronizing with your strategic roadmap, we ensure these solutions are not isolated patches but integral components of your broader business strategy.</p>
               </div>

               {/* ARROW */}
               <img src="/images/arrow.webp" alt="arrow" className="absolute wow animate__animated animate__zoomIn top-0 left-[calc(50%-30px)] w-[120px] h-auto rotate-[-145deg] invert" data-wow-delay="0.1s" />

               {/* RIGHT */}
               <div className="right w-1/2 p-[15]">
                  <div className="inner-content md:ml-[15.5%] mt-12">
                     <div className=" wow animate__animated animate__zoomIn">
                        <h3 className="font-dosis text-lg font-bold">
                           <FaRegCircleCheck className="mb-[4.5] me-3 text-xl inline" />
                           Holistic Problem Assessment:
                        </h3>
                        <p className="mb-4 font-dosis text-lg">Employing comprehensive diagnostic tools and methodologies to uncover and address systemic issues.</p>
                     </div>
                     <div className=" wow animate__animated animate__zoomIn">
                        <h3 className="font-dosis text-lg font-bold">
                           <FaRegCircleCheck className="mb-[4.5] me-3 text-xl inline" />
                           Integrated Roadmap Alignment:
                        </h3>
                        <p className="mb-4 font-dosis text-lg">Ensuring troubleshooting efforts complement your overarching business objectives, reinforcing the symbiotic relationship between technology and strategy.</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className="content2 relative flex gap-6 items-start">
               {/* LEFT */}
               <div className="card relative z-10 bg-[#29abe2] w-1/2 p-[15px] wow animate__animated animate__fadeInLeft">
                  <h2 className="font-space text-[32px] leading-9.5 mb-1 font-medium wow animate__animated animate__zoomIn capitalize" data-wow-delay="0.2s">
                     Innovation-Driven Development: Future-Proofing Your Business
                  </h2>

                  <p className="mb-4 font-dosis text-lg">Stagnation is the antithesis of progress. Our philosophy is grounded in the continuous improvement model, driven by innovation. Post-troubleshooting, our journey with you advances towards strategic development, leveraging technological innovations to propel you to industry leadership.</p>
               </div>

               {/* ARROW */}
               <img src="/images/arrow.webp" alt="arrow" className="absolute  wow animate__animated animate__zoomIn top-0 left-[calc(50%-30px)] w-[120px] h-auto rotate-[-145deg] invert" data-wow-delay="0.1s" />

               {/* RIGHT */}
               <div className="right w-1/2 p-[15]">
                  <div className="inner-content md:ml-[15.5%] mt-12">
                     <div className=" wow animate__animated animate__zoomIn">
                        <h3 className="font-dosis text-lg font-bold">
                           <FaRegCircleCheck className="mb-[4.5] me-3 text-xl inline" />
                           Advancing Operational Capabilities:
                        </h3>
                        <p className="mb-4 font-dosis text-lg">Utilizing state-of-the-art applications and systems to expand and enhance your business operations.</p>
                     </div>
                     <div className=" wow animate__animated animate__zoomIn">
                        <h3 className="font-dosis text-lg font-bold">
                           <FaRegCircleCheck className="mb-[4.5] me-3 text-xl inline" />
                           Cultivating an Innovation Mindset:
                        </h3>
                        <p className="mb-4 font-dosis text-lg">Embedding a culture of forward-thinking, preparing your infrastructure for emerging technologies and market demands.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
