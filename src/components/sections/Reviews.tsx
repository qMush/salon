import { reviews } from "@/lib/content";

export function Reviews() {
  return (
    <section id="reviews" data-bg="#F6EFEA" className="relative py-28 md:py-44">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-6 md:mb-24 md:flex-row md:items-end">
          <div>
            <p data-reveal className="kicker mb-8 flex items-center gap-4"><span className="gold-line w-12" /> Отзывы</p>
            <h2 data-split className="display text-[clamp(3rem,8vw,8.5rem)] text-plum">
              Слова <em className="italic text-lavender-deep">гостей</em>
            </h2>
          </div>
          <p data-reveal className="inline-flex items-center gap-3 self-start rounded-full border border-lavender/50 px-4 py-2 text-[0.72rem] uppercase tracking-[0.2em] text-lavender-deep md:self-end">
            <span className="h-1.5 w-1.5 rounded-full bg-lavender-deep" /> Пример — отзывы для демонстрации
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
          {reviews.map((r, i) => (
            <li key={r.name} data-reveal={(i % 2) * 0.12} className={i % 2 ? "md:mt-28" : ""}>
              <figure className="relative border-t border-gold/40 pt-10">
                <span aria-hidden className="absolute -top-7 left-0 font-serif text-[5.5rem] leading-none text-gold/70">“</span>
                <blockquote className="font-serif text-[1.45rem] font-light italic leading-snug text-plum md:text-[1.85rem]">
                  {r.text}
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="font-serif text-[1.25rem] text-plum">{r.name}</span>
                  <span className="kicker">{r.service}</span>
                  <span className="rounded-full bg-lavender-mist px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-lavender-deep">пример</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
