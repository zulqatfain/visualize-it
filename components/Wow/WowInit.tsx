"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function WowInit() {
   const pathname = usePathname();

   useEffect(() => {
      let wow: any;

      const initWow = async () => {
         const { default: WOW } = await import("wow.js");

         wow = new WOW({
            live: false,
         });

         wow.init();
      };

      initWow();

      return () => {
         wow?.sync?.();
      };
   }, [pathname]);

   return null;
}
