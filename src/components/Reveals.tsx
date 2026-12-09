"use client";

import { gsap, MQ, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Page-wide scroll choreography, driven by data attributes:
 *  [data-split]     heading lines rise from masks (SplitText)
 *  [data-reveal]    soft fade-up (value = delay in s)
 *  [data-clip]      image unveils through clip-path, inner <img> settles from scale
 *  [data-parallax]  slow vertical drift (value = strength in %)
 *  [data-bg]        page background melts to this colour while the section is in view
 */
export function Reveals() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add({ full: MQ.full, lite: MQ.lite }, (ctx) => {
      const lite = !!ctx.conditions?.lite;

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.4,
              stagger: 0.12,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: lite ? 24 : 48,
          duration: lite ? 1 : 1.4,
          delay: Number(el.dataset.reveal) || 0,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        const img = el.querySelector("img");
        const from = el.dataset.clip === "left" ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)";
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        tl.fromTo(el, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: lite ? 1.2 : 1.8, ease: "expo.inOut" });
        if (img) tl.from(img, { scale: 1.35, duration: lite ? 1.6 : 2.4, ease: "expo.out" }, 0.1);
      });

      if (!lite) {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(el,
            { yPercent: Number(el.dataset.parallax) || 10 },
            {
              yPercent: -(Number(el.dataset.parallax) || 10),
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            });
        });
      }
    });

    // Background melt between sections — applies to every motion setting,
    // reduced motion just gets an instant change.
    const reduce = matchMedia(MQ.reduced).matches;
    const body = document.body;
    gsap.utils.toArray<HTMLElement>("[data-bg]").forEach((sec) => {
      const to = () => gsap.to(body, { backgroundColor: sec.dataset.bg, duration: reduce ? 0 : 1.6, ease: "power2.out", overwrite: "auto" });
      ScrollTrigger.create({ trigger: sec, start: "top 55%", end: "bottom 55%", onEnter: to, onEnterBack: to });
    });

    return () => mm.revert();
  });

  return null;
}
