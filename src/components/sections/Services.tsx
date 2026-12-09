"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories } from "@/lib/content";
import { waLink } from "@/lib/site";
import { gsap } from "@/lib/gsap";
import { Img } from "../Img";

const ease = [0.22, 1, 0.36, 1] as const;

export function Services() {
  const [tab, setTab] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [fine, setFine] = useState(false);
  const floatEl = useRef<HTMLDivElement>(null);
  const disp = useRef<SVGFEDisplacementMapElement>(null);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const cat = categories[tab];

  useEffect(() => {
    const mq = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    setFine(mq.matches);
  }, []);

  // Floating preview that trails the cursor; velocity drives tilt + liquid distortion
  useEffect(() => {
    if (!fine) return;
    const el = floatEl.current!;
    const map = disp.current!;
    gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.6 });
    const qx = gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" });
    const qy = gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" });
    let mx = 0, px = 0, rot = 0, amt = 0;
    const move = (e: PointerEvent) => { mx = e.clientX; qx(e.clientX); qy(e.clientY); };
    const tick = () => {
      const v = mx - px;
      px = mx;
      rot += (gsap.utils.clamp(-14, 14, v * 0.45) - rot) * 0.12;
      amt += (Math.min(70, Math.abs(v) * 2.2) - amt) * 0.15;
      gsap.set(el, { rotate: rot, skewX: rot * 0.6 });
      map.setAttribute("scale", amt.toFixed(1));
    };
    addEventListener("pointermove", move, { passive: true });
    gsap.ticker.add(tick);
    return () => { removeEventListener("pointermove", move); gsap.ticker.remove(tick); };
  }, [fine]);

  useEffect(() => {
    if (!fine) return;
    gsap.to(floatEl.current, {
      autoAlpha: hover === null ? 0 : 1,
      scale: hover === null ? 0.6 : 1,
      duration: hover === null ? 0.5 : 0.8,
      ease: hover === null ? "power3.in" : "expo.out",
      overwrite: "auto",
    });
  }, [hover, fine]);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const n = (i + d + categories.length) % categories.length;
    setTab(n);
    tabsRef.current[n]?.focus();
  };

  return (
    <section id="services" data-bg="#EFE5E9" className="relative py-28 md:py-44">
      <div className="container-x">
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 md:col-span-8">
            <p data-reveal className="kicker mb-8 flex items-center gap-4"><span className="gold-line w-12" /> Услуги и цены</p>
            <h2 data-split className="display text-[clamp(3rem,8vw,8.5rem)] text-plum">
              Меню <em className="italic text-lavender-deep">красоты</em>
            </h2>
          </div>
          <p data-reveal="0.15" className="col-span-12 self-end text-[0.95rem] leading-relaxed text-plum-soft md:col-span-4">
            Выберите направление и наведите на услугу. Нажмите на строку — откроется WhatsApp с готовым сообщением.
          </p>
        </div>

        {/* tabs */}
        <div role="tablist" aria-label="Направления" data-reveal
          className="-mx-5 mt-16 flex gap-8 overflow-x-auto border-b border-gold/30 px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 md:mt-24 md:gap-14">
          {categories.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => { tabsRef.current[i] = el; }}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={tab === i}
              aria-controls={`panel-${c.id}`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`relative shrink-0 pb-5 font-serif text-[1.35rem] transition-colors duration-500 md:text-[1.7rem] ${
                tab === i ? "italic text-plum" : "text-plum/45 hover:text-plum/80"
              }`}
            >
              {c.title}
              {tab === i && <motion.span layoutId="tab-ink" className="absolute -bottom-px left-0 h-[2px] w-full bg-lavender-deep" />}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id}
            role="tabpanel"
            id={`panel-${cat.id}`}
            aria-labelledby={`tab-${cat.id}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.9, ease } }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.35, ease: "easeIn" } }}
          >
            <p className="mt-10 max-w-xl font-serif text-[1.25rem] italic leading-snug text-plum-soft md:text-[1.45rem]">{cat.lead}</p>
            <ul className="mt-10" onMouseLeave={() => setHover(null)}>
              {cat.items.map((s, i) => (
                <motion.li
                  key={s.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.1 + i * 0.08, duration: 1, ease } }}
                  className="border-b border-gold/25"
                >
                  <a
                    href={waLink(s.book)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.name}, ${s.price}. Записаться через WhatsApp`}
                    onMouseEnter={() => setHover(i)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    data-cursor="hide"
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 py-7 md:grid-cols-[3.5rem_1fr_7rem_9rem_10rem] md:gap-x-8 md:py-9"
                  >
                    <span className="hidden font-sans text-[0.7rem] text-gold md:block">0{i + 1}</span>
                    {/* touch: small inline photo instead of the floating one */}
                    <span className="h-16 w-12 overflow-hidden rounded-t-full md:hidden">
                      <Img name={s.img} alt="" sizes="48px" className="block h-full" />
                    </span>
                    <span className="min-w-0">
                      <span className={`block font-serif text-[clamp(1.6rem,4.6vw,4.2rem)] font-light leading-[1.02] text-plum transition-[transform,color] duration-700 ease-silk ${hover === i ? "md:translate-x-6 md:italic md:text-lavender-deep" : ""} ${hover !== null && hover !== i ? "md:text-plum/35" : ""}`}>
                        {s.name}
                      </span>
                      {s.note && <span className="mt-1 block font-serif text-[1rem] italic text-plum-soft md:text-[1.15rem]">{s.note}</span>}
                      <span className="mt-2 block text-[0.8rem] text-plum-soft md:hidden">{s.time} · <span className="text-plum">{s.price}</span></span>
                    </span>
                    <span className="hidden text-[0.8rem] uppercase tracking-[0.18em] text-plum-soft md:block">{s.time}</span>
                    <span className="hidden font-serif text-[1.5rem] text-plum md:block">{s.price}</span>
                    <span className="text-right text-[0.68rem] uppercase tracking-widest2 text-plum transition-transform duration-700 ease-silk group-hover:translate-x-1">
                      <span className="hidden md:inline">Записаться </span>→
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
        <p className="mt-10 text-[0.8rem] text-plum-soft">Цены ориентировочные — итоговая стоимость зависит от длины, густоты и сложности и согласуется до начала работы.</p>
      </div>

      {/* floating preview (desktop only) */}
      {fine && (
        <>
          <svg aria-hidden width="0" height="0" className="absolute">
            <filter id="svc-distort" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.008 0.025" numOctaves="1" seed="4" />
              <feDisplacementMap ref={disp} in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>
          <div ref={floatEl} aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 h-[380px] w-[290px]">
            <div className="relative h-full w-full overflow-hidden rounded-t-full shadow-[0_30px_80px_-20px_rgba(59,44,63,0.35)]"
              style={{ filter: "url(#svc-distort)" }}>
              {categories.flatMap((c) => c.items).map((s, k, all) => {
                if (all.findIndex((x) => x.img === s.img) !== k) return null;
                const active = hover !== null && cat.items[hover]?.img === s.img;
                return (
                  <div key={s.img} className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-silk ${active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}>
                    <Img name={s.img} alt="" sizes="290px" className="block h-full" />
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
