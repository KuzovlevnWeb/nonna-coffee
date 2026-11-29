import Image from "next/image";
import { site } from "@/lib/site";
import { CroissantDoodle, Star } from "@/components/brand/doodles";
import { BookingButton } from "@/components/booking/booking-button";

export function Breakfast() {
  return (
    <section aria-labelledby="breakfast-title" className="container-site py-20 md:py-28">
      <div className="group relative grid items-center gap-8 overflow-hidden rounded-[32px] bg-butter px-5 pt-12 pb-5 md:grid-cols-[1.1fr_1fr] md:rounded-[44px] md:p-10 xl:p-16">
        <CroissantDoodle className="pointer-events-none absolute top-6 right-6 size-20 rotate-12 md:hidden" />
        <div>
          <p className="text-hand text-[26px] leading-none text-olive md:text-[30px]">с {String(site.hours.open).padStart(2, "0")}:00 каждый день</p>
          <h2
            id="breakfast-title"
            className="mt-3 text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.03em] text-balance text-ink uppercase"
          >
            Позавтракать <span className="text-red">в Нонне</span>
          </h2>
          <p className="mt-5 max-w-[40ch] text-[17px] leading-relaxed text-ink-muted md:text-lg">
            Капучино и круассан — 320 ₽. Или сочник, слойка с творогом и чай, пока город просыпается.
          </p>
          <BookingButton className="mt-8" />
        </div>
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="arch relative aspect-[4/5] overflow-hidden">
            <Image
              src="/photos/latte-plate-top.webp"
              alt="Латте и десерт на столе у окна"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="photo-zoom object-cover"
            />
          </div>
          <Star className="absolute top-[12%] -left-3 size-10 md:-left-6 md:size-14" />
          <span className="absolute -bottom-1 left-6 grid size-24 -rotate-12 place-items-center rounded-full bg-cream-light shadow-md md:size-28">
            <CroissantDoodle className="w-[62%]" />
          </span>
        </div>
      </div>
    </section>
  );
}
