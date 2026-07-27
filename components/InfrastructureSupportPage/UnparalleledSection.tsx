import Image from "next/image";

export default function UnparalleledSection() {
   return (
      <section className="bg-[#9BF1F9] min-h-[1002px] py-[100px]">
         <div className="width-wrapper max-w-7xl px-8 mx-auto">
            <div className="card min-h-[802px] bg-[#10292B] rounded-tl-[80px] rounded-tr-[80px] text-white overflow-hidden">
               <div
                  className="inner-cover graphics relative  py-[50px] px-[38px]
               bg-[url('/images/line1.svg'),url('/images/line2.svg')] bg-no-repeat bg-[position:left_bottom,right_bottom] ">
                  <img src="/images/star.svg" alt="" className="star absolute w-[40] top-[30] right-[50] animate-star-pulse" />
                  <img src="/images/star.svg" alt="" className="star absolute w-[15] top-[100] right-[20] animate-star-pulse" />
                  <img src="/images/star.svg" alt="" className="star absolute w-[30] bottom-[30] right-[50] animate-star-pulse" />
                  <img src="/images/star.svg" alt="" className="star absolute w-[30] bottom-[10] left-[30] animate-star-pulse" />
                  <img src="/images/star.svg" alt="" className="star absolute w-[30] bottom-[10] left-[30] animate-star-pulse" />
                  <img src="/images/star.svg" alt="" className="star absolute w-[30] bottom-[10] left-[50%] animate-star-pulse" />

                  <h2 className="font-space text-[42px] mb-6 leading-12 capitalize font-bold  wow animate__animated animate__fadeInLeft">unparalleled infrastructure support: the backbone of seamless operations</h2>
                  <p className="font-dosis mb-4 text-lg wow animate__animated animate__zoomIn" data-wow-delay="0.2s">
                     Your IT infrastructure is a critical determinant of everyday functionality and long-term success in the pulsating heart of business operations. At Visualize IT Services, we understand that maintaining this backbone requires more than periodic attention; it demands continuous, proactive support. Our dedicated infrastructure support service is designed to solve problems and transform your IT framework into a wellspring of reliability and performance.
                  </p>
               </div>

               <div className="inner-cover2 px-[38px]">
                  <h3 className="font-space text-[28px] mb-2 leading-8.5 font-medium wow animate__animated animate__zoomIn" data-wow-delay="0.4s">
                     Engineering Excellence: Beyond Maintenance
                  </h3>
                  <p className="mb-4 font-dosis text-lg wow animate__animated animate__zoomIn" data-wow-delay="0.6s">
                     Our team, comprised of adept engineers and visionary IT managers, excels in orchestrating a harmonious network of operations. We don't just fix; we fortify. With each member staying abreast of cutting-edge technological advancements, we're solving today's challenges and preempting tomorrow's disruptions.
                  </p>

                  <div className="bottom-content flex gap-3">
                     <div className="left w-[60%] flex gap-3 mt-4">
                        <div className="card1  wow animate__animated animate__zoomIn" data-wow-delay="0.2s">
                           <Image src="/images/problem-solving.webp" alt="problem-solving" width={60} height={60} className="object-contain invert" />
                           <h4 className="font-space text-lg mt-3 mb-1 leading-8.5 font-medium">Proactive Problem-Solving</h4>
                           <p className="mb-4 font-dosis text-lg">Anticipating and addressing issues before they escalate, ensuring your business machinery operates with clockwork precision.</p>
                        </div>
                        <div className="card2  wow animate__animated animate__zoomIn" data-wow-delay="0.4s">
                           <Image src="/images/skill-enhancement.webp" alt="skill-enhancement" width={60} height={60} className="object-contain invert" />
                           <h4 className="font-space text-lg mt-3 mb-1 leading-8.5 font-medium">Continuous Skill Enhancement</h4>
                           <p className="mb-4 font-dosis text-lg">Regular upskilling sessions keep our team ahead, translating into a current and pioneering IT infrastructure.</p>
                        </div>
                     </div>

                     <div className="right w-[40%]">
                        <div className="image-wrapper w-full h-[322px] rounded-md relative overflow-hidden  wow animate__animated animate__fadeInRight">
                           <Image src="/images/infra-support.webp" alt="infra-support" fill className="object-cover object-center" />
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
