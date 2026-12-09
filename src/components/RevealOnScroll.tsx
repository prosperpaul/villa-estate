"use client";

import { useEffect } from "react";

/* ------------------------------------------------------------------
   Fade-up on scroll, for the whole site. Rendered once in app/layout.tsx;
   it draws nothing itself.

   How it works:
   1. It finds every element marked data-reveal.
   2. Anything already on screen is shown straight away (no flash).
   3. Everything further down is watched with an IntersectionObserver,
      the browser's cheap "tell me when this becomes visible" tool, and
      gets data-shown when it scrolls into view. The CSS in globals.css
      turns that into a fade-up.
   4. A MutationObserver spots new elements when you move to another page,
      so it keeps working without a full reload.
   People who ask their device for reduced motion get no animation at all.
   ------------------------------------------------------------------ */
export default function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return; // very old browsers: content just stays visible

    const show = (el: Element) => el.setAttribute("data-shown", "");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target); // animate once, then stop watching
          }
        }
      },
      // Trigger a little before the element's top reaches the bottom edge
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    const scan = () => {
      document.querySelectorAll("[data-reveal]:not([data-shown]):not([data-watched])").forEach((el) => {
        el.setAttribute("data-watched", "");
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) show(el);
        else io.observe(el);
      });
    };

    scan();
    // Only now may [data-reveal] elements start hidden (see globals.css)
    document.documentElement.classList.add("reveal-ready");

    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
