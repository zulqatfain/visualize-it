import type { ReactNode } from "react";

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer/Footer";

export default function MarketingLayout({ children }: { children: ReactNode }) {
   return (
      <>
         <Navbar />

         <main className="flex-1">{children}</main>

         <Footer />
      </>
   );
}
