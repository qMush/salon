"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, useGSAP } from "@/lib/gsap";
import { useApp } from "./Providers";
import { BookButton } from "./BookButton";
import { instagramUrl, site } from "@/lib/site";

const NAV = [
  { href: "#about", label: "О салоне" },
  { href: "#services", label: "Услуги" },
  { href: "#portfolio", label: "Портфолио" },
  { href: "#masters", label: "Мастера" },
  { href: "#promo", label: "Акции" },
  { href: "#contacts", label: "Контакты" },
];

export function Header() {
  const { ready, scrollTo, lenis } = useApp();
  const bar = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Intro + hide on scroll down / reveal on scroll up
  useGSAP(
    () => {
      if (!ready) return;
      gsap.from(bar.current, { yPercent: -100, autoAlpha: 0, duration: 1.4, delay: 0.6, ease: "expo.out" });
      let last = 0;
      const onScroll = () => {
        const y = window.scrollY;
        setScrolled(y > 40);
        if (Math.abs(y - last) < 6) return;
        gsap.to(bar.current, { yPercent: y > last && y > 300 ? -110 : 0, duration: 0.8, ease: "power3.out", overwrite: "auto" });
        last = y;
      };
      addEventListener("scroll", onScroll, { passive: true });
      return () => removeEventListener("scroll", onScroll);
    },
    { dependencies: [ready] },
  );

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open, lenis]);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollTo(href), open ? 450 : 0);
  };

  return (
    <>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-700 ease-silk ${
          scrolled && !open ? "bg-cream/95 shadow-[0_1px_0_rgba(184,151,106,0.25)] lg:bg-cream/70 lg:backdrop-blur-md" : ""
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <a href="#top" onClick={(e) => go(e, "#top")} className="font-serif text-[1.9rem] italic leading-none text-plum">
            {site.name}
          </a>
          <nav aria-label="Основная навигация" className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)}
                className="group relative text-[0.7rem] uppercase tracking-widest2 text-plum/80 transition-colors hover:text-plum">
                {n.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-500 ease-silk group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <BookButton variant="line" className="hidden !px-6 !py-3 sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden"
            >
              <span className={`h-px w-7 bg-plum transition-transform duration-500 ease-silk ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`h-px w-7 bg-plum transition-transform duration-500 ease-silk ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-powder px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Мобильная навигация" className="flex flex-col gap-2">
              {NAV.map((n, i) => (
                <div key={n.href} className="overflow-hidden">
                  <motion.a
                    href={n.href}
                    onClick={(e) => go(e, n.href)}
                    className="block font-serif text-[2.6rem] font-light leading-tight text-plum"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="mr-3 align-middle font-sans text-xs text-gold">0{i + 1}</span>
                    {n.label}
                  </motion.a>
                </div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.7 } }} exit={{ opacity: 0 }}
              className="flex flex-col gap-6">
              <span className="gold-line w-full" />
              <div className="flex items-center justify-between">
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="kicker">Instagram</a>
                <a href={site.phoneHref} className="kicker">{site.phone}</a>
              </div>
              <BookButton className="w-full" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
