import { FaArrowRightLong } from "react-icons/fa6";

type Props = {
   title: string;
   description: string;
   icon: string;
   href: string;
};

export default function ServiceCard({ title, description, icon, href }: Props) {
   return (
      <article
         className="
        relative
        px-5
        pt-12
        pb-8
        text-center
        shadow-xl

        rounded-md
        group
        

        bg-[linear-gradient(to_left_bottom,_#dee4f3,_#e7eaf6,_#f0f1f9,_#f8f8fc,_#fff)]

        flex flex-col h-full justify-between

        hover:bg-[linear-gradient(to_left_bottom,_#083b42,_#083b42)]
      "
         style={{
            clipPath: "polygon(0 5%,100% 0,100% 95%,0 100%)",
         }}>
         <div className="">
            <div
               className="mx-auto mb-3 flex h-30 w-30 items-center justify-center rounded-[100%] border-2 border-[#00a99d] bg-white       transition-all
      duration-500
    group-hover:border-white
    group-hover:rounded-md
    group-hover:p-2.5
    group-hover:scale-98">
               <img
                  src={icon}
                  alt={title}
                  className="h-20 w-20 object-contain"
               />
            </div>

            <h3
               className="mb-1 font-space text-2xl font-medium text-black
                  transition-colors duration-10
      group-hover:text-white">
               {title}
            </h3>

            <p
               className="mb-3 font-dosis text-lg
                  transition-colors duration-10
      group-hover:text-white">
               {description}
            </p>
         </div>

         <div className="text-left">
            <a
               href={href}
               className="group inline-flex items-center gap-2 font-dosis text-lg font-medium text-[#00a99d] transition-all duration-300 group-hover:text-white justify-center">
               Read More
               <FaArrowRightLong className="text-md translate-y-[1.7px]" />
            </a>
         </div>
      </article>
   );
}
