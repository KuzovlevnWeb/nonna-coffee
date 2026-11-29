import type { SVGProps } from "react";
import Image from "next/image";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Star } from "@/components/brand/doodles";
import { BookingButton } from "@/components/booking/booking-button";
import { Button } from "@/components/ui/button";

function VkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.9 17.5c-5.5 0-8.6-3.8-8.8-10h2.8c.1 4.6 2.1 6.5 3.7 6.9V7.5h2.6v3.9c1.6-.2 3.3-2 3.8-3.9h2.6a7.6 7.6 0 0 1-3.5 5 7.9 7.9 0 0 1 4.1 5h-2.9a5 5 0 0 0-4.1-3.6v3.6z" />
    </svg>
  );
}

export function Contacts() {
  const rows = [
    { Icon: MapPin, title: site.address.street, text: site.address.details },
    { Icon: Clock, title: `${site.hours.days} ${site.hours.time}`, text: "без выходных" },
    { Icon: Phone, title: site.phone.display, text: "бронь и вопросы", href: site.phone.href },
    { Icon: VkIcon, title: "vk.ru/coffee.nonna39", text: "новости и фото", href: site.links.vk, external: true },
  ];

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="container-site scroll-mt-20 pb-20 md:pb-28">
      <div className="grid-site gap-y-10">
        <div className="col-span-4 md:col-span-12 lg:col-span-7">
          <p className="text-hand text-[26px] leading-none text-olive md:text-[30px]">как нас найти</p>
          <h2
            id="contacts-title"
            className="mt-3 text-[clamp(1.9rem,8.4vw,4rem)] leading-[0.9] font-extrabold tracking-[-0.045em] text-ink uppercase lg:text-[clamp(3rem,4.6vw,6rem)]"
          >
            Елизаветинская, <span className="text-red">3</span>
          </h2>
          <p className="mt-5 flex items-center gap-2 text-[17px] text-ink-muted">
            <Star className="size-3.5" /> {site.address.landmark}
          </p>

          <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {rows.map(({ Icon, title, text, href, external }) => {
              const body = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage/70 text-olive">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-bold text-ink">{title}</span>
                    <span className="block text-sm text-ink-muted">{text}</span>
                  </span>
                </>
              );
              return (
                <li key={title} className="border-t border-line">
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-4 py-4 transition-colors hover:text-primary [&:hover_.font-bold]:text-primary"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="brand" size="pill">
              <a href={site.links.gis} target="_blank" rel="noopener noreferrer">
                <Navigation aria-hidden="true" /> Построить маршрут
              </a>
            </Button>
            <Button asChild variant="brand-outline" size="pill">
              <a href={site.phone.href}>
                <Phone aria-hidden="true" /> Позвонить
              </a>
            </Button>
            <BookingButton intent="message" variant="ghost" className="text-primary hover:bg-sage/50" />
          </div>
        </div>

        <figure className="group arch relative col-span-4 aspect-[4/5] overflow-hidden md:col-span-8 md:col-start-3 lg:col-span-5 lg:aspect-auto">
          <Image
            src="/photos/facade-day.webp"
            alt="Вход в кофейню «Нонна» с улицы"
            fill
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="photo-zoom object-cover"
          />
        </figure>
      </div>
    </section>
  );
}
