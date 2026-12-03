// Facts only from veon/client.json (ids in comments) and prices checked on live product pages (site/CONTENT-SOURCES.md).
import type { ImageMetadata } from "astro";
import drimLait from "../assets/products/drim-lait.jpg";
import newYork from "../assets/products/new-york.jpg";
import drimTakhta from "../assets/products/drim-takhta.jpg";
import justin from "../assets/products/justin.jpg";
import fanni from "../assets/products/fanni.jpg";
import veronika from "../assets/products/veronika.jpg";
import vetlanda from "../assets/products/vetlanda.jpg";
import markus from "../assets/products/markus.jpg";
import vilma from "../assets/products/vilma.jpg";
import makar from "../assets/products/makar.jpg";
import smart from "../assets/products/smart.png";
import damiano from "../assets/products/damiano.jpg";

export const FUTURE = "Розділ у розробці";

// company.contacts.phones / messengers / emails
export const phone = { label: "(098) 517 86 25", href: "tel:+380985178625" };
export const viber = { label: "Viber", href: "viber://chat?number=%2B380985178625" };
export const phones = [
  { label: "(098) 517 86 25", href: "tel:+380985178625", note: "Kyivstar, також Viber" },
  { label: "(093) 878 10 80", href: "tel:+380938781080", note: "lifecell" },
  { label: "(099) 326 22 68", href: "tel:+380993262268", note: "Vodafone" },
  { label: "(067) 937 62 77", href: "tel:+380679376277", note: "відділ у ТЦ «Будинок меблів»" },
];
export const email = { label: "info@mebli-bristol.com.ua", href: "mailto:info@mebli-bristol.com.ua" };
// socials (both confirmed)
export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/meblibristol/" },
  { label: "Facebook", href: "https://www.facebook.com/meblibristol" },
];

const map = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// company.contacts.addresses
export const showrooms = [
  {
    id: "sokilnyky",
    name: "Магазин «Bristol Стрийська»",
    place: "с. Сокільники",
    street: "вул. Стрийська, 4",
    landmark: "Дорога на King Cross Leopolis",
    hours: [{ days: "Пн–нд", time: "10:00–19:00" }],
    short: "Сокільники, щодня 10⁠–⁠19",
    phone: phones[0],
    map: map("Сокільники, вул. Стрийська, 4, Львівська область"),
  },
  {
    id: "lubinska",
    name: "Відділ Bristol у ТЦ «Будинок меблів»",
    place: "м. Львів",
    street: "вул. Любінська, 92",
    landmark: "ТЦ «Будинок меблів», 2-й поверх",
    hours: [
      { days: "Пн–пт", time: "10:00–18:30" },
      { days: "Сб", time: "10:00–16:30" },
    ],
    short: "Любінська, 92, пн⁠–⁠сб",
    phone: phones[3],
    map: map("Львів, вул. Любінська, 92, ТЦ Будинок меблів"),
  },
];

export const nav = [
  { id: "catalog", label: "Каталог" },
  { id: "sale", label: "Розпродаж" },
  { id: "brands", label: "Виробники" },
  { id: "showrooms", label: "Шоуруми" },
  { id: "delivery", label: "Доставка" },
  { id: "guarantee", label: "Гарантія" },
  { id: "contacts", label: "Контакти" },
];

export interface Product {
  name: string;
  image: ImageMetadata;
  alt: string;
}

export interface Room {
  id: string;
  name: string;
  subs: string[];
  product?: Product;
  area: string;
  door: "bottom" | "right" | "left" | "top";
}

// company.products_services — 10 sections named as rooms
export const rooms: Room[] = [
  { id: "bedroom", name: "Спальня", subs: ["Двоспальні ліжка", "Односпальні ліжка", "Подіуми"], area: "bed", door: "bottom",
    product: { name: "Ліжко Макар 160×200", image: makar, alt: "Сіре м'яке ліжко Макар 160×200 з білою постіллю" } },
  { id: "living", name: "Вітальня", subs: ["Стінки", "Модульні вітальні", "Стінки під ТВ"], area: "liv", door: "bottom",
    product: { name: "Вітальня Вероніка, БРВ", image: veronika, alt: "Вітальня Вероніка: тумба під ТВ і навісні полиці в кольорі дуба й білого" } },
  { id: "soft", name: "М'які меблі", subs: ["Кутові дивани", "Дивани", "Крісла"], area: "sof", door: "bottom",
    product: { name: "Кутовий диван Смарт, ВНД", image: smart, alt: "Сірий кутовий диван Смарт" } },
  { id: "hall", name: "Передпокій", subs: ["Комплекти", "Вішалки", "Дзеркала", "Тумби для взуття"], area: "hal", door: "top",
    product: { name: "Передпокій Ветланда, Гербор", image: vetlanda, alt: "Передпокій Ветланда з вішалкою і тумбою" } },
  { id: "mattress", name: "Матраци", subs: ["Ортопедичні", "Топпери", "Каркаси"], area: "mat", door: "top",
    product: { name: "Матрац Damiano", image: damiano, alt: "Матрац Damiano у розрізі з пружинним блоком" } },
  { id: "wardrobe", name: "Шафи", subs: ["Шафи-купе", "Пенали", "Шафи-вітрини"], area: "war", door: "top",
    product: { name: "Шафа-купе Вільма, Міромарк", image: vilma, alt: "Шафа-купе Вільма з графітовими і дзеркальними дверима" } },
  { id: "chest", name: "Комоди та тумби", subs: ["Комоди", "Тумби під ТВ", "Приліжкові тумби"], area: "dre", door: "top",
    product: { name: "Комод Маркус, БРВ", image: markus, alt: "Білий комод Маркус на чотири шухляди" } },
  { id: "kids", name: "Дитяча", subs: ["Модульні меблі", "Дитячі дивани", "Ліжка"], area: "kid", door: "top" },
  { id: "tables", name: "Столи та стільці", subs: ["Обідні комплекти", "Письмові столи", "Журнальні столи", "Стільці"], area: "tab", door: "top" },
  { id: "office", name: "Меблі для офісу", subs: ["Комп'ютерні столи", "Офісні м'які меблі"], area: "off", door: "top" },
];

export interface SaleItem {
  name: string;
  maker: string;
  price: number;
  old: number;
  dims: { label: string; value: string }[];
  image: ImageMetadata;
  alt: string;
}

// Prices verified on the live product pages on 2026-12-03 (CONTENT-SOURCES.md)
export const heroItem: SaleItem = {
  name: "Ліжко Дрім Лайт 160×200 з металевим каркасом",
  maker: "ВНД Луцьк",
  price: 14902,
  old: 17954,
  dims: [
    { label: "Ширина", value: "172 см" },
    { label: "Висота", value: "110 см" },
    { label: "Довжина", value: "212 см" },
  ],
  image: drimLait,
  alt: "Ліжко Дрім Лайт 160×200 зі світлим м'яким узголів'ям і зеленим покривалом",
};

export const saleItems: SaleItem[] = [
  {
    name: "Диван Джастін, тканина Терра 02 Фог",
    maker: "ВНД Луцьк",
    price: 21099,
    old: 27401,
    dims: [
      { label: "Довжина", value: "170 см" },
      { label: "Глибина", value: "98 см" },
      { label: "Висота", value: "78 см" },
    ],
    image: justin,
    alt: "Світло-сірий диван Джастін у вітальні",
  },
  {
    name: "Ліжко Нью-Йорк 160×200 з металевим каркасом",
    maker: "ВНД Луцьк",
    price: 15851,
    old: 21714,
    dims: [
      { label: "Ширина", value: "173 см" },
      { label: "Висота", value: "114 см" },
      { label: "Довжина", value: "207 см" },
    ],
    image: newYork,
    alt: "Ліжко Нью-Йорк зі світлим стьобаним узголів'ям у шоурумі",
  },
  {
    name: "Ліжко Дрім-тахта 80×200 з матрацом",
    maker: "ВНД Луцьк",
    price: 13959,
    old: 18612,
    dims: [
      { label: "Ширина", value: "93 см" },
      { label: "Висота", value: "91 см" },
      { label: "Довжина", value: "210 см" },
    ],
    image: drimTakhta,
    alt: "Світла ліжко-тахта Дрім зі стьобаною спинкою",
  },
  {
    name: "Кут Фанні",
    maker: "ВНД Луцьк",
    price: 21724,
    old: 23359,
    dims: [
      { label: "Довжина", value: "227 см" },
      { label: "Глибина", value: "150 см" },
      { label: "Висота", value: "90 см" },
    ],
    image: fanni,
    alt: "Сірий кутовий диван Фанні в торговому залі",
  },
];

// W-F004: 14 names from the «Виробники» page
export const brands = [
  "БРВ меблі", "Меблі Міромарк", "ВМВ Холдинг", "Меблі VINADI", "Гербор", "Світ Меблів", "Дрімка",
  "Сокме", "ВНД", "Шик Галичина", "Sleep & Fly", "Ultima Sleep", "MebiGrand", "Twinsann",
];

// company.geography[1]
export const regionCities = [
  "Стрий", "Дрогобич", "Калуш", "Трускавець", "Броди", "Новий Розділ", "Червоноград",
  "Самбір", "Борислав", "Новояворівськ", "Золочів", "Сокаль", "Городок", "Жовква",
];

export const uah = (n: number) => `${n.toLocaleString("uk-UA").replace(/\s/g, " ")} грн`;
export const off = (price: number, old: number) => Math.round((1 - price / old) * 100);
