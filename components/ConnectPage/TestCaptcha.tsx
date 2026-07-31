"use client";

import SliderCaptcha from "rc-slider-captcha";
import { useRef } from "react";
import type { ActionType, VerifyParam } from "rc-slider-captcha";

export default function TestCaptcha() {
   const actionRef = useRef<ActionType | undefined>(undefined);

   return (
      <SliderCaptcha
         actionRef={actionRef}
         request={async () => {
            return {
               bgUrl: "/captcha/background.jpg",
               puzzleUrl: "/captcha/puzzle.jng",
            };
         }}
         onVerify={async (data: VerifyParam) => {
            console.log(data);

            // Always succeed for now
            return Promise.resolve();
         }}
      />
   );
}
