import Image from "next/image";

export default function Section3Features() {
   return (
      <section
         className="features-section py-[100px] overflow-hidden relative min-h-[675px] bg-[url('/images/about-us-bg.webp')] animate-bg-scroll bg-[length:910px_auto] bg-repeat-x
bg-[position:0_0]">
         {/* BLUE OVERLAY */}
         <div className="absolute inset-0 bg-[#04383D] opacity-90" />
         <div className="width-wrapper max-w-7xl px-8 flex relative z-9 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-12">
               {/* Card 1 */}
               <div className="flex items-start gap-8 text-white">
                  <div className="h-[100px] w-[100px] shrink-0 bg-[#00A99D] rounded-md p-[10px] wow animate__animated animate__slideInUp">
                     <Image src="/images/our-insights.webp" alt="our insights" width={80} height={80} className="object-cover object-left invert" />
                  </div>

                  <div>
                     <h3 className="text-5xl font-medium leading-9.5 font-space text-[32px] mb-2 wow animate__animated animate__zoomIn">Our Insights</h3>

                     <p className="text-lg font-dosis wow animate__animated animate__zoomIn">We specialize in optimizing business operations with tailored solutions, addressing unique software challenges through consultancy, communications, and programming expertise. Our approach encompasses the entire IT lifecycle, from troubleshooting to implementing innovative software.</p>
                  </div>
               </div>

               {/* Card 2 */}
               <div className="flex items-start gap-8 text-white">
                  <div className="h-[100px] w-[100px] shrink-0 bg-[#00A99D] rounded-md p-[10px] wow animate__animated animate__slideInUp">
                     <Image src="/images/team.webp" alt="professional team" width={80} height={80} className="object-cover object-left invert" />
                  </div>

                  <div>
                     <h3 className="text-5xl font-medium leading-9.5 font-space text-[32px] mb-2 wow animate__animated animate__zoomIn">A Friendly, Professional Team</h3>

                     <p className="text-lg font-dosis wow animate__animated animate__zoomIn">We take the time to get to know our clients, understand their digital development needs, and immerse ourselves in their world. We're your dedicated partners in navigating the digital landscape, ensuring a collaborative journey towards tailored solutions and shared success.</p>
                  </div>
               </div>

               {/* Card 3 */}
               <div className="flex items-start gap-8 text-white">
                  <div className="h-[100px] w-[100px] shrink-0 bg-[#00A99D] rounded-md p-[10px] wow animate__animated animate__slideInUp">
                     <Image src="/images/industry-innovators.webp" alt="innovators" width={80} height={80} className="object-cover object-left invert" />
                  </div>

                  <div>
                     <h3 className="text-5xl font-medium leading-9.5 font-space text-[32px] mb-2 wow animate__animated animate__zoomIn">Industry Innovators</h3>

                     <p className="text-lg font-dosis wow animate__animated animate__zoomIn">We are committed to challenging the status quo by enhancing outcomes, accelerating time-to-market, and boosting software ROI. Our relentless pursuit of excellence ensures superior results for our clients, reflecting our dedication to leading-edge solutions and client satisfaction.</p>
                  </div>
               </div>

               {/* Card 4 */}
               <div className="flex items-start gap-8 text-white">
                  <div className="h-[100px] w-[100px] shrink-0 bg-[#00A99D] rounded-md p-[10px] wow animate__animated animate__slideInUp">
                     <Image src="/images/accountable-transparent.webp" alt="we are accountable and transparent" width={80} height={80} className="object-cover object-left invert" />
                  </div>

                  <div>
                     <h3 className="text-5xl font-medium leading-9.5 font-space text-[32px] mb-2 wow animate__animated animate__zoomIn">We are Fully Accountable and Transparent</h3>

                     <p className="text-lg font-dosis wow animate__animated animate__zoomIn">We understand that we're holding business success in our hands, and we take that role very seriously. Every part of our process is explained in simple terms; our operations are transparent, and our communication channels are always open.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
