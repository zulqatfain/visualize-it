"use client";

import Image from "next/image";
import TestCaptcha from "@/components/ConnectPage/TestCaptcha";

export default function Section2Form() {
   return (
      <section className="bg-[#00A99D] overflow-hidden py-[100]">
         <div className="max-w-7xl px-8 mx-auto">
            <div className="container bg-[#04383D] rounded-md p-[45_30] text-white">
               <h2 className="font-space text-[42px] leading-13 mb-1 font-bold wow animate__animated animate__zoomIn capitalize" data-wow-delay="0.1s">
                  Get in touch with us
               </h2>
               <p className="mb-4 font-dosis text-lg wow animate__animated animate__zoomIn" data-wow-delay="0.3s">
                  Reach out through our contact form today to discover how our tailored IT solutions can transform your business. Whether you're interested in a specific service or seeking expert advice on the best options for your needs, our team is ready to guide you. Let's connect and explore the possibilities together. Your business's next big step begins here!
               </p>

               <div className="container flex gap-6 mt-10">
                  {/* LEFT FORM */}
                  <div className="w-1/2">
                     <form action="https://formsubmit.co/zulqatfain@gmail.com" method="POST" className="space-y-7">
                        <div>
                           <input
                              type="text"
                              name="name"
                              id="name"
                              className="bg-[#d5fefd] font-dosis tracking-tighter text-black p-[14] w-full rounded-sm
                           focus:outline-none"
                              placeholder="Name"
                              required
                           />
                        </div>

                        <div>
                           <input
                              type="email"
                              name="email"
                              id="email"
                              className="bg-[#d5fefd] font-dosis tracking-tighter text-black p-[14] w-full rounded-sm
                           focus:outline-none"
                              placeholder="Email"
                              required
                           />
                        </div>

                        <div>
                           <input
                              type="text"
                              name="subject"
                              id="subject"
                              className="bg-[#d5fefd] font-dosis tracking-tighter text-black p-[14] w-full rounded-sm
                           focus:outline-none"
                              placeholder="Subject"
                              required
                           />
                        </div>
                        <div className="sm:col-span-2">
                           <textarea
                              name="message"
                              id="message"
                              className="bg-[#d5fefd] font-dosis h-[110px] leading-[1.4] tracking-tighter text-black p-[14] w-full rounded-sm
                           focus:outline-none"
                              placeholder="Message"
                              required></textarea>
                        </div>
                        <input type="hidden" name="_next" value="http://localhost:3000/connect" />

                        <input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

                        <input type="hidden" name="_subject" value="Visualize It Services - Contact Form" />

                        <TestCaptcha />

                        <button type="submit" className="group wow animate__animated animate__fadeInUp relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(250deg,#29ABE2_0%,#00A99D_100%)] px-12 py-3 font-dosis text-base font-semibold text-white shadow-[0_10px_30px_rgba(0,169,157,.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,169,157,.45)] active:scale-95">
                           <span className="absolute rounded-full  border-cyan-300/60 opacity-0 shadow-[0_0_30px_rgba(41,171,226,.45)] transition-opacity duration-300 group-hover:opacity-100" />

                           <span className="absolute left-2 right-2 top-[0px] h-[42%] rounded-full bg-white/12" />

                           <span className="relative z-10">Send Message</span>
                        </button>
                     </form>
                  </div>

                  {/* RIGHT IMAGE */}
                  <div className="w-1/2 flex">
                     <div className="image-wrapper relative w-[600] h-[400] border-2 border-white  wow animate__animated animate__fadeInRight" data-wow-delay="0.5s">
                        <Image src="/images/contact-form.webp" alt="contact form" fill className="object-cover object-center" />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
