"use client";

import DishOrbitCarousel from "@/components/ui/dish-orbit-carousel";
import { useBooking } from "@/components/booking/booking-provider";
import { menuHighlights } from "@/lib/menu-highlights";

export function HighlightsCarousel() {
  const { openBooking } = useBooking();
  return (
    <section id="hits" aria-labelledby="hits-title" className="relative scroll-mt-[var(--header-h)]">
      <h2 id="hits-title" className="sr-only">
        Хиты Нонны
      </h2>
      <DishOrbitCarousel
        dishes={menuHighlights}
        height="100svh"
        stickyTop="var(--header-h)"
        onOrder={() => openBooking()}
        labels={{ region: "Хиты Нонны", ingredients: "Ещё в меню" }}
      />
    </section>
  );
}
