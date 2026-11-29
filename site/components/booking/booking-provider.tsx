"use client";

import * as React from "react";
import Link from "next/link";
import { Minus, Plus, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { Logo } from "@/components/brand/logo";
import { Star } from "@/components/brand/doodles";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Mode = "booking" | "message";
type Status = "idle" | "sending" | "done" | "error";

type Ctx = { openBooking: () => void; openMessage: () => void };
const BookingContext = React.createContext<Ctx | null>(null);

export function useBooking() {
  const ctx = React.useContext(BookingContext);
  if (!ctx) throw new Error("useBooking: нет BookingProvider выше по дереву");
  return ctx;
}

/* ---------- помощники ---------- */

function formatPhone(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("8")) d = "7" + d.slice(1);
  if (!d.startsWith("7")) d = "7" + d;
  d = d.slice(0, 11);
  const p = d.slice(1);
  let out = "+7";
  if (p.length) out += " (" + p.slice(0, 3);
  if (p.length >= 3) out += ")";
  if (p.length > 3) out += " " + p.slice(3, 6);
  if (p.length > 6) out += "-" + p.slice(6, 8);
  if (p.length > 8) out += "-" + p.slice(8, 10);
  return out;
}
const phoneDigits = (v: string) => v.replace(/\D/g, "").length;

type DayChip = { iso: string; top: string; bottom: string };

function nextDays(count = 7): DayChip[] {
  const wd = new Intl.DateTimeFormat("ru-RU", { weekday: "short" });
  const dm = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short" });
  const now = new Date();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const top = i === 0 ? "сегодня" : i === 1 ? "завтра" : wd.format(d);
    return { iso, top, bottom: dm.format(d).replace(".", "") };
  });
}

const TIMES = Array.from({ length: site.hours.close - site.hours.open }, (_, i) => {
  const h = site.hours.open + i;
  return { label: `${String(h).padStart(2, "0")}:00`, hour: h };
});

/* ---------- провайдер ---------- */

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [mode, setMode] = React.useState<Mode>("booking");
  // ключ формы: при каждом открытии — чистая форма и свежие даты
  const [formKey, setFormKey] = React.useState(0);

  const ctx = React.useMemo<Ctx>(
    () => ({
      openBooking: () => {
        setMode("booking");
        setFormKey((k) => k + 1);
        setOpen(true);
      },
      openMessage: () => {
        setMode("message");
        setFormKey((k) => k + 1);
        setOpen(true);
      },
    }),
    [],
  );

  return (
    <BookingContext.Provider value={ctx}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[calc(100svh-2rem)] overflow-y-auto overscroll-contain rounded-[28px] border-0 bg-cream-light p-6 sm:max-w-[560px] sm:p-9">
          {open && <LeadForm key={formKey} mode={mode} onClose={() => setOpen(false)} />}
        </DialogContent>
      </Dialog>
    </BookingContext.Provider>
  );
}

/* ---------- форма ---------- */

function Chip({
  active,
  disabled,
  className,
  ...rest
}: React.ComponentProps<"button"> & { active: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      className={cn(
        "rounded-2xl border text-sm font-semibold transition-[background-color,border-color,color,transform] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-35",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-line bg-cream text-ink hover:border-primary/60",
        className,
      )}
      {...rest}
    />
  );
}

const fieldCls = "h-12 rounded-2xl border-line bg-cream px-4 text-base md:text-[15px]";

function LeadForm({ mode, onClose }: { mode: Mode; onClose: () => void }) {
  const isBooking = mode === "booking";
  const [days] = React.useState(() => nextDays(7));
  const [nowHour] = React.useState(() => new Date().getHours());
  // вечером, когда сегодня свободных слотов уже нет, сразу предлагаем завтра
  const [day, setDay] = React.useState(() => (nowHour >= site.hours.close - 1 ? 1 : 0));
  const [time, setTime] = React.useState<string | null>(null);
  const [guests, setGuests] = React.useState(2);
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [comment, setComment] = React.useState("");
  const [consent, setConsent] = React.useState(false);
  const [status, setStatus] = React.useState<Status>("idle");
  const [touched, setTouched] = React.useState(false);
  const honeypot = React.useRef<HTMLInputElement>(null);

  const isPastSlot = (hour: number) => day === 0 && hour <= nowHour;
  const timeOk = !isBooking || time !== null;
  const nameOk = name.trim().length >= 2;
  const phoneOk = phoneDigits(phone) === 11;
  const messageOk = isBooking || comment.trim().length >= 3;
  const valid = timeOk && nameOk && phoneOk && messageOk && consent;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid || status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: mode,
          date: isBooking ? days[day].iso : undefined,
          dateLabel: isBooking ? `${days[day].top}, ${days[day].bottom}` : undefined,
          time: isBooking ? time : undefined,
          guests: isBooking ? guests : undefined,
          name: name.trim(),
          phone,
          comment: comment.trim(),
          website: honeypot.current?.value ?? "",
        }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="flex min-w-0 flex-col items-center py-4 text-center">
        <Logo variant="mark" className="h-32 w-auto" title="" />
        <DialogTitle className="mt-6 text-2xl font-extrabold uppercase tracking-tight text-ink">
          {isBooking ? "Заявка отправлена" : "Сообщение отправлено"}
        </DialogTitle>
        <DialogDescription className="mt-3 max-w-[34ch] text-base text-ink-muted">
          {isBooking
            ? "Мы перезвоним, чтобы подтвердить столик. До встречи в «Нонне»!"
            : "Спасибо! Ответим по телефону, который вы оставили."}
        </DialogDescription>
        <Button variant="brand" size="pill" className="mt-8" onClick={onClose}>
          Хорошо
        </Button>
      </div>
    );
  }

  const err = (ok: boolean) => touched && !ok;

  return (
    <form onSubmit={submit} noValidate className="flex min-w-0 flex-col gap-6">
      <div className="pr-8">
        <p className="text-hand text-2xl text-olive">{isBooking ? "ждём в гости" : "мы на связи"}</p>
        <DialogTitle className="mt-1 text-[28px] leading-[1.05] font-extrabold uppercase tracking-tight text-ink">
          {isBooking ? "Забронировать столик" : "Написать нам"}
        </DialogTitle>
        <DialogDescription className="mt-2 text-[15px] text-ink-muted">
          {site.address.street} · {site.hours.days.toLowerCase()} {site.hours.time}
        </DialogDescription>
      </div>

      {isBooking && (
        <>
          <fieldset className="min-w-0">
            <legend className="mb-2.5 text-sm font-semibold text-ink">Дата</legend>
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
              {days.map((d, i) => (
                <Chip
                  key={d.iso}
                  active={i === day}
                  onClick={() => {
                    setDay(i);
                    if (i === 0 && time && Number(time.slice(0, 2)) <= nowHour) setTime(null);
                  }}
                  className="flex h-16 min-w-[76px] shrink-0 flex-col items-center justify-center gap-0.5 px-2"
                >
                  <span className="text-[13px] font-medium opacity-80">{d.top}</span>
                  <span>{d.bottom}</span>
                </Chip>
              ))}
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className="mb-2.5 text-sm font-semibold text-ink">Время</legend>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {TIMES.map((t) => (
                <Chip
                  key={t.label}
                  active={time === t.label}
                  disabled={isPastSlot(t.hour)}
                  onClick={() => setTime(t.label)}
                  className="h-11"
                >
                  {t.label}
                </Chip>
              ))}
            </div>
            {err(timeOk) && <p className="mt-2 text-sm text-destructive">Выберите время</p>}
          </fieldset>

          <div className="flex items-center justify-between gap-4 rounded-2xl bg-cream px-4 py-3">
            <span id="guests-label" className="text-sm font-semibold text-ink">
              Гостей
            </span>
            <div className="flex items-center gap-3" role="group" aria-labelledby="guests-label">
              <Button
                type="button"
                variant="brand-outline"
                size="icon-lg"
                className="size-10 rounded-full"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                disabled={guests <= 1}
                aria-label="Меньше гостей"
              >
                <Minus />
              </Button>
              <output aria-live="polite" className="w-6 text-center text-lg font-bold tabular-nums">
                {guests}
              </output>
              <Button
                type="button"
                variant="brand-outline"
                size="icon-lg"
                className="size-10 rounded-full"
                onClick={() => setGuests((g) => Math.min(10, g + 1))}
                disabled={guests >= 10}
                aria-label="Больше гостей"
              >
                <Plus />
              </Button>
            </div>
          </div>
        </>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="lead-name">Имя</Label>
          <Input
            id="lead-name"
            autoComplete="given-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={err(nameOk) || undefined}
            className={fieldCls}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="lead-phone">Телефон</Label>
          <Input
            id="lead-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (___) ___-__-__"
            value={phone}
            onFocus={() => !phone && setPhone("+7")}
            onChange={(e) => setPhone(e.target.value.length <= 2 ? e.target.value : formatPhone(e.target.value))}
            aria-invalid={err(phoneOk) || undefined}
            className={fieldCls}
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="lead-comment">{isBooking ? "Комментарий" : "Сообщение"}</Label>
        <Textarea
          id="lead-comment"
          rows={isBooking ? 2 : 4}
          placeholder={isBooking ? "Например: нужен детский стул или придём с собакой" : "Вопрос, пожелание или заказ торта"}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          aria-invalid={err(messageOk) || undefined}
          className="min-h-20 rounded-2xl border-line bg-cream px-4 py-3 text-base md:text-[15px]"
        />
      </div>

      {/* ловушка для ботов: люди это поле не видят */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Сайт
          <input ref={honeypot} name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex items-start gap-3">
        <Checkbox
          id="lead-consent"
          checked={consent}
          onCheckedChange={(v) => setConsent(v === true)}
          aria-invalid={err(consent) || undefined}
          className="mt-0.5 size-5 rounded-md"
        />
        <Label htmlFor="lead-consent" className="block text-[13px] leading-snug font-normal text-ink-muted">
          Согласен(на) на обработку персональных данных по{" "}
          <Link href="/privacy" target="_blank" className="text-primary underline underline-offset-2">
            политике конфиденциальности
          </Link>
        </Label>
      </div>

      {status === "error" && (
        <div role="alert" className="rounded-2xl bg-butter/60 px-4 py-3 text-sm text-ink">
          Не получилось отправить. Позвоните нам — забронируем по телефону:{" "}
          <a href={site.phone.href} className="font-semibold text-primary underline underline-offset-2">
            {site.phone.display}
          </a>
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={site.phone.href}
          className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-ink-muted transition-colors hover:text-primary"
        >
          <Phone className="size-4" /> {site.phone.display}
        </a>
        <Button type="submit" variant="brand" size="pill" disabled={status === "sending"} className="min-w-48">
          {status === "sending" ? "Отправляем…" : isBooking ? "Отправить заявку" : "Отправить"}
          {status !== "sending" && <Star className="size-3.5 text-cream-light" />}
        </Button>
      </div>
    </form>
  );
}
