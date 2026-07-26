import Image from "next/image";

export default function EmpowerBusinessSection() {
   return (
      <section
         className="bg-[#12ABB3] py-[100px] overflow-hidden relative
    before:content-['']
    before:absolute
    before:inset-0
    before:z-0
    before:block
    before:bg-[url('/images/boxs-bg.webp')]
    before:bg-[length:11px]
    before:opacity-40">
         {/* bg-[url('/images/banner-bg3.webp')] */}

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

         <div className="width-wrapper max-w-7xl px-8 mx-auto">
            {/* TOP CONTENT */}
            <div className="">
               <h2 className="font-space text-[42px] leading-12 text-white capitalize font-bold  wow animate__animated animate__zoomIn">empower your business with visualize it services' expert consulting</h2>
            </div>
            {/* L-R CONTENT */}
            <div className="relative z-10 flex gap-6 pt-6 text-white">
               {/* Left Content */}
               <div className="w-6/12">
                  <p className="mb-4 font-dosis text-lg wow animate__animated animate__zoomIn">Navigating the intricate realm of IT necessitates a blend of insightful and forward-thinking strategies. At Visualize IT Services, we're not just consultants but your strategic partners in carving a path through the digital wilderness, transforming challenges into stepping stones towards innovation and operational excellence.</p>
                  <div className="image-wrapper w-full h-[425px] relative  wow animate__animated animate__fadeInLeft">
                     <Image src="/images/it-services-and-expert-consulting.webp" alt="it-services-and-expert-consulting" fill className="object-cover object-right" />
                  </div>
               </div>

               {/* Right Content */}
               <div className="w-6/12">
                  <div className="text">
                     <h3 className="font-space text-[28px] mb-2 leading-8.5 font-medium wow animate__animated animate__zoomIn">Embarking on Your Unique Journey: Collaborative, Personalized, Strategic</h3>
                     <p className="mb-4 font-dosis text-lg wow animate__animated animate__zoomIn">Our journey begins with a deep dive into the heart of your business. We believe in a partnership that recognizes the uniqueness of your challenges, aspirations, and vision for the future. This philosophy is the cornerstone of our consulting ethos, shaping a tailored strategy that resonates with your specific industry dynamics and corporate ambitions.</p>
                  </div>
                  <div className="cards-wrapper flex flex-1 gap-4 items-start">
                     <div className="card bg-[#04383d] py-[30px] px-[15px] rounded-sm wow animate__animated animate__fadeInRight" data-wow-delay="0.2s">
                        <h4 className="font-dosis font-bold text-lg">In-depth Analysis</h4>
                        <p className="font-dosis text-lg">Our experts thoroughly examine your existing IT infrastructure, identifying latent potential and areas necessitating enhancement.</p>
                     </div>
                     <div className="card bg-[#04383d] py-[30px] px-[15px] rounded-sm mt-11 wow animate__animated animate__fadeInRight" data-wow-delay="0.5s">
                        <h4 className="font-dosis font-bold text-lg">Goal Alignment</h4>
                        <p className="font-dosis text-lg">We synchronize our IT strategy with your business goals, creating a harmonious trajectory aimed at growth and sustainable success.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
