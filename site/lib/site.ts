/*
 * Факты о кофейне. Источник — карточка 2ГИС (материалы/2gis.md), ноябрь 2026.
 * Меняются здесь — подтягиваются во все секции.
 */

export const site = {
  name: "Нонна",
  tagline: "семейная кофейня",
  city: "Калининград",
  address: {
    street: "Елизаветинская ул., 3",
    short: "Елизаветинская, 3",
    details: "1 этаж · микрорайон Сельма, Ленинградский район",
    landmark: "в 100 м от Елизаветинского сквера",
  },
  hours: {
    days: "Ежедневно",
    time: "08:00–20:00",
    open: 8,
    close: 20,
  },
  phone: {
    display: "+7 (4012) 37-72-00",
    href: "tel:+74012377200",
  },
  links: {
    vk: "https://vk.ru/coffee.nonna39",
    gis: "https://2gis.ru/kaliningrad/firm/70000001116937047",
    gisReviews: "https://2gis.ru/kaliningrad/firm/70000001116937047/tab/reviews",
  },
  rating: { value: "4,8", votes: "7 оценок" },
  seats: 35,
  avgCheck: 400,
} as const;

export const nav = [
  { href: "#about", label: "О нас" },
  { href: "#menu", label: "Меню" },
  { href: "#hits", label: "Хиты" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#contacts", label: "Контакты" },
] as const;

export type MenuItem = { name: string; price: string; note?: string };
export type MenuGroup = {
  id: string;
  title: string;
  photo: string;
  photoAlt: string;
  items: MenuItem[];
  extra?: string;
};

export const menu: MenuGroup[] = [
  {
    id: "coffee",
    title: "Кофе",
    photo: "/photos/latte-top.webp",
    photoAlt: "Капучино с латте-артом в красной чашке",
    items: [
      { name: "Эспрессо", price: "140" },
      { name: "Американо", price: "140" },
      { name: "Капучино", price: "200 / 230", note: "S / L" },
      { name: "Латте", price: "230" },
      { name: "Флэт уайт", price: "220" },
      { name: "Раф", price: "250" },
      { name: "Фильтр", price: "180" },
      { name: "Матча", price: "230" },
    ],
  },
  {
    id: "drinks",
    title: "Чай и какао",
    photo: "/photos/red-cup-plants.webp",
    photoAlt: "Напиток в красной чашке на столике у растений",
    items: [
      { name: "Какао", price: "200" },
      { name: "Чай листовой", price: "150" },
    ],
    extra: "Также: бамбл, айс-кофе, молочные коктейли, горячий шоколад и всё — с собой.",
  },
  {
    id: "desserts",
    title: "Десерты",
    photo: "/photos/desserts-top.webp",
    photoAlt: "Десерты Нонны на тарелке",
    items: [
      { name: "Трайфл «Тирамису»", price: "350" },
      { name: "Эклер «Наполеон»", price: "220" },
      { name: "Тарталетки: тирамису, сникерс, фисташка", price: "200" },
      { name: "Торт «Медовик»", price: "200" },
      { name: "Торт «Сникерс»", price: "200" },
    ],
  },
  {
    id: "savory",
    title: "Пицца и панини",
    photo: "/photos/pizza-top.webp",
    photoAlt: "Кусочек пиццы с ветчиной и грибами",
    items: [
      { name: "Панини: ветчина, капрезе, пеперони", price: "320" },
      { name: "Пицца: салями-оливки, тунец, цыганская", price: "320" },
      { name: "Круассан с ветчиной и сыром", price: "150" },
    ],
  },
  {
    id: "pastry",
    title: "Выпечка",
    photo: "/photos/pastry-basket.webp",
    photoAlt: "Корзинка со свежей выпечкой",
    items: [
      { name: "Круассан", price: "120" },
      { name: "Слойка с творогом", price: "150" },
      { name: "Сочник", price: "100" },
      { name: "Кольцо ореховое", price: "100" },
      { name: "Кантучи", price: "100" },
      { name: "Печенье шоколадное", price: "100" },
    ],
  },
];
