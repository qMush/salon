"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 1.2 });
}

/** Conditions shared by every gsap.matchMedia() call. */
export const MQ = {
  /** desktop with a real mouse */
  full: "(prefers-reduced-motion: no-preference) and (min-width: 768px) and (hover: hover)",
  /** phones / tablets: lighter animations */
  lite: "(prefers-reduced-motion: no-preference) and ((max-width: 767px) or (hover: none))",
  reduced: "(prefers-reduced-motion: reduce)",
};

export { gsap, ScrollTrigger, SplitText, useGSAP };
