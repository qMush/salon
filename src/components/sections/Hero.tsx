"use client";

import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { useApp } from "../Providers";
import { Img } from "../Img";
import { BookButton } from "../BookButton";
import { site } from "@/lib/site";

const LINES: React.ReactNode[] = [
  <>Искусство</>,
  <em key="i" className="font-light italic text-lavender-deep">быть собой</em>,
  <>без усилий</>,
];

export function Hero() {
  const { ready, scrollTo } = useApp();
  const root = useRef<HTMLElement>(null);

  // Initial hidden state (set immediately, while the preloader covers the page)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.full}, ${MQ.lite}`, () => {
        gsap.set(".hero-line", { yPercent: 115, rotate: 2 });
        gsap.set(".hero-fade", { autoAlpha: 0, y: 24 });
        gsap.set(".hero-media", { scale: 1.22 });
        gsap.set(".hero-rule", { scaleX: 0 });
      });
    },
    { scope: root },
  );

  // Play once the curtain lifts
  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add({ full: MQ.full, lite: MQ.lite }, (ctx) => {
        const lite = ctx.conditions?.lite;
        const tl = gsap.timeline();
        tl.to(".hero-media", { scale: 1, duration: lite ? 2.4 : 4.2, ease: "power2.out" }, 0)
          .to(".hero-line", { yPercent: 0, rotate: 0, duration: 1.5, stagger: 0.14, ease: "expo.out" }, 0.25)
          .to(".hero-rule", { scaleX: 1, duration: 1.4, ease: "expo.inOut" }, 0.6)
          .to(".hero-fade", { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1 }, 0.9);

        // gentle parallax while leaving the hero
        if (!lite) {
          gsap.to(".hero-parallax", {
            yPercent: 14,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });
          gsap.to(".hero-copy", {
            yPercent: -18,
            autoAlpha: 0.2,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });
        }
      });
    },
    { scope: root, dependencies: [ready] },
  );

  return (
    <section ref={root} id="top" data-bg="#F4ECE6" className="relative h-[100svh] min-h-[600px] w-full overflow-hidden">
      {/* photo */}
      <div className="hero-parallax absolute inset-0">
        <div className="hero-media h-full w-full origin-[60%_40%]" data-cursor="view">
          <Img name="hero" id="hero-img" priority sizes="100vw" alt="Макияж в салоне «Лаванда»: мастер наносит помаду"
            className="block h-full w-full" imgClassName="object-[72%_center] md:object-[center_35%]" />
        </div>
      </div>
      {/* powder veil so the copy stays readable */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-powder via-powder/75 to-powder/0 md:via-powder/55" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-powder to-transparent" />

      <div className="hero-copy container-x relative flex h-full flex-col justify-end pb-[12vh] md:justify-center md:pb-0">
        <p className="hero-fade kicker mb-6 md:mb-10">Салон красоты · {site.city}</p>
        <h1 className="display text-[clamp(3.4rem,10.5vw,11.5rem)] text-plum">
          <span className="sr-only">Салон красоты «Лаванда» в {site.city}. </span>
          {LINES.map((l, i) => (
            <span key={i} className={`block overflow-hidden pb-[0.06em] ${i === 1 ? "pl-[0.6em] md:pl-[1.4em]" : ""}`}>
              <span className="hero-line block origin-left will-change-transform">{l}</span>
            </span>
          ))}
        </h1>
        <span className="hero-rule gold-line mt-8 w-[min(420px,70%)] origin-left md:mt-12" />
        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-center md:gap-14">
          <p className="hero-fade max-w-sm text-[0.95rem] leading-relaxed text-plum-soft">
            Волосы, ногти, брови и уход за лицом — в тишине пудровых интерьеров и с вниманием к каждой детали.
          </p>
          <div className="hero-fade flex items-center gap-8">
            <BookButton />
            <a href="#services" onClick={(e) => { e.preventDefault(); scrollTo("#services"); }}
              className="text-[0.7rem] uppercase tracking-widest2 text-plum underline decoration-gold/60 underline-offset-8">
              Услуги и цены
            </a>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="hero-fade absolute bottom-8 right-5 hidden items-center gap-4 sm:right-8 md:flex lg:right-14">
        <span className="kicker [writing-mode:vertical-rl]">листайте</span>
        <span className="relative h-20 w-px overflow-hidden bg-gold/25">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.4s_ease-in-out_infinite] bg-gold" />
        </span>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
