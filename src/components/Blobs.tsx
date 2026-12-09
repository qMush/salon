"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Floating soft gradient spots. Pure radial-gradients (no CSS blur filter) so they
 * stay cheap; the morph is a CSS keyframe; mouse parallax only on fine pointers.
 */
const BLOBS = [
  { c: "rgba(205,188,226,0.75)", size: "46vw", top: "-8%", left: "-10%", depth: 40, dur: "28s", delay: "0s", mobile: true },
  { c: "rgba(236,206,198,0.8)", size: "40vw", top: "30%", left: "62%", depth: -55, dur: "32s", delay: "-8s", mobile: true },
  { c: "rgba(232,216,196,0.75)", size: "36vw", top: "70%", left: "8%", depth: 30, dur: "24s", delay: "-14s", mobile: false },
  { c: "rgba(190,172,214,0.55)", size: "30vw", top: "8%", left: "70%", depth: -30, dur: "36s", delay: "-20s", mobile: false },
];

export function Blobs() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!fine.matches) return;
    const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", wrap.current);
    const setters = layers.map((el) => ({
      depth: Number(el.dataset.depth),
      x: gsap.quickTo(el, "x", { duration: 2.4, ease: "power2.out" }),
      y: gsap.quickTo(el, "y", { duration: 2.4, ease: "power2.out" }),
    }));
    const move = (e: PointerEvent) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      setters.forEach((s) => { s.x(nx * s.depth); s.y(ny * s.depth); });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  return (
    <div ref={wrap} aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {BLOBS.map((b, i) => (
        <div
          key={i}
          data-depth={b.depth}
          className={`absolute ${b.mobile ? "" : "hidden md:block"}`}
          style={{ top: b.top, left: b.left, width: `max(${b.size}, 320px)`, aspectRatio: "1" }}
        >
          <div
            className="blob h-full w-full"
            style={{
              background: `radial-gradient(closest-side, ${b.c}, transparent 72%)`,
              ["--dur" as string]: b.dur,
              ["--delay" as string]: b.delay,
            }}
          />
        </div>
      ))}
    </div>
  );
}
