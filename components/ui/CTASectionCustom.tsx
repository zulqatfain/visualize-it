type CTACustomProps = {
   title: React.ReactNode;
   description1: string;
   description2: string;
};

export default function CTASectionCustom({ title, description1, description2 }: CTACustomProps) {
   return (
      <section className="relative overflow-hidden bg-[#00A99D] bg-[url('/images/cta-grid.svg')] bg-cover bg-center">
         <div className={`wrapper mx-auto flex py-[100px] max-w-[1300px] flex-col justify-center px-1`}>
            <div className={`card bg-[#04383d] overflow-hidden w-full rounded-2xl flex z-5 text-center relative before:absolute before:left-0 before:top-0 before:h-full before:w-full before:bg-[url('/images/custom-cta.webp')] before:bg-cover before:bg-center before:opacity-40 before:content-['']`}>
               <div className={`p-10 relative z-10`}>
                  <h2 className="font-space mb-5 text-[42px] leading-13 font-bold capitalize text-white wow animate__animated animate__fadeInLeft" data-wow-delay="0.1s">
                     {title}
                  </h2>

                  <p className="font-dosis mb-4 text-lg text-white wow animate__animated animate__zoomIn" data-wow-delay="0.3s">
                     {description1}
                  </p>
                  <p className="font-dosis mb-7 text-lg text-white wow animate__animated animate__zoomIn" data-wow-delay="0.5s">
                     {description2}
                  </p>

                  <button className="group relative inline-flex items-center justify-center overflow-visible rounded-full bg-[linear-gradient(250deg,#29ABE2_0%,#00A99D_100%)] px-12 py-3 font-dosis text-base font-semibold text-white shadow-[0_10px_30px_rgba(0,169,157,.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,169,157,.45)] active:scale-95 wow animate__animated animate__fadeInUp" data-wow-delay="0.7s">
                     <span className="absolute rounded-full border-2 border-cyan-300/60 opacity-0 shadow-[0_0_30px_rgba(41,171,226,.45)] transition-opacity duration-300 group-hover:opacity-100" />

                     <span className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 animate-pulse-ring rounded-full border-2 border-cyan-300/40 group-hover:hidden" />

                     <span className="absolute left-2 right-2 top-[1px] h-[45%] rounded-full bg-white/12" />

                     <span className="relative z-10">Connect Now</span>
                  </button>
               </div>
            </div>
         </div>
      </section>
   );
}

// import Image from "next/image";

// export default function CTASection() {
//    return (
//       <section className="relative overflow-hidden bg-[#00A99D] bg-[url('/images/cta-grid.svg')] bg-cover bg-center">
//          <div className={`wrapper mx-auto flex py-[100px] max-w-[1300px] flex-col justify-center px-1`}>
//             <div className={`card bg-[#04383d] overflow-hidden w-full rounded-2xl flex z-5 text-center relative before:absolute before:left-0 before:top-0 before:h-full before:w-full before:bg-[url('/images/custom-cta.webp')] before:bg-cover before:bg-center before:opacity-40 before:content-['']`}>
//                <div className={`p-10 relative z-10`}>
//                   <h2 className="font-space mb-5 text-[42px] leading-13 font-bold capitalize text-white wow animate__animated animate__fadeInLeft" data-wow-delay="0.1s">
//                      Your Journey Forward With <span className="text-[#29abe2]">Visualize IT</span> Services
//                   </h2>

//                   <p className="font-dosis mb-4 text-lg text-white wow animate__animated animate__zoomIn" data-wow-delay="0.3s">
//                      Your expedition into the future is not a path you walk alone; Visualize IT Services is with you at each juncture, illuminating the way. Our alliance cherishes each victory and strategizes through every setback, focused on your enduring success.
//                   </p>
//                   <p className="font-dosis mb-7 text-lg text-white wow animate__animated animate__zoomIn" data-wow-delay="0.5s">
//                      We invite you to step forward with us into a realm of possibilities where your visions materialize into digital mastery. Contact Visualize IT Services today, and together, let's sculpt the landscape of your digital future.
//                   </p>

//                   <button className="group relative inline-flex items-center justify-center overflow-visible rounded-full bg-[linear-gradient(250deg,#29ABE2_0%,#00A99D_100%)] px-12 py-3 font-dosis text-base font-semibold text-white shadow-[0_10px_30px_rgba(0,169,157,.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,169,157,.45)] active:scale-95 wow animate__animated animate__fadeInUp" data-wow-delay="0.7s">
//                      <span className="absolute rounded-full border-2 border-cyan-300/60 opacity-0 shadow-[0_0_30px_rgba(41,171,226,.45)] transition-opacity duration-300 group-hover:opacity-100" />

//                      <span className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 animate-pulse-ring rounded-full border-2 border-cyan-300/40 group-hover:hidden" />

//                      <span className="absolute left-2 right-2 top-[1px] h-[45%] rounded-full bg-white/12" />

//                      <span className="relative z-10">Connect Now</span>
//                   </button>
//                </div>
//             </div>
//          </div>
//       </section>
//    );
// }
