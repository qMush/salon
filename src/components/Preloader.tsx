"use client";

import { useRef, useState } from "react";
import signature from "@/data/signature.json";
import { gsap, useGSAP } from "@/lib/gsap";
import { useApp } from "./Providers";
import { site } from "@/lib/site";

/** Waits for fonts + hero photo, but never longer than `max` ms. */
function assetsReady(max = 4000) {
  const hero = document.getElementById("hero-img") as HTMLImageElement | null;
  const jobs: Promise<unknown>[] = [document.fonts?.ready ?? Promise.resolve()];
  if (hero) jobs.push(hero.decode().catch(() => undefined));
  return Promise.race([Promise.all(jobs), new Promise((r) => setTimeout(r, max))]);
}

export function Preloader() {
  const { setReady } = useApp();
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const el = root.current!;
      const paths = gsap.utils.toArray<SVGPathElement>("path", el);
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let cancelled = false;

      if (reduce) {
        gsap.set(paths, { fill: "#3B2C3F", strokeOpacity: 0 });
        assetsReady(1500).then(() => {
          if (cancelled) return;
          setReady(true);
          gsap.to(el, { autoAlpha: 0, duration: 0.4, onComplete: () => setGone(true) });
        });
        return () => (cancelled = true);
      }

      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({ delay: 0.3 });
      tl.to(paths, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", stagger: 0.22 })
        .to(paths, { fill: "#3B2C3F", duration: 0.9, ease: "power1.out" }, "-=0.6")
        .to(paths, { strokeOpacity: 0, duration: 0.6 }, "<0.3")
        .fromTo(".pl-line", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.inOut" }, "-=1.1")
        .fromTo(".pl-sub", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8 }, "-=0.7");

      const done = Promise.all([assetsReady(), new Promise((r) => tl.eventCallback("onComplete", r))]);

      done.then(() => {
        if (cancelled) return;
        gsap
          .timeline({ onComplete: () => setGone(true) })
          .to(".pl-inner", { yPercent: -30, autoAlpha: 0, duration: 0.9, ease: "power3.in" })
          .add(() => setReady(true), "-=0.15")
          .to(el, { yPercent: -100, duration: 1.3, ease: "expo.inOut" }, "-=0.35")
          .to(".pl-skirt", { scaleY: 0, duration: 1.3, ease: "expo.inOut" }, "<");
      });
      return () => (cancelled = true);
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[100] flex items-center justify-center bg-powder"
      aria-hidden="true"
    >
      <div className="pl-inner flex w-[min(78vw,560px)] flex-col items-center">
        <svg viewBox={signature.viewBox} className="w-full overflow-visible" role="img" aria-label={site.name}>
          {signature.paths.map((d, i) => (
            <path key={i} d={d} fill="transparent" stroke="#7A6690" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </svg>
        <span className="pl-line gold-line mt-6 w-40 origin-center" />
        <span className="pl-sub kicker mt-5 opacity-0">Салон красоты · {site.city}</span>
      </div>
      {/* soft curved hem of the curtain */}
      <div className="pl-skirt absolute left-0 top-full h-[14vh] w-full origin-top rounded-b-[50%] bg-powder" />
    </div>
  );
}
