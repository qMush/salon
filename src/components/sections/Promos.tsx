import { promos } from "@/lib/content";
import { Img } from "../Img";
import { BookButton } from "../BookButton";

export function Promos() {
  const [main, ...rest] = promos;
  return (
    <section id="promo" data-bg="#F3E7E2" className="relative py-28 md:py-44">
      <div className="container-x">
        <p data-reveal className="kicker mb-8 flex items-center gap-4"><span className="gold-line w-12" /> Акции</p>
        <h2 data-split className="display mb-16 text-[clamp(3rem,8vw,8.5rem)] text-plum md:mb-24">
          Особые <em className="italic text-lavender-deep">поводы</em>
        </h2>

        <div className="grid grid-cols-12 gap-x-6 gap-y-16">
          {/* hero offer — copy overlaps the photo */}
          <article className="relative col-span-12 md:col-span-7">
            <div data-clip data-cursor="view" className="aspect-[4/5] overflow-hidden md:aspect-[5/6]">
              <Img name={main.img} alt="Лавандовое поле на закате" sizes="(min-width: 768px) 58vw, 100vw" className="block h-full" />
            </div>
            <div data-reveal className="relative -mt-28 ml-auto w-[88%] bg-cream/90 p-7 backdrop-blur-sm md:absolute md:-right-[22%] md:bottom-14 md:mt-0 md:w-[62%] md:p-10">
              <span aria-hidden className="absolute inset-3 border border-gold/40" />
              <p className="kicker relative">{main.kicker}</p>
              <p className="display relative mt-3 text-[clamp(4rem,8vw,7.5rem)] italic text-lavender-deep">{main.value}</p>
              <h3 className="relative mt-2 font-serif text-[2rem] text-plum">{main.title}</h3>
              <p className="relative mt-3 text-[0.95rem] leading-relaxed text-plum-soft">{main.text}</p>
              <BookButton service={main.book} className="relative mt-7" />
            </div>
          </article>

          <div className="col-span-12 flex flex-col gap-16 md:col-span-4 md:col-start-9 md:pt-[38vh]">
            {rest.map((p, i) => (
              <article key={p.title} data-reveal={i * 0.1} className="group">
                <div className="flex items-end gap-5">
                  <div data-cursor="view" className="arch aspect-[3/4] w-[42%] shrink-0 overflow-hidden">
                    <Img name={p.img} alt="" sizes="(min-width: 768px) 14vw, 40vw" className="block h-full"
                      imgClassName="transition-transform duration-[1.6s] ease-silk group-hover:scale-110" />
                  </div>
                  <p className="display text-[clamp(2.8rem,4.5vw,4.4rem)] italic text-lavender-deep">{p.value}</p>
                </div>
                <span className="gold-line mt-6 w-full" />
                <p className="kicker mt-5">{p.kicker}</p>
                <h3 className="mt-2 font-serif text-[1.8rem] text-plum">{p.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-plum-soft">{p.text}</p>
                <BookButton service={p.book} variant="text" className="mt-5" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
