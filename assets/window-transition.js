(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("wt-enter");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.documentElement.classList.remove("wt-enter");
      document.documentElement.classList.add("wt-ready");
    });
  });

  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http")) return;
    e.preventDefault();
    document.documentElement.classList.add("wt-leave");
    setTimeout(() => { window.location.href = href; }, 220);
  });

  window.addEventListener("pageshow", ev => {
    if (ev.persisted) {
      document.documentElement.classList.remove("wt-leave", "wt-enter");
      document.documentElement.classList.add("wt-ready");
    }
  });

  // Load shared Gear 5 roaming cameo across all 30 Lab pages + Homepage (auto-skips rubber-gear.html)
  const srcBase = location.pathname.includes("/lab/") ? "../assets/" : "assets/";
  const sc = document.createElement("script");
  sc.src = `${srcBase}g5-roamer.js?v=m29`;
  sc.defer = true;
  document.head.appendChild(sc);
})();
