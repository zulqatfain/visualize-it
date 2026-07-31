import Image from "next/image";

type CTASectionProps = {
   title: React.ReactNode;
   description: string;
   buttonText?: string;
   image?: string;

   contentWidth?: string;
   imageWidth?: string;
   minHeight?: string;
   // sectionHeight?: string;
};

export default function CTASection({ title, description, buttonText = "Connect Now", image = "/images/cta-bg1.webp", contentWidth = "w-6/9", imageWidth = "w-3/9", minHeight = "min-h-[280px]" }: CTASectionProps) {
   return (
      <section className="relative overflow-hidden">
         <div className="bg">
            <div className="absolute top-0 bottom-0 -left-1/2 -right-1/2 -z-11 opacity-50 bg-[linear-gradient(-60deg,rgb(4,56,61)_50%,rgb(0,169,157)_50%)] animate-slide-bg1" />
            <div className="absolute top-0 bottom-0 -left-1/2 -right-1/2 -z-11 opacity-50 bg-[linear-gradient(-60deg,rgb(4,56,61)_50%,rgb(0,169,157)_50%)] animate-slide-bg2" />
            <div className="absolute top-0 bottom-0 -left-1/2 -right-1/2 -z-11 opacity-50 bg-[linear-gradient(-60deg,rgb(4,56,61)_50%,rgb(0,169,157)_50%)] animate-slide-bg3" />
         </div>

         <div className={`wrapper mx-auto flex py-[100px] max-w-[1300px] flex-col justify-center px-1`}>
            <div className={`card bg-[#04383DE6] ${minHeight} overflow-hidden w-full rounded-md relative flex z-10`}>
               <div className={`${contentWidth} p-10 pe-30`}>
                  <h2 className="font-space mb-1 text-[42px] leading-13 font-bold capitalize text-white wow animate__animated animate__fadeInRight">{title}</h2>

                  <p className="font-dosis mb-6 text-lg text-white wow animate__animated animate__fadeInUp">{description}</p>

                  <button className="group relative inline-flex items-center justify-center overflow-visible rounded-full bg-[linear-gradient(250deg,#29ABE2_0%,#00A99D_100%)] px-12 py-3 font-dosis text-base font-semibold text-white shadow-[0_10px_30px_rgba(0,169,157,.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,169,157,.45)] active:scale-95 wow animate__animated animate__fadeInUp">
                     <span className="absolute rounded-full border-2 border-cyan-300/60 opacity-0 shadow-[0_0_30px_rgba(41,171,226,.45)] transition-opacity duration-300 group-hover:opacity-100" />

                     <span className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 animate-pulse-ring rounded-full border-2 border-cyan-300/40 group-hover:hidden" />

                     <span className="absolute left-2 right-2 top-[1px] h-[45%] rounded-full bg-white/12" />

                     <span className="relative z-10">{buttonText}</span>
                  </button>
               </div>

               <div className={`relative ${imageWidth} [clip-path:polygon(18%_0%,100%_0,100%_100%,0_100%)]`}>
                  <Image src={image} alt="" fill className="object-cover object-right wow animate__animated animate__zoomInLeft" />
               </div>
            </div>
         </div>
      </section>
   );
}
