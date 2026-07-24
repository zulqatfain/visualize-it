import Image from "next/image";

export default function StressFreeSection() {
   return (
      <section className="relative min-h-[400px] overflow-hidden bg-[linear-gradient(to_right_top,_#29abe2,_#04383d)]">
         {/* Image bg on the far right */}
         <Image src="/images/shape-halfcircle.webp" alt="Business meeting" width={350} height={520} className="absolute top-1/2 right-0 -translate-y-1/2 rotate-180 object-contain" />

         {/* Three Animated Boxes */}
         <ul className="pointer-events-none absolute inset-0">
            <li className="absolute top-[27%] right-[19%] h-[110px] w-[110px] border-[8px] border-white animate-square-full" />
            <li className="absolute top-[7%] right-[7%] h-[95px] w-[95px] border-[8px] border-white animate-square-full" />
            <li className="absolute right-[22%] bottom-[-6%] h-[125px] w-[125px] border-[8px] border-white animate-square-full" />
         </ul>

         {/* Content */}
         <div className="max-w-7xl px-8 mx-auto flex pt-24">
            <div className="text-content basis-9/12">
               <h2 className="mb-3 text-[42px] font-space font-bold text-white wow animate__animated animate__fadeInLeft">Stress-Free IT Management Collaboration</h2>
               <p className="font-dosis text-lg text-white wow animate__animated animate__fadeInUp">With our deep understanding of the critical role of seamless system operations, we ensure that communication channels are efficient, digital analytics are accurate, and hardware and software perform optimally. Our goal is to remove the stress of IT management, allowing you to focus on what you do best, powered by our commitment to empowering your business through elegant solutions, continuous innovation, and diligent maintenance.</p>
            </div>
         </div>
      </section>
   );
}
