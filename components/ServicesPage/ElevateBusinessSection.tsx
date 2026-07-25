import Image from "next/image";

export default function ElevateBusinessSection() {
   return (
      <section className="bg-[#29abe2] min-h-[1124px] bg-[url('/images/banner-bg3.webp')] bg-cover bg-left relative py-[100px] overflow-hidden">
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
            <div
               className="card min-h-[260px] bg-[#04383D] rounded-2xl z-1 relative bg-no-repeat overflow-hidden wow animate__animated animate__fadeInDown"
               style={{
                  backgroundImage: `
      url('/images/bg-service3.webp'),
      url('/images/bg-service1.webp'),
      url('/images/bg-service2.webp')
    `,
                  backgroundPosition: "bottom 18px right 18px, bottom left, top right 230px",
                  backgroundSize: "70px, 300px, 190px",
               }}>
               {/* BLUE OVERLAY */}
               <div className="absolute inset-0 bg-[#04383d] opacity-70" />
               <div className="content relative z-5">
                  <h2 className="font-space text-[42px] leading-12 text-white capitalize py-[80px] px-[30px] font-bold">transform and grow your business: ambitiously, securely, and with resilience</h2>
               </div>
            </div>

            {/* CONTENT */}
            <div className="relative z-10 flex gap-6 pt-16 text-white">
               {/* Left Content */}
               <div className="w-7/12 pr-3">
                  <h2 className="font-space text-[42px] leading-12 font-bold wow animate__animated animate__zoomIn capitalize">Elevate Your Business With Targeted Support</h2>

                  <h3 className="mt-5 font-dosis text-2xl font-medium wow animate__animated animate__zoomIn">Empowering Leadership through Tailored IT Solutions</h3>
                  <p className="mt-1 mb-3 pe-3 font-dosis text-lg wow animate__animated animate__zoomIn">Our IT services don't just add to your business – they transform entirely the ease and ability of your operations, increasing the growth potential. Plus, with the scalability of our services, we can adapt to your changing needs. We recognize that the requirements and budget of a small start-up in its early days may be very different a few years down the line.</p>

                  <p className="mt-1 mb-3 pe-3 font-dosis text-lg wow animate__animated animate__zoomIn">We offer highly targeted support on specific short-term projects, from IT implementation to project execution, maximizing impact in every area of project management. Equally, we can dynamically manage long-term, multi-team IT needs, augmenting with the latest tech and innovations designed exclusively for your business. We listen to what you need, advise on addressing problems, and offer exceptional performance across IT services. An example of some of the diverse ways we can work with our clients include:</p>

                  <ul className="list-disc list-inside mt-1 mb-5 pe-3 font-dosis text-lg wow animate__animated animate__zoomIn">
                     <li>Identifying problems and creating solutions</li>
                     <li>Project management with IT solutions</li>
                     <li>Management of company-wide IT systems and services</li>
                     <li>Strengthening security and reducing risk at every level</li>
                     <li>Developing bespoke innovations for your business</li>
                  </ul>
               </div>

               {/* Right Image */}
               <div className="w-5/12 right relative">
                  <div className="div-wrapper wow animate__animated animate__slideInRight">
                     {/* dotted-bg */}
                     <div className="dotted-bg absolute top-[55px] left-[-25px] -z-10 h-[600px] w-[526px] bg-[url('/images/bg-service3.webp')] bg-[length:10px] bg-[position:0%_0%] bg-repeat" />
                     {/* image */}
                     <div className="image-wrapper w-[526px] h-[600px] rounded-lg relative">
                        <Image src="/images/our-services1.webp" alt="Business meeting" fill className="rounded-lg object-cover object-right" />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
