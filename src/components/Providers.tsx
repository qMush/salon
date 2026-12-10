"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type Ctx = {
  /** true once the preloader curtain starts lifting */
  ready: boolean;
  setReady: (v: boolean) => void;
  lenis: Lenis | null;
  scrollTo: (target: string | HTMLElement | number) => void;
};

const AppCtx = createContext<Ctx | null>(null);

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error("useApp outside Providers");
  return c;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [lenis, setLenis] = useState<Lenis | null>(null);

  // Smooth scroll (skipped for reduced motion; Lenis leaves touch scrolling native)
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // На телефоне — родной скролл: Lenis там не нужен и только нагружает кадр
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const l = new Lenis({ duration: 1.3, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(l);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      setLenis(null);
    };
  }, []);

  // Content height changes (tab switches, late fonts) shift every trigger below —
  // recompute positions once the page has settled.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    let last = document.body.scrollHeight;
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => {
        const h = document.body.scrollHeight;
        if (Math.abs(h - last) > 2) {
          last = h;
          ScrollTrigger.refresh();
        }
      }, 250);
    });
    const main = document.querySelector("main");
    if (main) ro.observe(main);
    return () => { clearTimeout(t); ro.disconnect(); };
  }, []);

  // Lock scrolling while the preloader is visible
  useEffect(() => {
    const root = document.documentElement;
    if (!ready) {
      root.classList.add("is-loading");
      lenis?.stop();
    } else {
      root.classList.remove("is-loading");
      lenis?.start();
      // layout is final now (fonts + hero) — recompute trigger positions
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [ready, lenis]);

  const scrollTo = useCallback(
    (target: string | HTMLElement | number) => {
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.8, offset: 0 });
        return;
      }
      const el = typeof target === "string" ? document.querySelector(target) : target;
      if (typeof el === "number") window.scrollTo({ top: el });
      else el?.scrollIntoView({ behavior: "auto" });
    },
    [lenis],
  );

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <AppCtx.Provider value={{ ready, setReady, lenis, scrollTo }}>{children}</AppCtx.Provider>
    </MotionConfig>
  );
}
