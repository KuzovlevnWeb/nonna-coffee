"use client";

import * as React from "react";
import { Menu, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/brand/logo";
import { Star } from "@/components/brand/doodles";
import { BookingButton } from "@/components/booking/booking-button";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const left = nav.slice(0, 3);
const right = nav.slice(3);

function NavLink({ href, label, className }: { href: string; label: string; className?: string }) {
  return (
    <a
      href={href}
      className={cn(
        "relative py-2 text-[15px] font-semibold text-ink transition-colors hover:text-primary",
        "after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-coral after:transition-transform after:duration-300 hover:after:scale-x-100",
        className,
      )}
    >
      {label}
    </a>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        scrolled ? "border-line bg-cream/90 backdrop-blur-md" : "border-transparent bg-cream",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-6 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Основное меню" className="hidden items-center gap-8 lg:flex">
          {left.map((l) => (
            <NavLink key={l.href} {...l} />
          ))}
        </nav>

        <a href="#top" className="shrink-0 rounded-lg" aria-label="Нонна — на главную">
          <Logo variant="wordmark" title="" className="h-8 w-auto lg:h-10" />
        </a>

        <div className="hidden items-center justify-end gap-8 lg:flex">
          {right.map((l) => (
            <NavLink key={l.href} {...l} />
          ))}
          <BookingButton size="pill-sm">Забронировать</BookingButton>
        </div>

        {/* телефон и бургер */}
        <div className="flex items-center gap-1 lg:hidden">
          <Button asChild variant="ghost" size="icon-lg" className="size-11 rounded-full">
            <a href={site.phone.href} aria-label={"Позвонить: " + site.phone.display}>
              <Phone className="size-5" />
            </a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="size-11 rounded-full" aria-label="Открыть меню">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88%] gap-0 border-l-0 bg-cream p-6 pt-5 sm:max-w-sm">
              <SheetTitle className="sr-only">Меню сайта</SheetTitle>
              <SheetDescription className="sr-only">Разделы сайта и бронь столика</SheetDescription>
              <Logo variant="wordmark" title="" className="h-8 w-auto self-start" />
              <nav aria-label="Мобильное меню" className="mt-10 flex flex-col">
                {nav.map((l) => (
                  <SheetClose asChild key={l.href}>
                    <a
                      href={l.href}
                      className="flex items-center justify-between border-b border-line py-4 text-2xl font-extrabold uppercase tracking-tight text-ink transition-colors hover:text-primary"
                    >
                      {l.label}
                      <Star className="size-3.5" />
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <SheetClose asChild>
                  <BookingButton className="w-full" />
                </SheetClose>
                <p className="text-center text-sm text-ink-muted">
                  {site.address.short} · {site.hours.time}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
