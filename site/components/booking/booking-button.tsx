"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { useBooking } from "./booking-provider";

type Props = ComponentProps<typeof Button> & { intent?: "booking" | "message" };

/** Кнопка, открывающая модалку брони (или «Написать нам»). */
export function BookingButton({ intent = "booking", onClick, children, ...rest }: Props) {
  const { openBooking, openMessage } = useBooking();
  return (
    <Button
      variant="brand"
      size="pill"
      aria-haspopup="dialog"
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) (intent === "message" ? openMessage : openBooking)();
      }}
      {...rest}
    >
      {children ?? (intent === "message" ? "Написать нам" : "Забронировать столик")}
    </Button>
  );
}
