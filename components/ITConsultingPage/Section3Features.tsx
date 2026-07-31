import React from "react";

export default function Section3Features() {
   return (
      <section
         className="bg-[url('/images/section-bg.webp')] bg-top-center bg-contain py-[100px] overflow-hidden
      relative before:content-[''] before:absolute before:inset-0 before:bg-[#29abe2] before:bg-[url('/images/bg-shape1.svg')] before:bg-cover before:bg-left-top before:opacity-20">
         <div className="width-wrapper max-w-7xl px-8 mx-auto z-10 relative">
            <div className="cards-wrapper grid grid-cols-2 gap-x-6 text-white">
               {/* LEFT */}
               <div className="left space-y-23">
                  <div className="bg-[#04383D] rounded-md border-[#00a99d] border-[7px] py-[20px] px-[15px]  wow animate__animated animate__fadeInLeft" data-wow-delay="0.2s">
                     <h3 className="font-space text-[28px] mb-2 leading-8.5 font-medium">
                        <span className="text-[#00a99d]">Your Comprehensive IT Roadmap: </span>A Blueprint for Digital Mastery
                     </h3>
                     <p className="mb-4 font-dosis text-lg">The journey with Visualize IT Services transcends traditional boundaries, offering you a transparent, multifaceted road-mapping system. This strategic plan, meticulously crafted and unique to your business, serves as your north star, guiding each step of your IT venture.</p>
                     <p className="mb-4 font-dosis text-lg">
                        <strong>Adaptive Planning: </strong>We understand the volatile nature of technology and markets. Your customized roadmap is fluid, designed to adapt and evolve, ensuring you're not just reacting to the industry's shifts but leveraging them for competitive advantage.
                     </p>
                     <p className="mb-3 font-dosis text-lg">
                        <strong>Sustainable Strategies: </strong>Our foresight involves preparing you for tomorrow's digital trends, embedding resilience and innovation into the core of your IT strategy, and ensuring longevity and relevance.
                     </p>
                  </div>

                  <div className="bg-[#04383D] rounded-md border-[#29ABE2] border-[7px] py-[20px] px-[15px]  wow animate__animated animate__fadeInUp" data-wow-delay="0.2s">
                     <h3 className="font-space text-[28px] mb-2 leading-8.5 font-medium">
                        <span className="text-[#00a99d]">Bridging Gaps: </span>Enhance Stakeholder Communication and Collaboration
                     </h3>
                     <p className="mb-4 font-dosis text-lg">Our approach redefines your communication paradigms, internally and externally. By leveraging advanced IT solutions, we enhance connectivity, ensuring seamless, efficient, and productive interactions across all echelons of your business ecosystem.</p>
                     <p className="mb-4 font-dosis text-lg">
                        <strong>Revolutionizing Interactions: </strong>Experience heightened team synergy and stakeholder engagement through our integrated communication systems, fostering a collaborative culture.
                     </p>
                     <p className="mb-3 font-dosis text-lg">
                        <strong>Clarity and Transparency: </strong>Eliminate ambiguity with our streamlined reporting mechanisms, ensuring everyone is attuned to the milestones and triumphs of your IT journey.
                     </p>
                  </div>
               </div>

               {/* RIGHT */}
               <div className="right space-y-23 pt-17">
                  <div className="bg-[#04383D] rounded-md border-[#00a99d] border-[7px] py-[20px] px-[15px]  wow animate__animated animate__fadeInRight" data-wow-delay="0.5s">
                     <h3 className="font-space text-[28px] mb-2 leading-8.5 font-medium">
                        <span className="text-[#00a99d]">From Insights to Impact: </span>Making Informed, Strategic Decisions
                     </h3>
                     <p className="mb-4 font-dosis text-lg">At Visualize IT Services, we translate intricate data and technological insights into your power to make informed decisions. Our strategic guidance empowers your leadership, instilling confidence in your IT investments and initiatives.</p>
                     <p className="mb-4 font-dosis text-lg">
                        <strong>Concrete Metrics, Real Results: </strong>Beyond theoretical projections, we establish clear, quantifiable metrics for success, fostering a culture of accountability and continuous improvement.
                     </p>
                     <p className="mb-3 font-dosis text-lg">
                        <strong>Investing with Confidence: </strong>Navigate the complexities of IT investments with our seasoned guidance, ensuring each decision contributes to your strategic objectives and bottom-line growth.
                     </p>
                  </div>

                  <div className="bg-[#04383D] h-[446px] rounded-md border-[#29ABE2] border-[7px] py-[20px] px-[15px]  wow animate__animated animate__fadeInUp" data-wow-delay="0.5s">
                     <h3 className="font-space text-[28px] mb-2 leading-8.5">
                        <span className="text-[#00a99d]">Scalability: </span>The Cornerstone of Your IT Infrastructure
                     </h3>
                     <p className="mb-4 font-dosis text-lg">Visualize IT Services is dedicated to building a robust, scalable IT foundation for your business. Our solutions are not rigid but are imbued with flexibility, growing in sync with your ambitions and ready to embrace and integrate new advancements.</p>
                     <p className="mb-4 font-dosis text-lg">
                        <strong>Elastic Infrastructure Design: </strong>Our systems are conceived with an expandable framework, capable of scaling your business, ensuring you are equipped for growth and never outgrow your IT infrastructure.
                     </p>
                     <p className="mb-3 font-dosis text-lg">
                        <strong>Responsive to Market Dynamics: </strong>Agility is woven into our strategy, preparing your business to respond astutely to market opportunities or shifts, ensuring resilience amidst business cycles.
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
