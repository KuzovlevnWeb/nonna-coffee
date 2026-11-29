import { Fragment } from "react";
import Image from "next/image";
import { menu } from "@/lib/site";
import { Logo } from "@/components/brand/logo";
import { Star } from "@/components/brand/doodles";
import { BookingButton } from "@/components/booking/booking-button";
import { SectionHeading } from "./section-heading";

const WORDS = ["Кофе", "Десерты", "Пицца", "Панини", "Выпечка"];

export function Menu() {
  return (
    <section id="menu" aria-labelledby="menu-title" className="container-site scroll-mt-20 py-20 md:py-28">
      <div className="grid-site gap-y-6">
        <SectionHeading id="menu-title" eyebrow="меню и цены" className="col-span-4 md:col-span-7">
          Всё, что есть <span className="text-red">на витрине</span>
        </SectionHeading>
        <p className="col-span-4 self-end text-[17px] leading-relaxed text-ink-muted md:col-span-5 md:text-lg">
          Кофе варим весь день, пиццу продаём кусочками, десерты и выпечку — поштучно. Всё можно взять с собой.
        </p>
      </div>

      {/* крупные слова-категории */}
      <p
        aria-hidden="true"
        className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-1 text-[clamp(2rem,6.4vw,6.5rem)] leading-none font-extrabold tracking-[-0.04em] text-ink uppercase md:mt-16 md:gap-x-6"
      >
        {WORDS.map((w, i) => (
          <Fragment key={w}>
            <span className={i % 2 ? "text-red" : undefined}>{w}</span>
            {i < WORDS.length - 1 && <Star className="size-[0.32em] shrink-0" />}
          </Fragment>
        ))}
      </p>

      <div className="bg-stripes mt-10 rounded-[32px] p-3 md:mt-14 md:rounded-[44px] md:p-8 xl:p-12">
        <ul className="gap-3 md:columns-2 md:gap-5 xl:columns-3">
          {menu.map((g) => (
            <li key={g.id} className="group mb-3 flex break-inside-avoid flex-col rounded-[26px] md:mb-5 bg-cream-light p-3 shadow-[0_20px_40px_-34px_rgba(46,38,36,.5)] transition-transform duration-300 hover:-translate-y-0.5 md:p-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[20px]">
                <Image
                  src={g.photo}
                  alt={g.photoAlt}
                  fill
                  sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                  className="photo-zoom object-cover"
                />
              </div>
              <div className="flex flex-col px-2 pt-5 pb-2 md:px-3">
                <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-ink uppercase">{g.title}</h3>
                <ul className="mt-4 space-y-2.5 text-[15px]">
                  {g.items.map((it) => (
                    <li key={it.name} className="flex items-baseline gap-2">
                      <span className="text-ink">
                        {it.name}
                        {it.note && <span className="ml-1.5 text-xs font-semibold text-ink-muted">{it.note}</span>}
                      </span>
                      <span aria-hidden="true" className="min-w-4 flex-1 translate-y-[-3px] border-b-2 border-dotted border-line" />
                      <span className="font-bold whitespace-nowrap text-ink tabular-nums">{it.price} ₽</span>
                    </li>
                  ))}
                </ul>
                {g.extra && <p className="mt-4 text-sm leading-relaxed text-ink-muted">{g.extra}</p>}
              </div>
            </li>
          ))}

          {/* промо-карточка */}
          <li className="arch flex break-inside-avoid flex-col items-center justify-center bg-red px-7 pt-16 pb-10 text-center text-cream-light">
            <Logo variant="mark" title="" className="h-24 w-auto text-cream-light" />
            <p className="text-hand mt-6 text-[28px] leading-none text-butter">ждём к завтраку</p>
            <p className="mt-3 text-[26px] leading-[1.05] font-extrabold tracking-[-0.02em] uppercase">Столик у окна — для вас</p>
            <p className="mt-3 max-w-[28ch] text-[15px] text-cream-light/85">
              Оставьте заявку — перезвоним и подтвердим бронь.
            </p>
            <BookingButton variant="cream" className="mt-7" />
          </li>
        </ul>
      </div>
      <p className="mt-4 text-center text-sm text-ink-muted">
        Цены — по меню на ноябрь 2026 года. Актуальную витрину смотрите в кофейне.
      </p>
    </section>
  );
}
