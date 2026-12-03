// Small progressive enhancements. Without scripting everything still works: menu is a <details>,
// delivery panels are both visible, the bottom bar is always shown.

// 1. Mobile menu: close on anchor click and on Escape.
const menu = document.querySelector<HTMLDetailsElement>(".menu");
if (menu) {
  menu.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest("a");
    if (a && a.getAttribute("href")?.startsWith("#")) menu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
  const mq = window.matchMedia("(min-width: 1200px)");
  mq.addEventListener("change", () => { if (mq.matches) menu.open = false; });
}

// 2. Active anchor in the header: coral threshold under the current section.
const links = new Map<string, HTMLAnchorElement>();
document.querySelectorAll<HTMLAnchorElement>("[data-nav]").forEach((a) => links.set(a.dataset.nav ?? "", a));
if (links.size && "IntersectionObserver" in window) {
  const setActive = (id: string | null) => links.forEach((a, key) => {
    if (key === id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  });
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) setActive(links.has(e.target.id) ? e.target.id : null);
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll<HTMLElement>("main > section[id]").forEach((s) => io.observe(s));
}

// 3. Bottom bar (phones): slides in after the first screen.
const bar = document.querySelector<HTMLElement>("[data-bar]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => bar.classList.toggle("is-shown", !e.isIntersecting), { threshold: 0 }).observe(hero);
} else if (bar) {
  bar.classList.add("is-shown");
}

// 4. Delivery tabs on phones (cross-fade lives in CSS).
const tablist = document.querySelector<HTMLElement>(".dl-tabs");
if (tablist) {
  const tabs = [...tablist.querySelectorAll<HTMLButtonElement>("[role=tab]")];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") ?? ""));
  const mq = window.matchMedia("(max-width: 767px)");
  const applyRoles = () => {
    tabs.forEach((t, i) => {
      const p = panels[i];
      if (!p) return;
      if (mq.matches) { p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", t.id); }
      else { p.setAttribute("role", "region"); p.setAttribute("aria-labelledby", p.querySelector("h3")?.id ?? ""); }
    });
  };
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panels[j]?.classList.toggle("is-active", on);
    });
    if (focus) tabs[i].focus();
  };
  tablist.hidden = false;
  applyRoles();
  mq.addEventListener("change", applyRoles);
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        select((i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length, true);
      }
    });
  });
}
