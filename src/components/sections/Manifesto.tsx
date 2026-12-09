"use client";

import { useRef } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";

/** «Ваша красота — наше искусство»: letters fill with colour as you scroll. */
export function Manifesto() {
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ full: MQ.full, lite: MQ.lite }, (ctx) => {
        const lite = ctx.conditions?.lite;
        const split = SplitText.create(text.current, { type: lite ? "words" : "words,chars", wordsClass: "mf-w" });
        const targets = lite ? split.words : split.chars;
        gsap.set(targets, { color: "rgba(59,44,63,0.13)" });
        gsap.to(targets, {
          color: (_i: number, el: HTMLElement) => (el.closest("em") ? "#7A6690" : "#3B2C3F"),
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 75%", end: lite ? "bottom 70%" : "bottom 55%", scrub: 0.6 },
        });
        gsap.fromTo(".mf-rule", { scaleX: 0 }, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: true },
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-bg="#EEE6EF" className="relative py-32 md:py-[22vh]">
      <div className="container-x">
        <span className="mf-rule gold-line mx-auto mb-14 w-48 origin-center" />
        <p ref={text} className="display mx-auto max-w-[14ch] text-center text-[clamp(3.2rem,9.5vw,10.5rem)] text-plum">
          Ваша красота&nbsp;— <em className="italic">наше искусство</em>
        </p>
        <p className="kicker mt-14 text-center">Лаванда · с любовью к деталям</p>
      </div>
    </section>
  );
}
