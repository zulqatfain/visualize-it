import Image from "next/image";

export default function Section3Features() {
   return (
      <section
         className="features-section overflow-hidden py-[100px] relative min-h-[2436px] bg-[url('/images/about-us-bg.webp')] animate-bg-scroll-big bg-contain bg-repeat
bg-[position:0_0]">
         {/* BLUE OVERLAY */}
         <div className="absolute inset-0 bg-[linear-gradient(to_top_right,#04383d,#04383d,#2dbcdc)] opacity-90" />
         <div className="width-wrapper max-w-7xl px-8 mx-auto text-white z-10 relative">
            <div className="box1 mb-13 overflow-hidden">
               <h2 className="font-space text-[42px] font-bold text-white wow animate__animated animate__fadeInRight">Security and Resilience</h2>

               <p className="mt-3 font-dosis text-lg text-white wow animate__animated animate__fadeInRight">One of the most essential elements of our IT management is ensuring the security and resilience of all software and systems for our clients. We understand the massive importance of protecting your business and data, and we have the security expertise to ensure this, adapting quickly and effectively to counter new threats. It's incredible peace of mind that allows you to run your business safely, knowing that all IT risks are managed with the highest levels of security. Our risk management is detailed with precise forecasting and adjusted to ensure any vulnerabilities are eliminated. </p>
               <p className="pe-3 font-dosis text-lg text-white wow animate__animated animate__fadeInRight">Here is an overview of everything we can offer:</p>
            </div>

            <div className="box2 wow animate__animated animate__zoomIn card mb-13 text-white rounded-lg overflow-hidden min-h-[606px] bg-[linear-gradient(-235deg,rgba(0,169,157,1)_54%,rgba(0,169,157,0.7)_40%,rgba(50,50,50,0.1)_80%,rgba(50,50,50,0)_100%)] flex justify-between items-center p-[30px]">
               <div className="left w-3/5 pe-4.5">
                  <h3 className="font-space text-[28px] font-medium leading-8 text-white mb-1.5">IT Consulting</h3>
                  <p className="font-dosis text-lg mb-3 text-white">Our expert IT consultants are crucial to identifying your essential IT needs and providing a roadmap that aligns perfectly with your business's current position and goals. We deliver a bespoke strategy emphasizing critical success factors and practical steps for your unique business requirements.</p>
                  <ul className="list-disc m-4 mt-1 mb-3 pe-3 font-dosis text-lg">
                     <li>
                        <strong>Customized Roadmaps: </strong>Tailored to your business dynamics, focusing on critical success factors and actionable steps.
                     </li>
                     <li>
                        <strong>Growth-Oriented Solutions: </strong>Aimed at fostering growth through improved stakeholder communication and collaboration.
                     </li>
                     <li>
                        <strong>Adaptable Strategies: </strong>Our plans evolve with your needs, ensuring scalability and responsiveness to technological progress and business expansion.
                     </li>
                     <li>
                        <strong>Success Metrics: </strong>We pinpoint exact metrics for success, setting clear, actionable targets across your organization.
                     </li>
                  </ul>
                  <p className="font-dosis mb-4 text-lg text-white">Your tailored roadmap isn't just a plan—it's a scalable blueprint for future success, designed to adapt to technological advancements and your business's growth. Discover more about our IT Consulting services and how we can help you achieve your ambitions.</p>

                  <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(250deg,#04f7fc_1%,#04383d_80%)] px-12 py-3 font-dosis text-base font-semibold text-white shadow-[0_10px_30px_rgba(0,169,157,.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,169,157,.45)] active:scale-95">
                     <span className="absolute rounded-full  border-cyan-300/60 opacity-0 shadow-[0_0_30px_rgba(41,171,226,.45)] transition-opacity duration-300 group-hover:opacity-100" />

                     {/* <span className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan-300/40 group-hover:hidden" /> */}

                     <span className="absolute left-2 right-2 top-[0px] h-[42%] rounded-full bg-white/12" />

                     <span className="relative z-10">Read More</span>
                  </button>
               </div>
               <div className="right w-2/5">
                  <div className="image-wrapper">
                     <Image src="/images/it-consulting.webp" alt="consulting" width={494} height={308} className="rounded-lg object-cover" />
                  </div>
               </div>
            </div>

            <div className="box3 card wow animate__animated animate__zoomIn mb-13 text-white rounded-lg overflow-hidden min-h-[606px] bg-[linear-gradient(235deg,rgba(41,171,226,1)_54%,rgba(41,171,226,0.7)_40%,rgba(50,50,50,0.1)_80%,rgba(50,50,50,0)_100%)] flex justify-between items-center p-[30px] flex-row-reverse">
               <div className="left w-3/5 ps-5.5">
                  <h3 className="font-space text-[28px] font-medium text-whitemb-1.5 leading-8">Infrastructure Support: Where Innovation and Reliability Converge for Your Success</h3>
                  <p className="font-dosis text-lg mb-3 text-white">Our infrastructure support is the backbone of seamless business operations, ensuring your network runs flawlessly. Here's how we empower your business:</p>
                  <ul className="list-disc m-4 mt-1 mb-3 pe-3 font-dosis text-lg">
                     <li>
                        <strong>Error-Free Operational Network: </strong>Our team ensures your business functions smoothly and is free from disruptions.
                     </li>
                     <li>
                        <strong>Cutting-Edge Solutions: </strong>Stay ahead with the latest technological advancements integrated into your operations.
                     </li>
                     <li>
                        <strong>Collaborative Troubleshooting: </strong>We work closely with you to identify and resolve IT challenges, aligning solutions with your strategic objectives.
                     </li>
                     <li>
                        <strong>Strategic Recovery Plans: </strong>Our approach includes comprehensive recovery strategies for quick restoration and stability.
                     </li>
                     <li>
                        <strong>Continuous Refinement and Innovation: </strong>With a focus on ongoing improvement, we drive your business towards industry leadership.
                     </li>
                  </ul>
                  <p className="font-dosis mb-4 text-lg text-white">Discover how our infrastructure support services can elevate your operations to new heights of efficiency and innovation.</p>

                  <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(250deg,#29ABE2_0%,#00A99D_100%)] px-12 py-3 font-dosis text-base font-semibold text-white shadow-[0_10px_30px_rgba(0,169,157,.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,169,157,.45)] active:scale-95">
                     <span className="absolute rounded-full  border-cyan-300/60 opacity-0 shadow-[0_0_30px_rgba(41,171,226,.45)] transition-opacity duration-300 group-hover:opacity-100" />

                     {/* <span className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan-300/40 group-hover:hidden" /> */}

                     <span className="absolute left-2 right-2 top-[0px] h-[42%] rounded-full bg-white/12" />

                     <span className="relative z-10">Read More</span>
                  </button>
               </div>
               <div className="right w-2/5">
                  <div className="image-wrapper">
                     <Image src="/images/infrastructure-support.webp" alt="infrastructure support" width={494} height={308} className="rounded-lg object-cover" />
                  </div>
               </div>
            </div>

            <div className="box4 card wow animate__animated animate__zoomIn mb-13 text-white rounded-lg overflow-hidden min-h-[606px] bg-[linear-gradient(-235deg,rgba(0,169,157,1)_54%,rgba(0,169,157,0.7)_40%,rgba(50,50,50,0.1)_80%,rgba(50,50,50,0)_100%)] flex justify-between items-center p-[30px]">
               <div className="left w-3/5 pe-4.5">
                  <h3 className="font-space text-[28px] font-medium leading-8 text-white mb-1.5">Software Development: Tailoring Success in Your Industry</h3>
                  <p className="font-dosis text-lg mb-3 text-white">Visualize IT Services excels in software development, providing a competitive edge with bespoke solutions. Here's what sets us apart:</p>
                  <ul className="list-disc m-4 mt-1 mb-3 pe-3 font-dosis text-lg">
                     <li>
                        <strong>Custom Road Mapping & IT Management: </strong>
                        Aligning our development process with your business's specific challenges and objectives.
                     </li>
                     <li>
                        <strong>Expert Development Team: </strong>
                        Our skilled developers craft bespoke software tailored to your unique needs, helping your business stand out.
                     </li>
                     <li>
                        <strong>Cross-Platform Solutions: </strong>
                        Enhancing your market presence with applications that operate seamlessly across multiple platforms.
                     </li>
                     <li>
                        <strong>High-Performance Focus: </strong>
                        We prioritize software performance and ROI, turning every solution into a strategic asset that supports your roadmap and long-term vision.
                     </li>
                     <li>
                        <strong>Agile Methodologies: </strong>
                        Our agile development approach minimizes time-to-market, rapidly delivering custom solutions that move your business forward.
                     </li>
                  </ul>
                  <p className="font-dosis mb-4 text-lg text-white">Discover how our software development services can optimize and future-proof your business, driving measurable success.</p>

                  <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(250deg,#04f7fc_1%,#04383d_80%)] px-12 py-3 font-dosis text-base font-semibold text-white shadow-[0_10px_30px_rgba(0,169,157,.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,169,157,.45)] active:scale-95 ">
                     <span className="absolute rounded-full  border-cyan-300/60 opacity-0 shadow-[0_0_30px_rgba(41,171,226,.45)] transition-opacity duration-300 group-hover:opacity-100" />

                     {/* <span className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan-300/40 group-hover:hidden" /> */}

                     <span className="absolute left-2 right-2 top-[0px] h-[42%] rounded-full bg-white/12" />

                     <span className="relative z-10">Read More</span>
                  </button>
               </div>
               <div className="right w-2/5">
                  <div className="image-wrapper">
                     <Image src="/images/software-development.webp" alt="software-development" width={494} height={308} className="rounded-lg object-cover" />
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
