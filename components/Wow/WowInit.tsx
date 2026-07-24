"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import WOW from "wow.js";

export default function WowInit() {
   const pathname = usePathname();

   useEffect(() => {
      console.log("WOW INIT", pathname);

      const wow = new WOW({
         live: false,
      });

      wow.init();

      return () => {
         console.log("WOW CLEANUP", pathname);
      };
   }, [pathname]);

   return null;
}
