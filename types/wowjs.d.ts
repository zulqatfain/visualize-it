declare module "wow.js" {
   export default class WOW {
      constructor(config?: { boxClass?: string; animateClass?: string; offset?: number; mobile?: boolean; live?: boolean; callback?: (box: HTMLElement) => void; scrollContainer?: HTMLElement | null; resetAnimation?: boolean });

      init(): void;
      sync(): void;
   }
}
