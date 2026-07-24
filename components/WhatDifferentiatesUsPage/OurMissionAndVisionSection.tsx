import Image from "next/image";

export default function OurMissionAndVisionSection() {
   return (
      <section className="mission-section min-h-[795px] relative bg-[#d5fefd] overflow-hidden">
         {/* BG */}
         <div className="absolute inset-0 overflow-hidden ">
            <Image src="/images/solutions-bg.webp" alt="" fill className="object-cover object-top" priority />
         </div>
         {/* BLUE OVERLAY */}
         <div className="absolute inset-0 bg-[#d5fefd] opacity-70" />

         {/* Content */}
         <div className="pb-[100px] pt-[100px] relative z-2">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-8 lg:flex-row">
               {/* Left */}
               <div className="w-4/10 ">
                  <div
                     className="bg-[#04383D] h-[477px] w-[400px] flex items-center justify-center p-[30px] relative wow animate__animated animate__rotateInDownLeft"
                     data-wow-delay="0.3s"
                     style={{
                        clipPath: "polygon(0 5%,100% 0,100% 95%,0 100%)",
                     }}>
                     <Image src="/images/box-bg.webp" alt="Why Choose Visualize IT Services" fill className="object-cover object-left" />
                     {/* BLUE OVERLAY */}
                     <div className="absolute inset-0 bg-[#04383D] opacity-70" />
                     <h2 className="font-space text-[42px] text-white leading-12 font-bold relative z-4 capitalize">Continual commitment to the delivery of exceptional it solutions led by our innovative team of experts</h2>
                  </div>
               </div>

               {/* Right */}
               <div className="w-6/10 ">
                  <h2 className="font-space text-[42px] leading-12 font-bold wow animate__animated animate__fadeInRight">Our Mission and Vision</h2>

                  <h3 className="mt-5 font-dosis text-2xl font-medium wow animate__animated animate__fadeInRight">Empowering Leadership through Tailored IT Solutions</h3>
                  <p className="mt-1 mb-5 pe-3 font-dosis text-lg wow animate__animated animate__fadeInRight">In the realm of IT services, our aim transcends the conventional. We don't just envision the future; we actively shape it alongside our partners. Our commitment is to arm leaders with exceptional IT solutions that align seamlessly with their unique business aspirations. Recognizing the distinctiveness of each vision, we offer a spectrum of customizable packages designed to cater to diverse budgets and business models</p>

                  <h3 className="mt-5 font-dosis text-2xl font-medium wow animate__animated animate__fadeInRight">Adapting to the Pace of Innovation</h3>
                  <p className="mt-1 mb-5 pe-3 font-dosis text-lg wow animate__animated animate__fadeInRight">The digital landscape is ever-evolving, with technological advancements and business needs developing at an unprecedented pace. To navigate this dynamic environment, we champion a comprehensive approach, ensuring our clients keep pace and set the pace in software development and IT innovation. Our responsive and data-driven strategy allows for real-time adjustments to our service offerings. This agility ensures our solutions are always at the forefront, perfectly tailored to the evolving needs of those we serve.</p>
               </div>
            </div>

            <div className="mx-auto mt-10 max-w-7xl px-6 wow animate__animated animate__fadeIn">
               <p className="font-dosis text-lg leading-relaxed text-[#212529] ">
                  <span className="font-dosis font-bold text-lg text-[#04383d]">Our commitment is unwavering:</span> to deliver all-encompassing IT services that meet our client's current demands and anticipate their future needs. It's a journey of continuous adaptation, innovation, and improvement—a journey we are proud to undertake.
               </p>
            </div>
         </div>
      </section>
   );
}
