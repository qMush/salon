// ───────────────────────────────────────────────────────────────
//  Все контактные данные салона — в одном месте. Замените плейсхолдеры.
// ───────────────────────────────────────────────────────────────
export const site = {
  name: "Лаванда",
  city: "Усть-Каменогорск",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lavanda-salon.ru",
  description:
    "Салон красоты «Лаванда»: волосы, ногти, брови и ресницы, уход за лицом. Бережно, точно, со вкусом.",
  /** Номер WhatsApp в международном формате, только цифры */
  whatsapp: "70000000000",
  phone: "+7 (000) 000-00-00",
  phoneHref: "tel:+70000000000",
  instagram: "lavanda.salon",
  address: "ул. Цветочная, 12",
  hours: [
    { d: "Пн — Пт", t: "10:00 — 21:00" },
    { d: "Сб — Вс", t: "10:00 — 20:00" },
  ],
  /** Поисковая строка для карты (Яндекс) */
  mapQuery: "Усть-Каменогорск, ул. Цветочная, 12",
};

export const instagramUrl = `https://instagram.com/${site.instagram}`;

/** Ссылка WhatsApp с текстом «Здравствуйте, хочу записаться на …» */
export function waLink(service?: string) {
  const text = `Здравствуйте, хочу записаться на ${service ?? "…"}`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
