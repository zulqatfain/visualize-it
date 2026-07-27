// import Image from "next/image";

// export default function CTASection() {
//    return (
//       <section className="relative overflow-hidden">
//          <div className="bg">
//             <div className="absolute top-0 bottom-0 -left-1/2 -right-1/2 -z-11 opacity-50 bg-[linear-gradient(-60deg,rgb(4,56,61)_50%,rgb(0,169,157)_50%)] animate-slide-bg1" />
//             <div className="absolute top-0 bottom-0 -left-1/2 -right-1/2 -z-11 opacity-50 bg-[linear-gradient(-60deg,rgb(4,56,61)_50%,rgb(0,169,157)_50%)] animate-slide-bg2" />
//             <div className="absolute top-0 bottom-0 -left-1/2 -right-1/2 -z-11 opacity-50 bg-[linear-gradient(-60deg,rgb(4,56,61)_50%,rgb(0,169,157)_50%)] animate-slide-bg3" />
//          </div>

//          <div className="wrapper max-w-[1300px] px-1 mx-auto flex justify-center flex-col min-h-[582px]">
//             <div className="card bg-[#04383DE6] min-h-[384] w-full overflow-hidden rounded-md relative flex align-items: stretch relative z-10">
//                <div className="w-7/12 p-10 pe-30">
//                   <h2 className="font-space text-white text-[42px] font-bold leading-13 capitalize mb-1 wow animate__animated animate__fadeInRight">
//                      Elevate your <span className="text-[#29abe2]">business</span> with custom IT solutions
//                   </h2>

//                   <p className="font-dosis text-white text-lg mb-6 wow animate__animated animate__fadeInUp">Ready to transform your business with strategic IT consulting, bespoke software, and robust infrastructure support? Connect with Visualize IT Services today. Let's craft a future where your operations are streamlined, productivity is enhanced, and growth is accelerated. Your journey towards innovative IT solutions starts here.</p>

//                   <button className="group relative inline-flex items-center justify-center overflow-visible rounded-full bg-[linear-gradient(250deg,#29ABE2_0%,#00A99D_100%)] px-12 py-3 font-dosis text-base font-semibold text-white shadow-[0_10px_30px_rgba(0,169,157,.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,169,157,.45)] active:scale-95 wow animate__animated animate__fadeInUp">
//                      {/* Outer glowing border */}
//                      <span className="absolute rounded-full border-2 border-cyan-300/60 opacity-0 shadow-[0_0_30px_rgba(41,171,226,.45)] transition-opacity duration-300 group-hover:opacity-100" />

//                      {/* Animated pulse ring */}
//                      <span className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 animate-pulse-ring rounded-full border-2 border-cyan-300/40 group-hover:hidden" />

//                      {/* Top highlight */}
//                      <span className="absolute left-2 right-2 top-[1px] h-[45%] rounded-full bg-white/12" />

//                      <span className="relative z-10">Connect Now</span>
//                   </button>
//                </div>
//                <div className="w-5/12 relative [clip-path:polygon(18%_0%,100%_0,100%_100%,0_100%)] ">
//                   <Image src="/images/cta-bg1.webp" alt="Business meeting" fill className="object-cover object-right wow animate__animated animate__zoomInLeft" />
//                </div>
//                {/* Image bg on the far right */}
//             </div>
//          </div>
//       </section>
//    );
// }

import CTASectionUI from "@/components/ui/CTASection";

export default function Section6CTA() {
   return (
      <CTASectionUI
         title={
            <>
               {" "}
               Elevate your <span className="text-[#29abe2]">business</span> with custom IT solutions{" "}
            </>
         }
         description="Ready to transform your business with strategic IT consulting, bespoke software, and robust infrastructure support? Connect with Visualize IT Services today. Let's craft a future where your operations are streamlined, productivity is enhanced, and growth is accelerated. Your journey towards innovative IT solutions starts here."
         contentWidth="w-7/12"
         imageWidth="w-5/12"
         minHeight="min-h-[384px]"
         // sectionHeight="min-h-[584px]"
      />
   );
}
