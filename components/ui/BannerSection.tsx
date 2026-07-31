import Image from "next/image";

type BannerSectionProps = {
   title: React.ReactNode;
};

export default function BannerSection({ title }: BannerSectionProps) {
   return (
      <section className="banner-section relative min-h-[383px] overflow-hidden bg-[#04383D] pt-[210px] pb-[100px]">
         {/* BG */}
         <div className="absolute inset-0 h-[383px] overflow-hidden opacity-9">
            <Image src="/images/differentiate-banner-bg.webp" alt="" fill className="object-cover object-bottom" priority />
         </div>

         {/* Content */}
         <div className="content-wrapper wow animate__animated animate__fadeInLeft mx-auto max-w-7xl px-8">
            <h2 className="font-space text-[65px] leading-12 font-bold text-white">{title}</h2>
         </div>

         {/* Box Animations */}
         <ul className="absolute inset-0 h-full w-full overflow-hidden">
            <li className="absolute block list-none -top-[150px] left-[25%] h-20 w-20 bg-white/20 animate-boxanimate [animation-delay:0s]" />
            <li className="absolute block list-none -top-[150px] left-[10%] h-5 w-5 bg-white/20 animate-boxanimate [animation-delay:2s] [animation-duration:12s]" />
            <li className="absolute block list-none -top-[150px] left-[70%] h-5 w-5 bg-white/20 animate-boxanimate [animation-delay:4s]" />
            <li className="absolute block list-none -top-[150px] left-[40%] h-[60px] w-[60px] bg-white/20 animate-boxanimate [animation-delay:0s] [animation-duration:18s]" />
            <li className="absolute block list-none -top-[150px] left-[65%] h-5 w-5 bg-white/20 animate-boxanimate [animation-delay:0s]" />
            <li className="absolute block list-none -top-[150px] left-[75%] h-[110px] w-[110px] bg-white/20 animate-boxanimate [animation-delay:3s]" />
            <li className="absolute block list-none -top-[150px] left-[35%] h-[150px] w-[150px] bg-white/20 animate-boxanimate [animation-delay:7s]" />
            <li className="absolute block list-none -top-[150px] left-[50%] h-[25px] w-[25px] bg-white/20 animate-boxanimate [animation-delay:15s] [animation-duration:45s]" />
            <li className="absolute block list-none -top-[150px] left-[20%] h-[15px] w-[15px] bg-white/20 animate-boxanimate [animation-delay:2s] [animation-duration:35s]" />
            <li className="absolute block list-none -top-[150px] left-[85%] h-[150px] w-[150px] bg-white/20 animate-boxanimate [animation-delay:0s] [animation-duration:11s]" />
         </ul>
      </section>
   );
}
