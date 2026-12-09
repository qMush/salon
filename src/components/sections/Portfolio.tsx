"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { portfolio } from "@/lib/content";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { images, srcSet, src } from "@/lib/images";
import { useApp } from "../Providers";
import { Img } from "../Img";

// journal rhythm: widths / vertical offsets per card
const LAYOUT = [
  "w-[72vw] md:w-[30vw] md:self-start",
  "w-[60vw] md:w-[22vw] md:self-end md:mb-[4vh]",
  "w-[72vw] md:w-[26vw] md:self-center",
  "w-[60vw] md:w-[21vw] md:self-start md:mt-[6vh]",
  "w-[72vw] md:w-[28vw] md:self-end",
  "w-[60vw] md:w-[20vw] md:self-center",
  "w-[72vw] md:w-[27vw] md:self-start",
];

export function Portfolio() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Desktop: pin + horizontal scrub, cards unveil via clip-path as they enter
      mm.add(MQ.full, () => {
        const el = track.current!;
        root.current!.classList.add("is-pinned");
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.to(".pf-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
        gsap.utils.toArray<HTMLElement>(".pf-card").forEach((card) => {
          const mask = card.querySelector(".pf-mask");
          const img = card.querySelector("img");
          gsap.timeline({ scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 92%", toggleActions: "play none none none" } })
            .fromTo(mask, { clipPath: "inset(12% 100% 12% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" })
            .from(img, { scale: 1.4, duration: 2.2, ease: "expo.out" }, 0.15)
            .from(card.querySelectorAll(".pf-cap"), { autoAlpha: 0, y: 16, stagger: 0.08, duration: 1 }, 0.7);
        });
        return () => root.current?.classList.remove("is-pinned");
      });
      // Touch: native swipe, simple reveal
      mm.add(MQ.lite, () => {
        gsap.from(".pf-mask", {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.4,
          stagger: 0.12,
          ease: "expo.inOut",
          scrollTrigger: { trigger: track.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="portfolio" data-bg="#F2E9E2" className="relative overflow-hidden md:h-[100svh]">
      <div
        ref={track}
        className="flex h-full snap-x snap-mandatory scroll-px-5 items-stretch gap-6 overflow-x-auto px-5 pb-16 pt-28 [scrollbar-width:none] md:gap-[5vw] md:px-[6vw] [.is-pinned_&]:w-max [.is-pinned_&]:snap-none [.is-pinned_&]:overflow-visible md:pb-[10vh] md:pt-[16vh]"
      >
        {/* intro panel */}
        <div className="flex w-[80vw] shrink-0 snap-start flex-col justify-between md:w-[34vw]">
          <div>
            <p className="kicker mb-8 flex items-center gap-4"><span className="gold-line w-12" /> Портфолио</p>
            <h2 className="display text-[clamp(3rem,7.5vw,8rem)] text-plum">
              Наши <br /><em className="italic text-lavender-deep">работы</em>
            </h2>
          </div>
          <p className="mt-8 max-w-xs text-[0.95rem] leading-relaxed text-plum-soft">
            Живые результаты без фильтров. Листайте дальше, нажмите на фото, чтобы рассмотреть детали.
          </p>
        </div>

        {portfolio.map((p, i) => (
          <figure key={p.img} className={`pf-card flex shrink-0 snap-center flex-col ${LAYOUT[i % LAYOUT.length]}`}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              data-cursor="view"
              aria-label={`Открыть фото: ${p.title}`}
              className="pf-mask relative block aspect-[3/4] w-full overflow-hidden md:aspect-auto md:h-[52vh]"
            >
              {open !== i && (
                <motion.div layoutId={`pf-${i}`} className="absolute inset-0" transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
                  <Img name={p.img} alt={p.title} sizes="(min-width: 768px) 30vw, 72vw" className="block h-full" />
                </motion.div>
              )}
            </button>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4">
              <span className="pf-cap font-serif text-[1.35rem] italic text-plum">{p.title}</span>
              <span className="pf-cap kicker">{String(i + 1).padStart(2, "0")} · {p.tag}</span>
            </figcaption>
          </figure>
        ))}
        <div className="w-px shrink-0 md:w-[4vw]" />
      </div>

      <div aria-hidden className="absolute bottom-8 left-[6vw] right-[6vw] hidden h-px bg-gold/20 [.is-pinned_&]:block">
        <div className="pf-progress h-full origin-left scale-x-0 bg-gold" />
      </div>

      <Lightbox index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}

function Lightbox({ index, onClose, onIndex }: { index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const { lenis } = useApp();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const n = portfolio.length;
  const step = useCallback((d: number) => index !== null && onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    if (index === null) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", key);
    return () => {
      removeEventListener("keydown", key);
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [index, lenis, onClose, step]);

  const item = index !== null ? portfolio[index] : null;
  const meta = item ? images[item.img] : null;

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {item && meta && (
        <motion.div
          key="lb"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[90] flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.9 } }}
        >
          <motion.div
            className="absolute inset-0 bg-powder/95 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.6 } }}
            exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.2 } }}
          />
          <motion.div
            key={index}
            layoutId={`pf-${index}`}
            className="relative overflow-hidden shadow-[0_40px_120px_-30px_rgba(59,44,63,0.45)]"
            style={{
              aspectRatio: `${meta.w} / ${meta.h}`,
              width: `min(88vw, calc(80svh * ${meta.w / meta.h}))`,
            }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <picture>
              <source type="image/avif" srcSet={srcSet(item.img, "avif")} sizes="90vw" />
              <img src={src(item.img, 1800)} srcSet={srcSet(item.img, "webp")} sizes="90vw" alt={item.title}
                className="h-full w-full object-cover" style={{ backgroundImage: `url(${meta.blur})`, backgroundSize: "cover" }} />
            </picture>
          </motion.div>

          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.5 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <div>
              <p className="kicker">{item.tag}</p>
              <p className="font-serif text-[1.8rem] italic text-plum md:text-[2.4rem]">{item.title}</p>
            </div>
            <div className="pointer-events-auto flex items-center gap-3">
              <button type="button" onClick={() => step(-1)} aria-label="Предыдущее фото"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 text-plum transition-colors hover:bg-plum hover:text-cream">←</button>
              <span className="w-14 text-center font-serif text-lg text-plum">{(index ?? 0) + 1} / {n}</span>
              <button type="button" onClick={() => step(1)} aria-label="Следующее фото"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 text-plum transition-colors hover:bg-plum hover:text-cream">→</button>
            </div>
          </motion.div>

          <motion.button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="absolute right-5 top-5 flex h-12 items-center gap-3 text-[0.7rem] uppercase tracking-widest2 text-plum md:right-10 md:top-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.4 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            Закрыть <span className="text-2xl leading-none">×</span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
