"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Soft lavender cursor: a blurred translucent circle that lags behind the mouse
 * plus a tiny precise dot. Over [data-cursor="view"] it grows and shows "view".
 * Only mounted on devices with a fine pointer and no reduced-motion preference.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const r = ring.current!, d = dot.current!, l = label.current!;
    document.documentElement.classList.add("has-cursor");

    gsap.set([r, d], { xPercent: -50, yPercent: -50, x: innerWidth / 2, y: innerHeight / 2 });
    const rx = gsap.quickTo(r, "x", { duration: 0.65, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.65, ease: "power3" });
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power2" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power2" });

    let state = "";
    const setState = (next: string) => {
      if (next === state) return;
      state = next;
      const view = next === "view";
      const link = next === "link";
      gsap.to(r, {
        width: view ? 96 : link ? 58 : 34,
        height: view ? 96 : link ? 58 : 34,
        backgroundColor: view ? "rgba(122,102,144,0.55)" : "rgba(162,142,184,0.28)",
        duration: 0.6,
        ease: "expo.out",
      });
      gsap.to(l, { autoAlpha: view ? 1 : 0, scale: view ? 1 : 0.6, duration: 0.4 });
      gsap.to(d, { autoAlpha: view || link ? 0 : 1, duration: 0.25 });
    };

    const move = (e: PointerEvent) => {
      rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY);
      const t = e.target as Element | null;
      const c = t?.closest?.("[data-cursor]")?.getAttribute("data-cursor");
      setState(c === "view" ? "view" : c === "hide" ? "hide" : t?.closest?.("a,button,[role=tab]") ? "link" : "");
    };
    const leave = () => gsap.to([r, d], { autoAlpha: 0, duration: 0.3 });
    const enter = () => gsap.to([r, d], { autoAlpha: 1, duration: 0.3 });
    const down = () => gsap.to(r, { scale: 0.85, duration: 0.2 });
    const up = () => gsap.to(r, { scale: 1, duration: 0.4, ease: "back.out(3)" });

    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[120] flex h-[34px] w-[34px] items-center justify-center rounded-full"
        style={{
          backgroundColor: "rgba(162,142,184,0.28)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          boxShadow: "0 0 30px 6px rgba(162,142,184,0.35)",
        }}
      >
        <span ref={label} className="font-serif text-[15px] italic tracking-wide text-cream opacity-0">
          view
        </span>
      </div>
      <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[121] h-[5px] w-[5px] rounded-full bg-lavender-deep" />
    </>
  );
}
