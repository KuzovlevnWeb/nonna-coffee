import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";

/* Сетка 12 колонок × 2 ряда на десктопе, 2 колонки на телефоне. */
const photos = [
  { src: "/photos/bar-counter.webp", alt: "Барная стойка с кофемашиной", cls: "aspect-[4/5] md:col-span-3 md:row-span-2" },
  { src: "/photos/showcase.webp", alt: "Витрина с десертами и выпечкой", cls: "col-span-2 aspect-[16/10] md:col-span-6" },
  { src: "/photos/sign-cup.webp", alt: "Стакан с логотипом «Нонны»", cls: "aspect-[4/5] md:col-span-3 md:row-span-2" },
  { src: "/photos/cashier-zone.webp", alt: "Стойка с витриной и меню над кассой", cls: "aspect-[4/5] md:col-span-3" },
  { src: "/photos/tartlet-top.webp", alt: "Тарталетка крупным планом", cls: "aspect-[4/5] md:col-span-3" },
];

export function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="container-site py-20 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading id="gallery-title" eyebrow="атмосфера" className="max-w-3xl">
          Загляните к нам
        </SectionHeading>
        <Button asChild variant="brand-outline" size="pill" className="self-start md:self-auto">
          <a href={site.links.vk} target="_blank" rel="noopener noreferrer">
            Больше фото во ВКонтакте <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      </div>

      <ul className="mt-10 grid grid-flow-row-dense grid-cols-2 gap-3 md:mt-14 md:grid-cols-12 md:grid-rows-[repeat(2,minmax(0,clamp(200px,20vw,330px)))] md:gap-5">
        {photos.map((p) => (
          <li
            key={p.src}
            className={`group relative overflow-hidden rounded-[24px] md:aspect-auto md:rounded-[32px] ${p.cls}`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="photo-zoom object-cover"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
