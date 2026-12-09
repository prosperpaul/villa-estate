"use client";

import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------
   A number that counts up from 0 when it scrolls into view.
   The real number is in the page from the start (good for Google and
   for anyone without JavaScript); the count-up only plays in the browser,
   once, and is skipped for people who prefer reduced motion.
   ------------------------------------------------------------------ */
export default function CountUp({ value, duration = 1200 }: { value: number; duration?: number }) {
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || value <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3); // fast start, gentle finish
          setShown(Math.round(value * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  // tabular-nums keeps every digit the same width, so the number doesn't wobble while counting
  return (
    <span ref={ref} className="tabular-nums">
      {shown.toLocaleString("en-NG")}
    </span>
  );
}
