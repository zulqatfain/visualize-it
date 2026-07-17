import Image from "next/image";

export default function HeroSection() {
   return (
      <section className="relative w-full min-h-screen overflow-hidden">
         {/* Background */}
         <Image
            src="/images/banner-bg1.webp"
            alt=""
            fill
            priority
            className="object-cover object-bottom"
         />

         {/* Overlay */}
         <div className="absolute inset-0 bg-[#05383d]/90" />

         {/* Content */}
         <div className="relative max-w-7xl px-8  mx-auto z-10 mt-44 flex items-center ">
            <div className="max-w-5xl">
               <p className="font-space mb-3 text-4xl font-bold text-white md:text-[40px]">
                  Enhance The
               </p>

               <h1 className="text-5xl font-space font-bold leading-19 text-white md:text-[65px] mb-12">
                  <span className="text-[#17B6F2]">
                     Security And Resilience
                  </span>
                  <br />
                  Of Your <span className="text-[#17B6F2]">Business</span> IT
                  With Our Bespoke Solutions
               </h1>

               <button
                  className="
    group
    relative
    inline-flex
    items-center
    justify-center

    overflow-visible

    rounded-full

    px-12
    py-3

    font-dosis
    text-base
    font-semibold
    text-white

    bg-[linear-gradient(250deg,#29ABE2_0%,#00A99D_100%)]

    shadow-[0_10px_30px_rgba(0,169,157,.35)]

    transition-all
    duration-300

    hover:-translate-y-1
    hover:shadow-[0_18px_40px_rgba(0,169,157,.45)]

    active:scale-95

    
  ">
                  {/* Outer glowing border */}
                  <span
                     className="
      absolute

      rounded-full

      border-2
      border-cyan-300/60

      shadow-[0_0_30px_rgba(41,171,226,.45)]

      opacity-0

      transition-opacity
      duration-300

      group-hover:opacity-100
    "
                  />

                  {/* Animated pulse ring */}
                  <span
                     className="
      absolute
      left-1/2
      top-1/2
      -z-10

      -translate-x-1/2
      -translate-y-1/2

      rounded-full
      border-2
      border-cyan-300/40

      animate-pulse-ring

      group-hover:hidden
    "
                  />

                  {/* Top highlight */}
                  <span
                     className="
      absolute
      left-2
      right-2
      top-[1px]
      h-[45%]

      rounded-full

      bg-white/12
    "
                  />

                  <span className="relative z-10">Connect Now</span>
               </button>
            </div>
         </div>
      </section>
   );
}
