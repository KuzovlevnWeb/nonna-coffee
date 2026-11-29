import type { CSSProperties } from "react";
import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { Logo } from "@/components/brand/logo";
import { CroissantDoodle, CupDoodle, PizzaDoodle, Star } from "@/components/brand/doodles";
import { BookingButton } from "@/components/booking/booking-button";
import { Button } from "@/components/ui/button";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="container-site pt-4 pb-14 md:pt-6 md:pb-20">
      <div className="grid-site items-center gap-y-7 md:gap-y-10">
        {/* текст */}
        <div className="order-2 col-span-4 md:col-span-12 lg:col-span-5 lg:pl-4 xl:pl-10">
          <p className="enter text-hand text-[28px] leading-none text-olive md:text-[34px]" style={d(80)}>
            как у бабушки дома
          </p>
          <h1
            id="hero-title"
            className="enter mt-3 text-[clamp(2.5rem,7.2vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.03em] text-balance text-ink uppercase lg:text-[clamp(2.75rem,4.6vw,5.25rem)]"
            style={d(160)}
          >
            Семейная кофейня <span className="text-red">на Сельме</span>
          </h1>
          <p className="enter mt-6 max-w-[44ch] text-[17px] leading-relaxed text-ink-muted md:text-lg" style={d(260)}>
            Кофе, пицца по кусочкам, панини и домашние десерты. Светлый зал на {site.seats} мест — {site.address.landmark}.
          </p>
          <ul className="enter mt-6 flex flex-wrap gap-2.5" style={d(340)}>
            <li className="inline-flex items-center gap-2 rounded-full border border-line bg-cream-light px-4 py-2 text-sm font-semibold text-ink">
              <Clock className="size-4 text-olive" aria-hidden="true" />
              {site.hours.days} {site.hours.time}
            </li>
            <li className="inline-flex items-center gap-2 rounded-full border border-line bg-cream-light px-4 py-2 text-sm font-semibold text-ink">
              <MapPin className="size-4 text-olive" aria-hidden="true" />
              {site.address.short}
            </li>
          </ul>
          <div className="enter mt-8 flex flex-wrap gap-3" style={d(420)}>
            <BookingButton />
            <Button asChild variant="brand-outline" size="pill">
              <a href="#menu">Смотреть меню</a>
            </Button>
          </div>
        </div>

        {/* полосатая «маркиза» с логотипом и наклейками */}
        <div className="order-1 col-span-4 md:col-span-12 lg:col-span-7">
          <div className="bg-stripes enter relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-[28px] md:aspect-[16/11] md:rounded-[44px] lg:aspect-[7/6] lg:max-h-[calc(100svh-var(--header-h)-3rem)]" style={d(0)}>
            <div className="absolute top-1/2 left-1/2 grid aspect-[1.18] w-[60%] -translate-x-1/2 -translate-y-[54%] place-items-center rounded-[50%] bg-cream-light shadow-[0_30px_60px_-40px_rgba(46,38,36,.45)] md:w-[58%] lg:w-[72%]">
              <Logo className="w-[68%]" />
            </div>

            <span className="enter-pop absolute top-[7%] left-[6%] grid aspect-square w-[17%] -rotate-12 place-items-center rounded-full bg-butter shadow-sm md:w-[13%] lg:w-[16%]" style={d(500)} aria-hidden="true">
              <CupDoodle className="w-[62%]" />
            </span>
            <span className="enter-pop absolute top-[9%] right-[7%] grid aspect-square w-[14%] rotate-12 place-items-center rounded-full bg-cream-light shadow-sm md:w-[11%] lg:w-[13%]" style={d(600)} aria-hidden="true">
              <PizzaDoodle className="w-[60%]" />
            </span>
            <span className="enter-pop absolute bottom-[10%] left-[9%] grid aspect-square w-[13%] rotate-6 place-items-center rounded-full bg-cream-light shadow-sm md:w-[10%] lg:w-[12%]" style={d(700)} aria-hidden="true">
              <CroissantDoodle className="w-[64%]" />
            </span>
            <Star className="enter-pop absolute top-[38%] left-[4%] aspect-square w-[5%]" style={d(760)} />
            <Star className="enter-pop absolute top-[30%] right-[5%] aspect-square w-[4%]" style={d(820)} />

            {/* настоящий капучино из кофейни */}
            <div className="enter-pop absolute right-[5%] bottom-[5%] aspect-square w-[30%] rotate-[8deg] rounded-full bg-cream-light p-[1.6%] shadow-[0_24px_50px_-28px_rgba(46,38,36,.6)] md:w-[24%] lg:w-[29%]" style={d(640)}>
              <Image
                src="/photos/menu/latte-top.webp"
                alt="Капучино с латте-артом в красной чашке"
                width={800}
                height={800}
                preload
                sizes="(min-width: 1024px) 20vw, 30vw"
                className="size-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
