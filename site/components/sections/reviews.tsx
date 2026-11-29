import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Star } from "@/components/brand/doodles";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";

/* Темы, которые чаще всего повторяются в отзывах 2ГИС, — пересказ, не цитаты. */
const themes = [
  "Светлый просторный зал",
  "Приветливые сотрудники",
  "Пицца по кусочкам",
  "Небанальные десерты",
  "Мороженое на развес",
  "Невысокие цены",
  "Вкусный капучино",
  "Окна в палисадник",
];

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="container-site scroll-mt-20 py-6">
      <div className="grid-site items-center gap-y-10 rounded-[32px] border-2 border-line bg-cream-light px-5 py-12 md:rounded-[44px] md:px-10 md:py-16 xl:px-16">
        <div className="col-span-4 md:col-span-5">
          <p className="flex items-start leading-[0.8] font-extrabold tracking-[-0.06em] text-red">
            <span className="text-[clamp(7rem,17vw,15rem)]">{site.rating.value}</span>
            <Star className="mt-[0.4em] ml-2 size-[clamp(1.75rem,3.5vw,3rem)]" />
          </p>
          <p className="mt-5 text-[17px] text-ink-muted">
            средняя оценка в 2ГИС · {site.rating.votes}
          </p>
        </div>

        <div className="col-span-4 md:col-span-7">
          <SectionHeading id="reviews-title" eyebrow="отзывы гостей">
            За что нас хвалят
          </SectionHeading>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {themes.map((t) => (
              <li key={t} className="rounded-full bg-sage/70 px-4 py-2.5 text-[15px] font-semibold text-ink">
                {t}
              </li>
            ))}
          </ul>
          <Button asChild variant="brand-outline" size="pill" className="mt-9">
            <a href={site.links.gisReviews} target="_blank" rel="noopener noreferrer">
              Читать отзывы в 2ГИС <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
