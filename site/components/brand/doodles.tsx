import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

/*
 * Линейные иллюстрации в духе вывески: один цвет (currentColor), круглые концы линий.
 * Все в сетке 64×64. Цвет по умолчанию — коралловый с вывески.
 */

type DoodleProps = SVGProps<SVGSVGElement> & { title?: string };

function Base({ title, className, children, strokeWidth = 2.4, ...rest }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn("text-coral", className)}
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Чашка эспрессо на блюдце с паром */
export function CupDoodle(p: DoodleProps) {
  return (
    <Base {...p}>
      <path d="M15 29h28v5c0 9-6.5 15-14 15s-14-6-14-15z" />
      <path d="M43 32c6 0 8.5 2.6 8.5 5.6S48.6 43 42 43" />
      <path d="M8 51.5c9 4.5 33 4.5 42 0" />
      <path d="M24 23c-3-3.5 3-5.5 0-10M31.5 23c-3-3.5 3-5.5 0-10M39 23c-3-3.5 3-5.5 0-10" />
    </Base>
  );
}

/** Круассан */
export function CroissantDoodle(p: DoodleProps) {
  return (
    <Base {...p}>
      <path d="M7 40c1-12 12-21 25-21s24 9 25 21c-3.5 3-8.5 2.5-11-1-4 4-24 4-28 0-2.5 3.5-7.5 4-11 1z" />
      <path d="M22 22.5c2 6 2 12-1.5 17.5M32 19.5v20.5M42 22.5c-2 6-2 12 1.5 17.5" />
    </Base>
  );
}

/** Кусок пиццы */
export function PizzaDoodle(p: DoodleProps) {
  return (
    <Base {...p}>
      <path d="M9 15c15-7 31-7 46 0L32 57z" />
      <path d="M12 21c13-6 27-6 40 0" />
      <circle cx={25} cy={28} r={3.6} />
      <circle cx={38.5} cy={29.5} r={3.6} />
      <circle cx={31.5} cy={41} r={3.2} />
    </Base>
  );
}

/** Гейзерная кофеварка (мока) */
export function MokaDoodle(p: DoodleProps) {
  return (
    <Base {...p}>
      <path d="M30 7.5h4M22 12h20l3 4-3 16H22l-3-16z" />
      <path d="M22 32l-4 21h28l-4-21" />
      <path d="M45 16c6.5 2 7.5 11 2 15" />
      <path d="M19.5 15.5L13 12" />
      <path d="M24 42h16" />
    </Base>
  );
}

/** Тарталетка с ягодой */
export function TartDoodle(p: DoodleProps) {
  return (
    <Base {...p}>
      <path d="M9 35h46l-6 14H15z" />
      <path d="M17 37.5l1.5 9M24.5 37.5l.8 9M32 37.5v9M39.5 37.5l-.8 9M47 37.5l-1.5 9" />
      <path d="M13 35c0-8 8.5-12.5 19-12.5S51 27 51 35" />
      <circle cx={32} cy={18} r={4} />
      <path d="M32 14c1-3 3-4.5 6-5" />
    </Base>
  );
}

/** Панини на гриле */
export function PaniniDoodle(p: DoodleProps) {
  return (
    <Base {...p}>
      <path d="M8 27c0-6 7-9 24-9s24 3 24 9l-2 3H10z" />
      <path d="M9 34.5c4 2.5 7 2.5 11 0s7-2.5 11 0 7 2.5 11 0 7-2.5 11 0" />
      <path d="M10 39h44c0 6-7 9-22 9s-22-3-22-9z" />
      <path d="M20 21.5l-3 5M30 20l-3 6M40 20.5l-3 5.5" />
    </Base>
  );
}

/** Печенье кантучи */
export function CantucciDoodle(p: DoodleProps) {
  return (
    <Base {...p}>
      <path d="M8 38c2-10 10-17 24-19 12-1.5 21 2 24 8l-4 16c-10 4-26 5-40 1z" />
      <path d="M8 38c14 4 30 3 44-2" />
      <ellipse cx={24} cy={30} rx={3} ry={2.2} />
      <ellipse cx={37} cy={27} rx={3} ry={2.2} />
      <ellipse cx={31} cy={38} rx={2.6} ry={2} />
    </Base>
  );
}

/** Лапа (можно с собакой) */
export function PawDoodle(p: DoodleProps) {
  return (
    <Base {...p}>
      <path d="M32 33c-8 0-14 7-14 13 0 5 4 7 8 6s4-2 6-2 3 1 6 2 8-1 8-6c0-6-6-13-14-13z" />
      <ellipse cx={17} cy={27} rx={4.2} ry={5.4} />
      <ellipse cx={26} cy={18} rx={4.2} ry={5.6} />
      <ellipse cx={38} cy={18} rx={4.2} ry={5.6} />
      <ellipse cx={47} cy={27} rx={4.2} ry={5.4} />
    </Base>
  );
}

/** Оливковая ветка */
export function OliveDoodle(p: DoodleProps) {
  return (
    <Base {...p}>
      <path d="M10 54C22 43 35 30 54 10" />
      <path d="M20 45c-7-1-10-6-9-11 6 1 9 6 9 11zM29 36c-1-7 2-11 7-12 1 6-2 10-7 12zM34 31c7-1 11 2 12 7-6 1-10-2-12-7zM43 21c-1-7 2-11 7-12 1 6-2 10-7 12z" />
      <ellipse cx={26} cy={47} rx={3.4} ry={4.2} />
    </Base>
  );
}

/** Звёздочка ✦ — фирменный разделитель (залитая) */
export function Star({ className, title, ...rest }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn("text-coral", className)}
      {...rest}
    >
      <path fill="currentColor" d="M32 3c2 19 10 27 29 29-19 2-27 10-29 29-2-19-10-27-29-29C22 30 30 22 32 3z" />
    </svg>
  );
}

/** Каракуля-стрелка, как в референсе */
export function SquiggleArrow(p: DoodleProps) {
  return (
    <Base {...p} strokeWidth={2}>
      <path d="M6 14c10-6 20 0 16 8s-12 2-6-6c6-7 22-5 30 6 4 6 6 14 6 22" />
      <path d="M46 40l6 8 5-9" />
    </Base>
  );
}
