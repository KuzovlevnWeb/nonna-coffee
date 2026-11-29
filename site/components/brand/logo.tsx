import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

/*
 * Логотип «Нонна», перерисованный с вывески. Все линии — stroke="currentColor",
 * цвет задаётся классом (по умолчанию text-coral). Исходники: /public/brand/*.svg
 */

const WORD = (
  <g strokeWidth={31}>
    <path d="M470 350 C468 420 471 500 474 568" />
    <path d="M586 346 C585 420 578 500 571 566" />
    <path d="M472 463 C508 459 548 457 584 459" />
    <ellipse cx={647} cy={521} rx={23} ry={24} />
    <path d="M722 486 C721 512 722 540 723 564" />
    <path d="M777 484 C778 512 778 540 779 564" />
    <path d="M724 526 C742 524 760 524 777 524" />
    <path d="M822 486 C821 512 822 540 823 564" />
    <path d="M878 484 C879 512 879 540 880 564" />
    <path d="M824 526 C842 524 860 524 878 524" />
    <path d="M984 500 C968 480 936 482 928 514 C920 548 944 568 966 560 C980 554 986 538 987 522" />
    <path d="M990 486 C988 516 988 546 1006 566" />
  </g>
);

const GRANNY = (
  <g strokeWidth={7}>
    <path d="M699.6 382.7 A28.9 28.9 0 0 1 683.7 338.8 A29.1 29.1 0 0 1 684.7 291.9 A28.9 28.9 0 0 1 702.5 248.8 A28.4 28.4 0 0 1 734.4 216 A27.9 27.9 0 0 1 775.7 198.3 A27.7 27.7 0 0 1 820.3 198.3 A27.9 27.9 0 0 1 861.6 216 A28.4 28.4 0 0 1 893.5 248.8 A28.9 28.9 0 0 1 911.3 291.9 A29.1 29.1 0 0 1 912.3 338.8 A28.9 28.9 0 0 1 896.4 382.7" />
    <path d="M708 352 C704 330 712 306 730 300 A20 20 0 0 1 760 290 A22 22 0 0 1 796 286 A22 22 0 0 1 832 292 A20 20 0 0 1 862 304 C878 314 886 332 884 352" />
    <path d="M744 262 c-6 -14 10 -24 20 -14 c8 8 -2 18 -9 12 M812 246 c4 -14 22 -12 22 2 c0 10 -12 12 -15 4 M778 268 c10 -6 24 2 20 14 M846 278 c10 2 14 14 6 20 M724 300 c-2 -12 8 -20 18 -16" />
    <path d="M706 360 C708 400 744 444 794 446 C832 447 856 418 862 384" />
    <path d="M716 328 C716 314 728 310 744 310 C760 310 768 316 768 328 C768 342 758 348 742 348 C726 348 716 342 716 328 Z M786 326 C786 312 798 308 816 308 C836 308 846 314 846 326 C846 340 834 348 816 348 C798 348 786 340 786 326 Z M768 324 C774 319 780 319 786 323 M716 326 L704 322 M846 324 L860 320" />
    <path d="M736 330 q6 -5 12 0 M808 328 q7 -5 14 0" />
    <path d="M776 334 C774 348 768 360 762 366 C768 370 776 369 782 364" />
    <path d="M750 386 C764 398 786 400 804 386" />
    <path d="M728 372 q6 4 12 2 M820 372 q6 2 12 -2" />
  </g>
);

const VARIANTS = {
  full: { box: "0 0 600 470", t: "translate(-440 -176)" },
  wordmark: { box: "0 0 576 262", t: "translate(-450 -326)" },
  mark: { box: "0 0 264 276", t: "translate(-666 -180)" },
} as const;

type LogoProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  variant?: keyof typeof VARIANTS;
  /** Подпись «семейная кофейня» в полном логотипе. */
  tagline?: boolean;
  title?: string;
};

export function Logo({ variant = "full", tagline = true, title = "Нонна — семейная кофейня", className, ...rest }: LogoProps) {
  const v = VARIANTS[variant];
  return (
    <svg
      viewBox={v.box}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      className={cn("text-coral", className)}
      {...rest}
    >
      {title && <title>{title}</title>}
      <g transform={v.t} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {variant !== "mark" && WORD}
        {variant !== "wordmark" && GRANNY}
        {variant === "full" && tagline && (
          <text
            x={733}
            y={628}
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize={25}
            letterSpacing={2.5}
            style={{ fontFamily: "var(--font-sans)" }}
          >
            семейная кофейня
          </text>
        )}
      </g>
    </svg>
  );
}
