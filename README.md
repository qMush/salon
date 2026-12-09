# Лаванда — сайт салона красоты

Next.js 15 (статический экспорт) · Tailwind · GSAP (ScrollTrigger, SplitText) · Lenis · Framer Motion.

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # оптимизирует фото и собирает статику в out/
```

Папку `out/` можно залить на любой статический хостинг (Netlify, Vercel, GitHub Pages, обычный nginx).

## Что заменить перед публикацией

| Где | Что |
|---|---|
| `src/lib/site.ts` | город (`[ГОРОД]`), номер WhatsApp, телефон, адрес, Instagram, часы, строка для карты |
| `.env` → `NEXT_PUBLIC_SITE_URL` | домен сайта: нужен для абсолютных ссылок Open Graph |
| `src/lib/content.ts` | услуги и цены, мастера, работы портфолио, акции, отзывы (сейчас помечены как «пример») |
| `assets/src/*.jpg` | фото (сейчас из Unsplash). Имя файла = ключ в `content.ts` |
| `public/og.jpg` | превью для соцсетей; удалите файл, и при следующей сборке он сгенерируется заново из `hero.jpg` |

## Как устроено

- **Фото**: `scripts/optimize-images.mjs` делает AVIF и WebP в размерах 480–2400 px, а также blur-заглушки, и пишет `src/data/images.json`. Компонент `Img` отдаёт `<picture>` с `srcset/sizes`. Повторно обрабатываются только изменённые файлы.
- **Прелоадер**: контуры шрифта Marck Script для слова «Лаванда» лежат в `src/data/signature.json` (их генерирует `scripts/gen-signature.mjs`).
- **Анимации появления** задаются data-атрибутами (`data-split`, `data-reveal`, `data-clip`, `data-parallax`, `data-bg`), а обрабатывает их `src/components/Reveals.tsx`.
- **Режимы**: `MQ.full` (десктоп с мышью) включает всё; `MQ.lite` (телефоны и планшеты) отключает курсор, закрепление галереи, плавающие фото и реакцию на мышь; при `prefers-reduced-motion` анимаций и Lenis нет совсем.
- **Запись**: любая кнопка «Записаться» открывает `wa.me/<номер>?text=Здравствуйте, хочу записаться на …`, а в строках услуг и акций вместо «…» подставляется название услуги.
