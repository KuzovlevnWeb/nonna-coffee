import { site } from "@/lib/site";
import { CroissantDoodle, CupDoodle, OliveDoodle, PawDoodle } from "@/components/brand/doodles";
import { SectionHeading } from "./section-heading";

const items = [
  {
    Icon: CupDoodle,
    title: `Светлый зал на ${site.seats} мест`,
    text: "Большие окна во двор и на улицу, барные столы у окна и столики для компании.",
  },
  {
    Icon: PawDoodle,
    title: "С детьми и собакой",
    text: "Есть детское меню, а хвостатых гостей пускаем вместе с хозяевами.",
  },
  {
    Icon: CroissantDoodle,
    title: "Недорого каждый день",
    text: `Средний чек — около ${site.avgCheck} ₽. Оплата картой, по QR, переводом или наличными.`,
  },
];

export function Advantages() {
  return (
    <section aria-labelledby="adv-title" className="container-site py-6">
      <div className="relative overflow-hidden rounded-[32px] bg-olive px-5 pt-14 pb-6 md:rounded-[44px] md:px-10 md:pt-20 md:pb-10 xl:px-16">
        <OliveDoodle className="pointer-events-none absolute -top-6 -right-6 size-48 text-cream-light/15 md:size-72" />
        <SectionHeading id="adv-title" eyebrow="почему у нас уютно" tone="dark" className="relative max-w-3xl">
          Три причины зайти в&nbsp;Нонну
        </SectionHeading>

        <ul className="relative mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
          {items.map(({ Icon, title, text }) => (
            <li
              key={title}
              className="arch flex flex-col items-center bg-cream-light px-6 pt-14 pb-9 text-center transition-transform duration-300 hover:-translate-y-0.5 md:pt-20"
            >
              <span className="grid size-24 place-items-center rounded-full bg-butter md:size-28">
                <Icon className="size-14 md:size-16" />
              </span>
              <h3 className="mt-7 text-[22px] leading-[1.1] font-extrabold tracking-[-0.01em] text-ink uppercase">{title}</h3>
              <p className="mt-3 max-w-[30ch] text-[15px] leading-relaxed text-ink-muted md:text-base">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
