"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

/* ------------------------------------------------------------------
   "Back to top" button. Rendered once inside <Footer />, so every public
   page gets it. It stays hidden near the top of the page and fades in
   once you've scrolled down a screen or so.
   On phones it sits above the bottom tab bar (bottom-24); on desktop,
   where there's no tab bar, it drops to the corner (lg:bottom-8).
   ------------------------------------------------------------------ */
export default function ScrollTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Only setState inside the scroll callback (not in the effect body itself)
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true }); // passive: never slows scrolling
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toTop() {
    // People who've asked their device for less motion get an instant jump
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-24 right-4 z-40 grid h-11 w-11 place-items-center rounded-full bg-brand text-bg shadow-floating transition-all duration-300 hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:right-6 lg:bottom-8 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <Icon name="arrowUp" className="h-5 w-5" strokeWidth={2.25} />
    </button>
  );
}
