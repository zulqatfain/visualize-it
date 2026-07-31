import { FaCheck } from "react-icons/fa";

type Props = {
   title: string;
   description: string;
};

export default function Feature({ title, description }: Props) {
   return (
      <div>
         <div className="mb-1 flex items-center gap-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#00a99d]/10">
               <FaCheck className="text-[#00a99d]" />
            </div>

            <h3 className="font-space text-2xl font-semibold text-[#1e2432]">
               {title}
            </h3>
         </div>

         <p className="pl-12 font-dosis text-lg leading-relaxed text-gray-700">
            {description}
         </p>
      </div>
   );
}
