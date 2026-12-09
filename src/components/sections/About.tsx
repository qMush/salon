import { Img } from "../Img";

const FACTS = [
  { n: "10", t: "лет заботы о красоте" },
  { n: "12", t: "мастеров с авторским взглядом" },
  { n: "4", t: "направления: волосы, ногти, взгляд, кожа" },
];

export function About() {
  return (
    <section id="about" data-bg="#F6EFEA" className="relative py-28 md:py-44">
      <div className="container-x grid grid-cols-12 gap-x-5 gap-y-16">
        {/* heading floats over the image on desktop */}
        <div className="relative z-10 col-span-12 md:col-span-7 md:col-start-1 md:row-start-1 md:pt-24">
          <p data-reveal className="kicker mb-8 flex items-center gap-4">
            <span className="gold-line w-12" /> О салоне
          </p>
          <h2 data-split className="display text-[clamp(2.8rem,7vw,7.6rem)] text-plum">
            Место, где время <em className="italic text-lavender-deep">замедляется</em>
          </h2>
        </div>

        <figure
          className="relative col-span-12 md:col-span-6 md:col-start-7 md:row-span-2 md:row-start-1"
          data-cursor="view"
        >
          <span aria-hidden className="absolute -right-3 -top-3 h-full w-full border border-gold/40 md:-right-5 md:-top-5" />
          <div data-clip className="relative aspect-[4/5] overflow-hidden">
            <div data-parallax="6" className="absolute inset-x-0 -top-[7.5%] h-[115%]">
              <Img name="about-interior" alt="Интерьер салона: пудровое кресло и зеркала" sizes="(min-width: 768px) 50vw, 100vw" className="block h-full" />
            </div>
          </div>
          <figcaption className="kicker mt-4 text-right">Интерьер · зал стилистов</figcaption>
        </figure>

        <div className="col-span-12 grid grid-cols-12 gap-5 md:col-span-6 md:row-start-2">
          <div className="relative col-span-6 -mt-4 md:col-span-6 md:-mt-10" data-cursor="view">
            <div data-clip className="arch aspect-[3/4] overflow-hidden">
              <Img name="about-detail" alt="Кисть с пудровыми румянами" sizes="(min-width: 768px) 25vw, 50vw" className="block h-full" />
            </div>
          </div>
          <div className="col-span-6 flex flex-col justify-end gap-6 md:col-span-6">
            <p data-reveal className="font-serif text-[1.35rem] leading-snug text-plum md:text-[1.6rem]">
              «Лаванда» — это камерный салон для тех, кто ценит <em className="italic">тонкость</em>, а не громкость.
            </p>
            <p data-reveal="0.1" className="text-[0.95rem] leading-relaxed text-plum-soft">
              Мы работаем на профессиональной косметике, стерилизуем инструменты по медицинским стандартам и всегда
              начинаем с разговора: что вам нравится, как вы живёте, сколько времени готовы уделять себе дома.
            </p>
          </div>
        </div>

        <dl className="col-span-12 mt-8 grid grid-cols-1 gap-10 border-t border-gold/30 pt-12 sm:grid-cols-3 md:mt-20">
          {FACTS.map((f, i) => (
            <div key={f.n} data-reveal={i * 0.12} className="flex items-baseline gap-5">
              <dt className="display text-[clamp(3.5rem,6vw,6rem)] italic text-lavender-deep">{f.n}</dt>
              <dd className="max-w-[12rem] text-[0.85rem] leading-relaxed text-plum-soft">{f.t}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
