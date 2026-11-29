import { Fragment } from "react";
import { Star } from "@/components/brand/doodles";

const WORDS = [
  "Семейная кофейня",
  "Пицца по кусочкам",
  "Домашние десерты",
  "Можно с собакой",
  "Детское меню",
  "Wi-Fi бесплатно",
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {WORDS.map((w) => (
        <Fragment key={w}>
          <li className="px-6 text-[clamp(1.25rem,2.4vw,2rem)] font-extrabold tracking-[-0.01em] whitespace-nowrap uppercase md:px-9">
            {w}
          </li>
          <li aria-hidden="true" className="shrink-0">
            <Star className="size-5 md:size-6" />
          </li>
        </Fragment>
      ))}
    </ul>
  );
}

/** Оливковая бегущая лента с ✦ — останавливается при наведении. */
export function Ribbon({ tilt = false }: { tilt?: boolean }) {
  return (
    <div className={tilt ? "-mx-2 -rotate-1 overflow-hidden py-3" : "overflow-hidden"}>
      <div className="group overflow-hidden bg-olive py-4 text-cream-light md:py-5">
        <div className="marquee group-hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  );
}
