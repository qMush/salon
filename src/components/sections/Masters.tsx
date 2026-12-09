import { masters } from "@/lib/content";
import { Img } from "../Img";

const OFFSET = ["", "md:mt-32", "md:mt-12", "md:mt-44"];

export function Masters() {
  return (
    <section id="masters" data-bg="#F5EDE7" className="relative py-28 md:py-44">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-8 md:mb-8 md:flex-row md:items-end">
          <div>
            <p data-reveal className="kicker mb-8 flex items-center gap-4"><span className="gold-line w-12" /> Команда</p>
            <h2 data-split className="display text-[clamp(3rem,8vw,8.5rem)] text-plum">
              Мастера <em className="italic text-lavender-deep">с почерком</em>
            </h2>
          </div>
          <p data-reveal="0.1" className="max-w-xs text-[0.95rem] leading-relaxed text-plum-soft">
            Наведите на портрет, чтобы услышать, во что верит каждый мастер.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {masters.map((m, i) => (
            <li key={m.name} data-reveal={(i % 4) * 0.1} className={`master-card group ${OFFSET[i]}`}>
              <div tabIndex={0} data-cursor="view" className="relative overflow-hidden outline-none">
                <div data-clip className={`aspect-[3/4] overflow-hidden ${i % 2 ? "arch" : ""}`}>
                  <Img name={m.img} alt={`${m.name}, ${m.role.toLowerCase()}`} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="block h-full" imgClassName="transition-transform duration-[1.6s] ease-silk group-hover:scale-[1.06]" />
                </div>
                <div aria-hidden className="master-veil absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/25 to-transparent" />
                <blockquote className="master-quote absolute inset-x-0 bottom-0 p-6">
                  <span aria-hidden className="block font-serif text-5xl leading-none text-gold-light">“</span>
                  <p className="font-serif text-[1.3rem] italic leading-snug text-cream md:text-[1.4rem]">{m.quote}</p>
                </blockquote>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-3 border-t border-gold/30 pt-4">
                <h3 className="font-serif text-[1.6rem] leading-tight text-plum">{m.name}</h3>
                <span className="font-sans text-[0.7rem] text-gold">0{i + 1}</span>
              </div>
              <p className="kicker mt-1">{m.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
