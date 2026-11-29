import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/brand/logo";
import { BookingButton } from "@/components/booking/booking-button";

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      {/* полосатая лента с логотипом, как упаковка */}
      <div className="bg-stripes relative h-28 md:h-36" aria-hidden="true">
        <span className="absolute top-1/2 left-1/2 grid h-20 w-56 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream-light shadow-md md:h-24 md:w-72">
          <Logo variant="wordmark" title="" className="h-11 w-auto md:h-14" />
        </span>
      </div>

      <div className="bg-olive text-cream-light">
        <div className="container-site grid gap-10 py-14 md:grid-cols-3 md:py-16">
          <div>
            <p className="text-sm font-semibold tracking-[0.08em] text-butter uppercase">Контакты</p>
            <address className="mt-4 space-y-1.5 text-[15px] not-italic text-cream-light/90">
              <p>{site.city}, {site.address.street}</p>
              <p>{site.hours.days} {site.hours.time}</p>
              <p>
                <a href={site.phone.href} className="underline-offset-4 hover:underline">
                  {site.phone.display}
                </a>
              </p>
            </address>
          </div>

          <nav aria-label="Навигация в подвале">
            <p className="text-sm font-semibold tracking-[0.08em] text-butter uppercase">Навигация</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-1.5 text-[15px]">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-cream-light/90 underline-offset-4 hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold tracking-[0.08em] text-butter uppercase">Мы на связи</p>
            <ul className="mt-4 space-y-1.5 text-[15px]">
              <li>
                <a href={site.links.vk} target="_blank" rel="noopener noreferrer" className="text-cream-light/90 underline-offset-4 hover:underline">
                  ВКонтакте
                </a>
              </li>
              <li>
                <a href={site.links.gis} target="_blank" rel="noopener noreferrer" className="text-cream-light/90 underline-offset-4 hover:underline">
                  2ГИС
                </a>
              </li>
            </ul>
            <BookingButton intent="message" variant="cream" size="pill-sm" className="mt-6" />
          </div>
        </div>

        <div className="container-site flex flex-col gap-2 border-t border-cream-light/15 py-6 text-sm text-cream-light/70 md:flex-row md:justify-between">
          <p>© 2026 «Нонна» — семейная кофейня</p>
          <Link href="/privacy" className="underline-offset-4 hover:underline">
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}
