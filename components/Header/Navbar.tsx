"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/data/navbar/Navbar";
import { usePathname } from "next/navigation";

export default function Navbar() {
   const [isOpen, setIsOpen] = useState(false);
   // To disable Scroll:
   // useEffect(() => {
   //    document.body.style.overflow = isOpen ? "hidden" : "";
   // }, [isOpen]);

   const pathname = usePathname();

   // useEffect(() => {
   //    setIsOpen(false);
   // }, [pathname]);

   const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
   const activeIndex = navItems.findIndex((item) => item.href === pathname);
   const displayedIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;

   const [isScrolled, setIsScrolled] = useState(false);

   useEffect(() => {
      const handleScroll = () => {
         setIsScrolled(window.scrollY > 80); // trigger after 80px
      };

      handleScroll(); // check on first render

      window.addEventListener("scroll", handleScroll);

      return () => window.removeEventListener("scroll", handleScroll);
   }, []);

   return (
      <>
         <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-500
   ${isScrolled ? "bg-[#04383D] py-3.5 border-b border-white" : "bg-transparent border-[#04383d00] py-5"}`}>
            <div className="header-top mx-auto flex max-w-7xl items-center justify-between px-8">
               {/* Header Logo */}
               <Link href="/" className={`transition-all duration-300 ${isOpen ? "invisible" : "visible"} ${isScrolled ? "w-[170px]" : "w-[220px]"}`}>
                  <Image src="/images/logo.png" alt="Visualize IT" width={220} height={60} priority className="h-auto w-full" />
               </Link>

               {/* Hamburger */}
               <div className={`h-[22px] relative z-[51] cursor-pointer transition-[width] duration-500 ease-in-out ${isOpen ? "w-[36px]" : "w-[108px]"}`} onClick={() => setIsOpen(!isOpen)} aria-label="Open menu">
                  <div className={`h-[2px] w-full my-[6px] bg-white transition-transform duration-500 ease-in-out [transform-style:preserve-3d] ${isOpen ? "[transform:translate3d(0px,3.5px,0px)_scale3d(1,1,1)_rotateX(0deg)_rotateY(0deg)_rotateZ(45deg)_skew(0deg,0deg)]" : "[transform:translate3d(0px,0px,0px)_scale3d(1,1,1)_rotateX(0deg)_rotateY(0deg)_rotateZ(0deg)_skew(0deg,0deg)]"}`} />
                  <div className={`h-[2px] w-full my-[6px] bg-white transition-transform duration-500 ease-in-out [transform-style:preserve-3d] ${isOpen ? "[transform:translate3d(0px,-3.5px,0px)_scale3d(1,1,1)_rotateX(0deg)_rotateY(0deg)_rotateZ(-45deg)_skew(0deg,0deg)]" : "[transform:translate3d(0px,0px,0px)_scale3d(1,1,1)_rotateX(0deg)_rotateY(0deg)_rotateZ(0deg)_skew(0deg,0deg)]"}`} />
               </div>
            </div>

            <div className={`menu-section bg-[#04383D] flex flex-col items-center w-full overflow-hidden fixed inset-0 transition-[height] duration-600 ease-out px-[15px] ${isOpen ? "h-full" : "h-0"}`}>
               <div className="menu-section-top max-w-7xl w-full px-8 py-4">
                  {/* Nav Logo */}
                  <div className={`z-[51] transition-transform w-[200] duration-[600ms] delay-[100ms] ${isOpen ? "translate-y-0" : "-translate-y-[200px]"}`}>
                     <Link href="/" onClick={() => setIsOpen(false)}>
                        <Image src="/images/logo.png" alt="Visualize IT" width={200} height={60} priority />
                     </Link>
                  </div>
               </div>

               <div className={`nav-links w-full flex h-[calc(100%_-_110px)] mt-1 duration-[1000ms] ease-in-out transition-opacity relative ${isOpen ? "opacity-100" : "opacity-0"}`}>
                  {/* RIGHT LEFT BORDER LINES */}
                  <div className="nav-link-borders absolute top-2 bottom-2 left-0 right-0 flex ">
                     <div className="nav-link-line border-white border-x w-1/7" />
                     {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="nav-link-line border-white border-r w-1/7" />
                     ))}
                  </div>

                  {/* Sliding/Hover/Active BG */}
                  <div
                     className="nav-link-bg absolute top-0 left-0 w-1/7 h-full rounded-md bg-[#29ABE2] opacity-100 transition ease-[cubic-bezier(0.22,1,0.36,1)] duration-[1000ms]"
                     style={{
                        transform: `translateX(${displayedIndex * 100}%) scaleX(1.015)`,
                     }}
                  />

                  {/* Anchors */}
                  {navItems.map((item, index) => {
                     const isActive = index === activeIndex;
                     const isHovered = index === hoveredIndex;
                     const showDescription = hoveredIndex === null ? isActive : isHovered;

                     return (
                        <Link key={item.number} href={item.href} onClick={() => setIsOpen(false)} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)} className="menu-link relative z-20 pt-8 pb-2 overflow-hidden w-1/7 px-4">
                           <div className="nav-link-inner flex h-full flex-col justify-between">
                              <div className="nav-link-top">
                                 <span className="text-8xl font-bold leading-none text-white">{item.number}</span>

                                 <h3 className="mt-8 text-xl text-white">{item.title}</h3>
                              </div>

                              <div className="nav-link-bottom">
                                 <p className={`max-w-[180px] mt-auto text-white/90 transition-all pt-6 duration-800 ease-out ${showDescription ? "translate-y-[-24px] opacity-100" : "translate-y-0 opacity-0"}`}>{item.description}</p>
                              </div>
                           </div>
                        </Link>
                     );
                  })}
               </div>
            </div>
         </header>
      </>
   );
}
