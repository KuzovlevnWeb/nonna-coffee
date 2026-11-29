import Image from "next/image";
import { site } from "@/lib/site";
import { Logo } from "@/components/brand/logo";
import { MokaDoodle, Star } from "@/components/brand/doodles";
import { SectionHeading } from "./section-heading";

const facts = [
  "Открылись в сентябре 2026 года",
  `До ${site.seats} гостей, барные столы у окон`,
  "Детское меню и бесплатный Wi-Fi",
  "Можно прийти с собакой",
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-site scroll-mt-20 py-20 md:py-28">
      <div className="grid-site gap-y-8">
        <SectionHeading id="about-title" eyebrow="о нас" className="col-span-4 md:col-span-7">
          Кофейня, куда заходят <span className="text-red">всей семьёй</span>
        </SectionHeading>
        <p className="col-span-4 self-end text-[17px] leading-relaxed text-ink-muted md:col-span-5 md:text-lg">
          «Нонна» — это кофе, выпечка, пицца по кусочкам и десерты на первом этаже дома на Елизаветинской. Здесь удобно
          позавтракать перед работой, взять кофе на прогулку в сквер или прийти с детьми.
        </p>
      </div>

      <div className="grid-site mt-12 gap-y-5 md:mt-16">
        {/* арка-контур с фактами */}
        <div className="arch col-span-4 flex flex-col items-center border-2 border-coral px-7 pt-16 pb-9 text-center md:col-span-6 lg:col-span-4">
          <MokaDoodle className="size-16" />
          <p className="mt-6 text-[22px] leading-[1.1] font-extrabold tracking-[-0.01em] text-olive uppercase md:text-2xl">
            Светло, вкусно и недорого — рядом с домом
          </p>
          <ul className="mt-7 w-full space-y-3 text-left text-[15px] text-ink">
            {facts.map((f) => (
              <li key={f} className="flex items-start gap-3 border-t border-line pt-3">
                <Star className="mt-1 size-3 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <figure className="group arch relative col-span-2 aspect-[3/4.4] overflow-hidden md:col-span-3 lg:col-span-4 lg:aspect-auto">
          <Image
            src="/photos/window-cappuccino.webp"
            alt="Капучино на подоконнике у панорамного окна"
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 25vw, 50vw"
            className="photo-zoom object-cover"
          />
        </figure>

        <figure className="group arch relative col-span-2 aspect-[3/4.4] overflow-hidden md:col-span-3 lg:col-span-4 lg:aspect-auto">
          <Image
            src="/photos/dog-hall.webp"
            alt="Гостья с собакой в зале кофейни"
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 25vw, 50vw"
            className="photo-zoom object-cover"
          />
          <span className="absolute right-4 bottom-4 grid size-20 place-items-center rounded-full bg-cream-light shadow-md md:size-24">
            <Logo variant="mark" title="" className="w-[64%]" />
          </span>
        </figure>
      </div>

      {/* зал целиком */}
      <figure className="group relative mt-5 aspect-[4/3] overflow-hidden rounded-[32px] md:aspect-[1400/640] md:rounded-[44px]">
        <Image
          src="/photos/hall-wide.webp"
          alt="Светлый зал кофейни «Нонна» с большими окнами"
          fill
          sizes="(min-width: 1920px) 1600px, 100vw"
          className="photo-zoom object-cover"
        />
        <span className="absolute top-5 left-5 grid size-28 -rotate-12 place-items-center rounded-full bg-red text-center text-cream-light shadow-lg md:top-8 md:left-8 md:size-36">
          <span className="leading-none">
            <span className="block text-[13px] font-semibold md:text-sm">до</span>
            <span className="block text-4xl font-extrabold tracking-tight md:text-5xl">{site.seats}</span>
            <span className="block text-[13px] font-semibold md:text-sm">мест</span>
          </span>
        </span>
      </figure>
    </section>
  );
}
