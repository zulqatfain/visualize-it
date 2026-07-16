import Image from "next/image";

export default function CompanyOverview() {
   return (
      <section
         className="
    relative
    overflow-hidden
    min-h-[calc(100vh-70.8px)]
    bg-[#00a99d]
    py-24
    [background-image:radial-gradient(at_left_bottom,rgba(0,169,157,0.4)_10%,rgba(4,56,61,0)_40%),linear-gradient(rgba(0,169,157,0.25),rgba(4,56,61,0.4)),linear-gradient(135deg,rgb(0,169,157),rgb(0,169,157))]
  ">
         {/* Grid Overlay */}
         <div
            className="
      absolute
      inset-0
      pointer-events-none
      [--line-color:rgba(255,255,255,0.12)]
      [--grid-width:30px]
      [--grid-height:30px]
      [background-image:linear-gradient(var(--line-color),transparent_1px),linear-gradient(to_right,var(--line-color),transparent_1px)]
      [background-size:100%_var(--grid-height),var(--grid-width)_100%]
    "
         />

         {/* BOX Animations */}
         <ul className="absolute inset-0 h-full w-full overflow-hidden">
            <li className="absolute -top-[150px] left-[25%] h-20 w-20 list-none bg-white/20 animate-boxanimate"></li>

            <li className="absolute -top-[150px] left-[10%] h-5 w-5 list-none bg-white/20 animate-boxanimate [animation-delay:2s] [animation-duration:12s]"></li>

            <li className="absolute -top-[150px] left-[70%] h-5 w-5 list-none bg-white/20 animate-boxanimate [animation-delay:4s]"></li>

            <li className="absolute -top-[150px] left-[40%] h-[60px] w-[60px] list-none bg-white/20 animate-boxanimate [animation-duration:18s]"></li>

            <li className="absolute -top-[150px] left-[65%] h-5 w-5 list-none bg-white/20 animate-boxanimate"></li>

            <li className="absolute -top-[150px] left-[75%] h-[110px] w-[110px] list-none bg-white/20 animate-boxanimate [animation-delay:3s]"></li>

            <li className="absolute -top-[150px] left-[35%] h-[150px] w-[150px] list-none bg-white/20 animate-boxanimate [animation-delay:7s]"></li>

            <li className="absolute -top-[150px] left-[50%] h-[25px] w-[25px] list-none bg-white/20 animate-boxanimate [animation-delay:15s] [animation-duration:45s]"></li>

            <li className="absolute -top-[150px] left-[20%] h-[15px] w-[15px] list-none bg-white/20 animate-boxanimate [animation-delay:2s] [animation-duration:35s]"></li>

            <li className="absolute -top-[150px] left-[85%] h-[150px] w-[150px] list-none bg-white/20 animate-boxanimate [animation-duration:11s]"></li>
         </ul>

         {/* Animated Dots */}
         <div className="absolute max-w-[1800px] mx-auto inset-0 overflow-hidden pointer-events-none">
            {/* Small */}
            <div
               className="
    absolute
    inset-0

    [--columns:10]
    [--row-gap:120px]
    [--dot-size:1.2px]
    [--offset-x:10px]

    [background-image:radial-gradient(circle,rgba(255,255,255,0.25)_0_calc(var(--dot-size)-0.5px),transparent_var(--dot-size))]
    [background-size:calc(100%/var(--columns))_var(--row-gap)]
    [background-position:calc(((100%/var(--columns))/2))_calc(var(--row-gap)/2)]

      animate-dots-small
    "
            />

            {/* Medium */}
            <div
               className="
    absolute
    inset-0

    [--columns:10]
    [--row-gap:120px]
    [--dot-size:2px]
    [--offset-x:-45px]

    [background-image:radial-gradient(circle,rgba(255,255,255,0.25)_0_calc(var(--dot-size)-0.5px),transparent_var(--dot-size))]
    [background-size:calc(100%/var(--columns))_var(--row-gap)]
    [background-position:calc(((100%/var(--columns))/2))_calc(var(--row-gap)/2)]

      animate-dots-medium
    "
            />

            {/* Large */}
            <div
               className="
    absolute
    inset-0

    [--columns:10]
    [--row-gap:120px]
    [--dot-size:2.2px]
    [--offset-x:30px]

    [background-image:radial-gradient(circle,rgba(255,255,255,0.25)_0_calc(var(--dot-size)-0.5px),transparent_var(--dot-size))]
    [background-size:calc(100%/var(--columns))_var(--row-gap)]
    [background-position:calc(((100%/var(--columns))/2))_calc(var(--row-gap)/2)]

    animate-dots-large
    "
            />
         </div>

         {/* Content */}
         <div className="relative z-10 mx-auto flex max-w-7xl px-8 pt-16 gap-6">
            {/* Left Content */}
            <div className="w-1/2">
               <h2 className="font-space text-[42px] font-bold leading-12 text-white">
                  Accelerating Business Growth with Tailored IT Solutions
               </h2>

               <p className="mt-8 font-dosis text-lg text-white pe-3">
                  At Visualize IT Services, we're dedicated to propelling your
                  business into the future with strategic IT consulting, bespoke
                  software solutions, and robust infrastructure support. Our
                  mission is to tailor comprehensive IT solutions that
                  streamline operations, significantly enhance productivity, and
                  drive successful business growth. Leveraging our vast
                  expertise, we craft seamless IT systems designed to meet the
                  evolving demands of any industry or sector.
               </p>
            </div>

            {/* Right Image */}
            <div
               className="
    relative
    w-1/2
    before:content-['']
    before:absolute
    before:left-[-15px]
    before:bottom-[-30px]
    before:w-full
    before:h-full
    before:block
    before:-z-10
    before:rounded-[5px]
    before:bg-[url('/images/bg-service3.webp')]
    before:bg-[length:10px]
    before:bg-[position:0%_0%]
    before:bg-repeat

    
  ">
               <Image
                  src="/images/accelerating-business.webp"
                  alt="Business meeting"
                  width={750}
                  height={520}
                  className="rounded-lg object-cover brightness-[70%] shadow-[0px_20px_25px_-10px_rgba(0,0,0,0.8)]"
               />
            </div>
         </div>
      </section>
   );
}
