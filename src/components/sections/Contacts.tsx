import { instagramUrl, site, waLink } from "@/lib/site";
import { BookButton } from "../BookButton";

export function Contacts() {
  const map = `https://yandex.ru/map-widget/v1/?text=${encodeURIComponent(site.mapQuery)}&z=16`;
  return (
    <section id="contacts" data-bg="#EFE5E9" className="relative pb-16 pt-28 md:pt-44">
      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-16">
        <div className="col-span-12 lg:col-span-5">
          <p data-reveal className="kicker mb-8 flex items-center gap-4"><span className="gold-line w-12" /> Контакты</p>
          <h2 data-split className="display text-[clamp(3rem,7vw,7.5rem)] text-plum">
            Ждём вас <em className="italic text-lavender-deep">в гости</em>
          </h2>

          <dl className="mt-14 grid gap-8">
            <div data-reveal>
              <dt className="kicker">Адрес</dt>
              <dd className="mt-2 font-serif text-[1.6rem] leading-snug text-plum">{site.city}, {site.address}</dd>
            </div>
            <div data-reveal>
              <dt className="kicker">Телефон</dt>
              <dd className="mt-2 font-serif text-[1.6rem] text-plum">
                <a href={site.phoneHref} className="underline decoration-gold/50 underline-offset-[6px] transition-colors hover:text-lavender-deep">{site.phone}</a>
              </dd>
            </div>
            <div data-reveal>
              <dt className="kicker">Часы работы</dt>
              <dd className="mt-2 grid gap-1 font-serif text-[1.3rem] text-plum">
                {site.hours.map((h) => (
                  <span key={h.d} className="flex max-w-xs justify-between gap-6"><span>{h.d}</span><span>{h.t}</span></span>
                ))}
              </dd>
            </div>
          </dl>

          <div data-reveal className="mt-12 flex flex-wrap items-center gap-6">
            <BookButton />
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-[0.72rem] uppercase tracking-widest2 text-plum">
              <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.3">
                <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
              </svg>
              <span className="relative">
                @{site.instagram}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-700 ease-silk group-hover:scale-x-100" />
              </span>
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="text-[0.72rem] uppercase tracking-widest2 text-plum-soft hover:text-plum">
              WhatsApp
            </a>
          </div>
        </div>

        <div className="relative col-span-12 lg:col-span-6 lg:col-start-7">
          <span aria-hidden className="absolute -left-4 -top-4 hidden h-full w-full border border-gold/40 lg:block" />
          <div data-clip className="relative aspect-[4/5] overflow-hidden bg-nude sm:aspect-[4/3] lg:aspect-[4/5]">
            <iframe
              title={`Карта: салон «${site.name}», ${site.city}, ${site.address}`}
              src={map}
              loading="lazy"
              className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.85)_sepia(0.25)_contrast(0.95)_brightness(1.04)]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
