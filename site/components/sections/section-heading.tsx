import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  eyebrow: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

/** Рукописный «надзаголовок» + крупный заголовок капсом — единый для всех секций. */
export function SectionHeading({ id, eyebrow, children, className, tone = "light" }: Props) {
  return (
    <div className={className}>
      <p className={cn("text-hand text-[26px] leading-none md:text-[30px]", tone === "light" ? "text-olive" : "text-butter")}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "mt-3 text-[clamp(2.1rem,5vw,4rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-balance uppercase",
          tone === "light" ? "text-ink" : "text-cream-light",
        )}
      >
        {children}
      </h2>
    </div>
  );
}
