// Adds .is-visible to [data-reveal] elements when they enter the viewport.
// A [data-reveal-group] is observed as a whole (its rooms are clip-path-hidden, so they cannot be observed themselves);
// its [data-reveal] children open one by one through --reveal-delay.
// Content stays visible without JS and with prefers-reduced-motion.
const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const show = (el: Element) => {
  if (el.hasAttribute("data-reveal-group")) el.querySelectorAll("[data-reveal]").forEach((c) => c.classList.add("is-visible"));
  else el.classList.add("is-visible");
};
if (reduce || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        show(e.target);
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0 });
  document.querySelectorAll("[data-reveal-group]").forEach((g) => io.observe(g));
  items.forEach((el) => { if (!el.closest("[data-reveal-group]")) io.observe(el); });
}
