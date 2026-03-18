declare module "gsap-trial/SplitText" {
  export class SplitText {
    constructor(
      target: string | Element | Array<string | Element>,
      vars?: Record<string, unknown>
    );
    chars: Element[];
    words: Element[];
    lines: Element[];
    revert(): void;
  }
}

declare module "gsap-trial/ScrollSmoother" {
  export class ScrollSmoother {
    static create(vars: Record<string, unknown>): ScrollSmoother;
    static refresh(reset?: boolean): void;
    scrollTop(value?: number): number;
    scrollTo(
      target: string | number | Element,
      smooth?: boolean,
      position?: string
    ): void;
    paused(value?: boolean): boolean;
  }
}

