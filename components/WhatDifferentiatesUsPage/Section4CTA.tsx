// import Image from "next/image";

// export default function CTASection() {
//    return (
//       <section className="relative overflow-hidden py-[100px]">
//          <div className="bg">
//             <div className="absolute top-0 bottom-0 -left-1/2 -right-1/2 -z-11 opacity-50 bg-[linear-gradient(-60deg,rgb(4,56,61)_50%,rgb(0,169,157)_50%)] animate-slide-bg1" />
//             <div className="absolute top-0 bottom-0 -left-1/2 -right-1/2 -z-11 opacity-50 bg-[linear-gradient(-60deg,rgb(4,56,61)_50%,rgb(0,169,157)_50%)] animate-slide-bg2" />
//             <div className="absolute top-0 bottom-0 -left-1/2 -right-1/2 -z-11 opacity-50 bg-[linear-gradient(-60deg,rgb(4,56,61)_50%,rgb(0,169,157)_50%)] animate-slide-bg3" />
//          </div>

//          <div className="wrapper max-w-[1300px] px-1 mx-auto flex justify-center flex-col">
//             <div className="card bg-[#04383DE6] min-h-[280px] overflow-hidden w-full rounded-md relative flex align-items: stretch relative z-10">
//                <div className="w-6/9 p-10 pe-30">
//                   <h2 className="font-space text-white text-[42px] font-bold leading-13 capitalize mb-1 wow animate__animated animate__fadeInRight">
//                      Shape Your <span className="text-[#29abe2]">Future </span>with Us
//                   </h2>

//                   <p className="font-dosis text-white text-lg mb-4 wow animate__animated animate__fadeInUp">Ready to lead your industry with cutting-edge IT solutions tailored just for you? Let's craft the future together. Connect with us today to start your journey of innovation, adaptation, and unparalleled success. </p>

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
//                <div className="w-3/9 relative [clip-path:polygon(18%_0%,100%_0,100%_100%,0_100%)] ">
//                   <Image src="/images/cta-bg1.webp" alt="Business meeting" fill className="object-cover object-right wow animate__animated animate__zoomInLeft" />
//                </div>
//                {/* Image bg on the far right */}
//             </div>
//          </div>
//       </section>
//    );
// }

import CTASectionUI from "@/components/ui/CTASection";

export default function Section4CTA() {
   return (
      <CTASectionUI
         title={
            <>
               Shape Your <span className="text-[#29abe2]">Future</span> With Us
            </>
         }
         description="Ready to lead your industry with cutting-edge IT solutions tailored just for you? Let's craft the future together. Connect with us today to start your journey of innovation, adaptation, and unparalleled success."
      />
   );
}
