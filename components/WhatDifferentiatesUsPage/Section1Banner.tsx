// import Image from "next/image";

// export default function BannerSection() {
//    return (
//       <section className="banner-section pt-[210px] pb-[100px] min-h-[383px] bg-[#04383D] overflow-hidden relative">
//          {/* BG */}
//          <div className="absolute inset-0 overflow-hidden h-[383px] opacity-9">
//             <Image src="/images/differentiate-banner-bg.webp" alt="" fill className="object-cover object-bottom" priority />
//          </div>
//          {/* Content */}
//          <div className="content-wrapper max-w-7xl px-8 mx-auto wow animate__animated animate__fadeInLeft ">
//             <h2 className="font-space text-[65px] leading-12 font-bold text-white">
//                What <span className="text-[#29abe2]">Differentiates</span> Us
//             </h2>
//          </div>

//          {/* BOX Animations */}
//          <ul className="absolute inset-0 h-full w-full overflow-hidden">
//             <li className="absolute block list-none -top-[150px] left-[25%] w-20 h-20 bg-white/20 animate-boxanimate [animation-delay:0s]" />
//             <li className="absolute block list-none -top-[150px] left-[10%] w-5 h-5 bg-white/20 animate-boxanimate [animation-delay:2s] [animation-duration:12s]" />
//             <li className="absolute block list-none -top-[150px] left-[70%] w-5 h-5 bg-white/20 animate-boxanimate [animation-delay:4s]" />
//             <li className="absolute block list-none -top-[150px] left-[40%] w-[60px] h-[60px] bg-white/20 animate-boxanimate [animation-delay:0s] [animation-duration:18s]" />
//             <li className="absolute block list-none -top-[150px] left-[65%] w-5 h-5 bg-white/20 animate-boxanimate [animation-delay:0s]" />
//             <li className="absolute block list-none -top-[150px] left-[75%] w-[110px] h-[110px] bg-white/20 animate-boxanimate [animation-delay:3s]" />
//             <li className="absolute block list-none -top-[150px] left-[35%] w-[150px] h-[150px] bg-white/20 animate-boxanimate [animation-delay:7s]" />
//             <li className="absolute block list-none -top-[150px] left-[50%] w-[25px] h-[25px] bg-white/20 animate-boxanimate [animation-delay:15s] [animation-duration:45s]" />
//             <li className="absolute block list-none -top-[150px] left-[20%] w-[15px] h-[15px] bg-white/20 animate-boxanimate [animation-delay:2s] [animation-duration:35s]" />
//             <li className="absolute block list-none -top-[150px] left-[85%] w-[150px] h-[150px] bg-white/20 animate-boxanimate [animation-delay:0s] [animation-duration:11s]" />
//          </ul>
//       </section>
//    );
// }

import BannerSectionUI from "@/components/ui/BannerSection";

export default function Section1Banner() {
   return (
      <BannerSectionUI
         title={
            <>
               What <span className="text-[#29abe2]">Differentiates</span> Us
            </>
         }
      />
   );
}
