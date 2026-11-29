/*
 * Заявки с сайта → Telegram.
 * Нужны переменные окружения (см. .env.example):
 *   TELEGRAM_BOT_TOKEN — токен бота от @BotFather
 *   TELEGRAM_CHAT_ID   — чат/группа, куда бот присылает заявки
 */

type Lead = {
  type?: unknown;
  date?: unknown;
  dateLabel?: unknown;
  time?: unknown;
  guests?: unknown;
  name?: unknown;
  phone?: unknown;
  comment?: unknown;
  website?: unknown;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Lead;
  try {
    body = (await request.json()) as Lead;
  } catch {
    return Response.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // бот заполнил скрытое поле — делаем вид, что всё хорошо
  if (str(body.website, 200)) return Response.json({ ok: true });

  const type = body.type === "message" ? "message" : "booking";
  const name = str(body.name, 80);
  const phone = str(body.phone, 32);
  const comment = str(body.comment, 1000);
  const digits = phone.replace(/\D/g, "");

  if (name.length < 2 || digits.length !== 11) {
    return Response.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const lines: string[] = [];
  if (type === "booking") {
    const dateLabel = str(body.dateLabel, 40);
    const date = str(body.date, 10);
    const time = str(body.time, 5);
    const guests = typeof body.guests === "number" ? Math.min(10, Math.max(1, Math.round(body.guests))) : 0;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time) || !guests) {
      return Response.json({ ok: false, error: "invalid" }, { status: 422 });
    }
    lines.push("☕ Бронь столика — сайт «Нонна»", "");
    lines.push(`Когда: ${dateLabel || date} (${date}), ${time}`);
    lines.push(`Гостей: ${guests}`);
  } else {
    if (comment.length < 3) return Response.json({ ok: false, error: "invalid" }, { status: 422 });
    lines.push("✉️ Сообщение с сайта «Нонна»", "");
  }
  lines.push(`Имя: ${name}`);
  lines.push(`Телефон: +${digits}`);
  if (comment) lines.push("", type === "booking" ? `Комментарий: ${comment}` : comment);

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.warn("[lead] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID не заданы — заявка не отправлена");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // обычный текст без parse_mode — пользовательский ввод не нужно экранировать
      body: JSON.stringify({ chat_id: chatId, text: lines.join("\n"), disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (!tg.ok) {
      console.error("[lead] Telegram ответил", tg.status);
      return Response.json({ ok: false, error: "telegram" }, { status: 502 });
    }
  } catch (e) {
    console.error("[lead] ошибка отправки в Telegram", e);
    return Response.json({ ok: false, error: "telegram" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
