"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "@/lib/use-motion";

/** Counts up once when it comes into view. Without JavaScript or motion it shows the final number. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [moving] = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !moving) return;
    let frame = 0;

    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const part = Math.min(1, Math.max(0, (now - start) / 1400));
        el.textContent = String(Math.round(to * (1 - (1 - part) ** 3)));
        if (part < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    watch.observe(el);

    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = String(to);
    };
  }, [to, moving]);

  return <><span ref={ref} aria-hidden="true">{to}</span><span className="sr-only">{to}</span></>;
}
