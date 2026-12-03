"use client";

import { useEffect } from "react";

/** Scroll effects, the menu highlight and the light on cards. It draws nothing itself. */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.ready = "true";

    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        reveal.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    const timeline = document.querySelector<HTMLElement>(".timeline");
    const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    const links = [...document.querySelectorAll<HTMLAnchorElement>(".nav-link")];
    let queued = false;

    function update() {
      queued = false;
      const height = root.scrollHeight - innerHeight;
      root.style.setProperty("--progress", String(height > 0 ? scrollY / height : 0));

      if (timeline) {
        const box = timeline.getBoundingClientRect();
        const fill = (innerHeight * 0.7 - box.top) / box.height;
        timeline.style.setProperty("--fill", String(Math.min(1, Math.max(0, fill))));
      }

      const atEnd = height > 0 && scrollY >= height - 4;
      const current = atEnd ? sections.at(-1) : sections.findLast((s) => s.getBoundingClientRect().top < innerHeight * 0.4);
      for (const link of links) {
        if (current && link.hash === `#${current.id}`) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    }

    function queue() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    }

    function light(event: PointerEvent) {
      const card = (event.target as Element).closest<HTMLElement>(".spot");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - box.left}px`);
      card.style.setProperty("--y", `${event.clientY - box.top}px`);
    }

    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    document.addEventListener("pointermove", light, { passive: true });
    return () => {
      reveal.disconnect();
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      document.removeEventListener("pointermove", light);
    };
  }, []);

  return null;
}
