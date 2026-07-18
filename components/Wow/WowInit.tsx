"use client";

import { useEffect } from "react";
import WOW from "wow.js";

export default function WowInit() {
   useEffect(() => {
      new WOW({
         live: false,
      }).init();
   }, []);

   return null;
}
