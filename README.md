# «Нонна» — сайт семейной кофейни

Лендинг кофейни «Нонна» (Калининград, Елизаветинская ул., 3).

- `site/` — сайт: Next.js 16, React 19, TypeScript, Tailwind v4, shadcn/ui, GSAP.
- `материалы/` — собранные данные (`2gis.md`) и логотип в SVG.

## Запуск

```bash
cd site
npm install
npm run dev     # http://localhost:3000
npm run build   # продакшен-сборка
```

## Заявки в Telegram

Форма брони и «Написать нам» отправляют заявку в `POST /api/lead`, а оттуда — в Telegram.
Скопируйте `site/.env.example` в `site/.env.local` и укажите `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID`.
Без них форма показывает гостю телефон кофейни.

## Контент

Адрес, часы, телефон и меню с ценами — в `site/lib/site.ts`, хиты карусели — в `site/lib/menu-highlights.ts`.

## До запуска

- Текст политики конфиденциальности (`site/app/privacy/page.tsx` — сейчас заглушка).
- Подтвердить права на фотографии из 2ГИС (`site/public/photos/`) или заменить их своими.
