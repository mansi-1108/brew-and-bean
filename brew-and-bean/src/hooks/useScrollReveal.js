import { useLayoutEffect } from "react";

// Elements that fade up when they scroll into view
const SELECTORS = [
  ".section > h2",
  ".section > .section-sub",
  ".rewards > h2",
  ".rewards > .section-sub",
  ".perk",
  ".story-eyebrow",
  ".story-title",
  ".story-card",
  ".stat",
  ".value",
  ".news",
  ".f-brand",
  ".f-col",
  ".footer-bottom",
].join(",");

export default function useScrollReveal(active) {
  useLayoutEffect(() => {
    if (!active) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const els = Array.from(document.querySelectorAll(SELECTORS));
    const timers = [];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("in");
          io.unobserve(el);

          // when the animation is over, remove the helper classes so the
          // element's own hover effects work normally again
          timers.push(
            setTimeout(() => el.classList.remove("reveal", "in"), 1500)
          );
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => {
      // small stagger between siblings (cards in a row, heading then text)
      const idx = Array.from(el.parentElement.children).indexOf(el);
      el.style.setProperty("--d", `${Math.min(idx, 5) * 90}ms`);
      el.classList.add("reveal");
      io.observe(el);
    });

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      els.forEach((el) => {
        el.classList.remove("reveal", "in");
        el.style.removeProperty("--d");
      });
    };
  }, [active]);
}