import { BookingProvider } from "@/components/booking/booking-provider";
import { SiteHeader } from "@/components/sections/site-header";
import { Hero } from "@/components/sections/hero";
import { Ribbon } from "@/components/sections/ribbon";
import { About } from "@/components/sections/about";
import { Advantages } from "@/components/sections/advantages";
import { HighlightsCarousel } from "@/components/sections/highlights-carousel";
import { Menu } from "@/components/sections/menu";
import { Gallery } from "@/components/sections/gallery";
import { Reviews } from "@/components/sections/reviews";
import { Breakfast } from "@/components/sections/breakfast";
import { Contacts } from "@/components/sections/contacts";
import { SiteFooter } from "@/components/sections/site-footer";

export default function Home() {
  return (
    <BookingProvider>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Перейти к содержимому
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <Ribbon />
        <About />
        <Advantages />
        <HighlightsCarousel />
        <Menu />
        <Gallery />
        <Reviews />
        <Breakfast />
        <Contacts />
      </main>
      <SiteFooter />
    </BookingProvider>
  );
}
