import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "@/components/brand/logo";

export const metadata: Metadata = {
  title: "Политика конфиденциальности — «Нонна»",
  robots: { index: false },
};

/*
 * ЗАГЛУШКА. Текст политики (152-ФЗ) должен предоставить владелец кофейни:
 * оператор ПДн (ИП/ООО, ИНН/ОГРН), цели, состав данных, сроки хранения, контакты.
 */
export default function PrivacyPage() {
  return (
    <main className="container-site flex-1 py-12 md:py-20">
      <Link href="/" aria-label="На главную" className="inline-block">
        <Logo variant="wordmark" title="" className="h-9 w-auto" />
      </Link>
      <article className="mt-12 max-w-[68ch]">
        <h1 className="text-[clamp(2rem,5vw,3.5rem)] leading-none font-extrabold tracking-[-0.03em] uppercase">
          Политика конфиденциальности
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-muted">
          Через формы на сайте мы получаем только имя, телефон и комментарий — чтобы перезвонить и подтвердить бронь или
          ответить на сообщение. Данные не передаются третьим лицам для рекламы.
        </p>
        <p className="mt-4 rounded-2xl bg-butter/60 px-5 py-4 text-[15px] text-ink">
          Полный текст политики готовится. По вопросам обработки данных звоните:{" "}
          <a href={site.phone.href} className="font-semibold text-primary underline underline-offset-2">
            {site.phone.display}
          </a>
          .
        </p>
        <Link href="/" className="mt-10 inline-block font-semibold text-primary underline underline-offset-4">
          ← Вернуться на главную
        </Link>
      </article>
    </main>
  );
}
