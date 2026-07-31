export default function Footer() {
   return (
      <footer className="bg-[#04383D] h-[75px] flex items-center justify-center">
         <div className="wrapper max-w-[1300px] w-full h-[50px] flex items-center justify-between">
            <p className="font-dosis text-white text-lg">© 2026 Visualize IT Services | All Rights Reserved</p>
            <div className="footerlinks flex gap-5">
               <a href="" className="font-dosis text-white text-lg hover:text-[#29abe2]">
                  Terms & Conditions
               </a>
               <a href="" className="font-dosis text-white text-lg hover:text-[#29abe2]">
                  Privacy Policy
               </a>
               <a href="" className="font-dosis text-white text-lg hover:text-[#29abe2]">
                  Cookie Policy
               </a>
            </div>
         </div>
      </footer>
   );
}
