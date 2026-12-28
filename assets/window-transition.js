// Silky-Smooth "Window-Zoom" Portal Page Transition + Shared Companion Loader
(function () {
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PORTAL_KEY = "wt_portal_v1";
  const inLab = location.pathname.includes("/lab/");

  // Inject portal styles once (GPU-only transform + clip-path + opacity -> locked 60fps!)
  const css = document.createElement("style");
  css.id = "wt-portal-style";
  css.textContent = `
    .wt-portal-mask{position:fixed;inset:0;z-index:99990;pointer-events:none;background:rgba(8,8,10,.0);transition:background 440ms cubic-bezier(.22,1,.36,1)}
    .wt-portal-mask.on{background:rgba(8,8,10,.62)}
    .wt-portal-card{position:fixed;z-index:99991;pointer-events:none;overflow:hidden;border-radius:18px;background:#111114;box-shadow:0 36px 96px rgba(0,0,0,.62),0 0 0 1px rgba(255,255,255,.14);transform-origin:center center;will-change:left,top,width,height,border-radius,opacity,transform}
    .wt-portal-card img{width:100%;height:100%;object-fit:cover;object-position:50% 24%;display:block;transform:scale(1.01);transition:transform 520ms cubic-bezier(.22,1,.36,1),filter 420ms ease}
    .wt-portal-card.expand img{transform:scale(1.05)}
    .wt-portal-tint{position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,rgba(255,255,255,.04),rgba(10,10,13,.38));opacity:0;transition:opacity 360ms ease}
    .wt-portal-card.expand .wt-portal-tint{opacity:1}
    .wt-portal-label{position:absolute;left:50%;top:50%;transform:translate(-50%,-44%) scale(.96);opacity:0;color:#f7f5f0;font:700 clamp(22px,4vw,38px)/1 "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:-.025em;text-align:center;padding:0 24px;text-shadow:0 8px 34px rgba(0,0,0,.65);transition:opacity 280ms ease 80ms,transform 420ms cubic-bezier(.22,1,.36,1)}
    .wt-portal-card.expand .wt-portal-label{opacity:1;transform:translate(-50%,-50%) scale(1)}
    .wt-portal-veil{position:fixed;inset:0;z-index:99990;pointer-events:none;background:#0c0c0e;opacity:1;transform:scale(1.04);clip-path:inset(0% 0% 0% 0% round 0px);transition:opacity 440ms cubic-bezier(.22,1,.36,1),transform 560ms cubic-bezier(.22,1,.36,1),clip-path 560ms cubic-bezier(.22,1,.36,1);will-change:opacity,transform,clip-path}
    .wt-portal-veil img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 24%;opacity:.9}
    .wt-portal-veil.open{opacity:0;transform:scale(1.08);clip-path:inset(0% 0% 0% 0% round 0px)}
    .wt-portal-veil.rev-exit{opacity:1;transform:scale(1);background:radial-gradient(circle at 50% 45%,#18191f,#0a0a0d);transition:opacity 280ms cubic-bezier(.22,1,.36,1),clip-path 320ms cubic-bezier(.32,.72,0,1)}
    html.wt-bg-push body{transform:scale(.955) translateZ(0);filter:brightness(.72) blur(2.5px);transform-origin:center center;transition:transform 420ms cubic-bezier(.22,1,.36,1),filter 380ms ease;will-change:transform,filter}
    html.wt-zoom-out body{transform:scale(.91) translateZ(0);opacity:0;border-radius:26px;overflow:hidden;transition:transform 320ms cubic-bezier(.32,.72,0,1),opacity 260ms ease}
    html.wt-zoom-in-start body{transform:scale(1.035);opacity:.92}
    html.wt-zoom-in-done body{transform:none;opacity:1;transition:transform 500ms cubic-bezier(.22,1,.36,1),opacity 360ms ease}
    @media (prefers-reduced-motion:reduce){.wt-portal-mask,.wt-portal-card,.wt-portal-veil{display:none !important}}
  `;
  document.head.appendChild(css);

  function cleanPortalState() {
    document.querySelectorAll(".wt-portal-mask,.wt-portal-card,.wt-portal-veil").forEach(el => el.remove());
    document.documentElement.classList.remove("wt-leave", "wt-enter", "wt-bg-push", "wt-zoom-out", "wt-zoom-in-start", "wt-zoom-in-done");
    document.documentElement.classList.add("wt-ready");
  }

  // ===== ARRIVAL: Smoothly zoom straight THROUGH the opening window into the new page! =====
  if (!REDUCED) {
    let saved = null;
    try {
      const raw = sessionStorage.getItem(PORTAL_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Date.now() - parsed.ts < 5500) saved = parsed;
      }
      sessionStorage.removeItem(PORTAL_KEY);
    } catch (e) {}

    if (saved) {
      document.documentElement.classList.add("wt-zoom-in-start");
      const mountVeil = () => {
        const veil = document.createElement("div");
        veil.className = "wt-portal-veil";
        if (saved.bg) veil.style.background = saved.bg;
        if (saved.src) {
          const im = document.createElement("img");
          im.src = saved.src; im.alt = "";
          veil.appendChild(im);
        }
        document.body.appendChild(veil);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            document.documentElement.classList.remove("wt-zoom-in-start");
            document.documentElement.classList.add("wt-ready", "wt-zoom-in-done");
            veil.classList.add("open");
            setTimeout(() => {
              veil.remove();
              document.documentElement.classList.remove("wt-zoom-in-done");
            }, 600);
          });
        });
      };
      if (document.body) mountVeil();
      else document.addEventListener("DOMContentLoaded", mountVeil, { once: true });
    } else {
      document.documentElement.classList.add("wt-enter");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.documentElement.classList.remove("wt-enter");
          document.documentElement.classList.add("wt-ready");
        });
      });
    }
  } else {
    document.documentElement.classList.add("wt-ready");
  }

  // Grab the cleanest visual source from the clicked card (image OR safe canvas snapshot)
  function extractVisual(anchor) {
    const host = anchor.closest(".lab-card, .wg-item, .we-item, .lsw-item") || anchor;
    const frame = host.querySelector(".lab-frame, .wg-media, .we-media") || (anchor.matches(".lab-frame, .wg-media, .we-media") ? anchor : host);
    const rect = frame.getBoundingClientRect();
    const img = frame.querySelector("img");
    let src = "";
    if (img && img.currentSrc && img.complete && img.naturalWidth > 0) {
      src = img.currentSrc;
    } else {
      const cvs = frame.querySelector("canvas");
      if (cvs && cvs.width > 0 && cvs.height > 0) {
        try {
          const url = cvs.toDataURL("image/jpeg", 0.72);
          if (url && url.length > 200) src = url;
        } catch (e) {}
      }
    }
    const labelEl = host.querySelector("h3, strong, .t");
    const title = labelEl ? labelEl.textContent.trim() : "";
    const cs = getComputedStyle(frame);
    const bg = (cs.backgroundColor && cs.backgroundColor !== "rgba(0, 0, 0, 0)") ? cs.backgroundColor : "#121318";
    const rad = cs.borderTopLeftRadius || "16px";
    return { rect, src, title, bg, rad, isCard: host !== anchor || Boolean(frame.querySelector("img,canvas")) };
  }

  // ===== DEPARTURE: Expand clicked card window straight to full viewport (portal zoom-in!) =====
  let navigating = false;
  document.addEventListener("click", e => {
    if (REDUCED || navigating) return;
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http") || href.startsWith("javascript:")) return;

    e.preventDefault();
    navigating = true;

    const isBackToHome = a.classList.contains("lab-back") || (inLab && (href.startsWith("../index.html") || href === "../"));
    const isCardLink = Boolean(a.closest(".lab-card, .wg-item, .we-item"));

    if (isBackToHome) {
      // Smooth reverse "step back out of the window" exit back to portfolio!
      try { sessionStorage.setItem(PORTAL_KEY, JSON.stringify({ bg: "#0c0c0e", src: "", ts: Date.now(), dir: "out" })); } catch (err) {}
      document.documentElement.classList.add("wt-zoom-out");
      setTimeout(() => { window.location.href = href; }, 290);
      return;
    }

    if (isCardLink) {
      const vis = extractVisual(a);
      const r = vis.rect;
      if (r.width >= 40 && r.height >= 40) {
        const mask = document.createElement("div");
        mask.className = "wt-portal-mask";
        const portal = document.createElement("div");
        portal.className = "wt-portal-card";
        portal.style.left = `${r.left}px`;
        portal.style.top = `${r.top}px`;
        portal.style.width = `${r.width}px`;
        portal.style.height = `${r.height}px`;
        portal.style.borderRadius = vis.rad;
        portal.style.background = vis.bg;
        if (vis.src) {
          const im = document.createElement("img");
          im.src = vis.src; im.alt = "";
          portal.appendChild(im);
        }
        const tint = document.createElement("div"); tint.className = "wt-portal-tint";
        portal.appendChild(tint);
        if (vis.title) {
          const lbl = document.createElement("div");
          lbl.className = "wt-portal-label";
          lbl.textContent = vis.title;
          portal.appendChild(lbl);
        }
        document.body.appendChild(mask);
        document.body.appendChild(portal);

        // Save lightweight handoff so the destination page dissolves seamlessly FROM this frame!
        try {
          const storeSrc = vis.src.length < 180000 ? vis.src : "";
          sessionStorage.setItem(PORTAL_KEY, JSON.stringify({ bg: vis.bg, src: storeSrc, ts: Date.now(), dir: "in" }));
        } catch (err) {}

        // Trigger background depth push + silky expanding window portal!
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            document.documentElement.classList.add("wt-bg-push");
            mask.classList.add("on");
            portal.style.transition = "left 460ms cubic-bezier(.22,1,.36,1),top 460ms cubic-bezier(.22,1,.36,1),width 460ms cubic-bezier(.22,1,.36,1),height 460ms cubic-bezier(.22,1,.36,1),border-radius 460ms cubic-bezier(.22,1,.36,1)";
            portal.style.left = "0px";
            portal.style.top = "0px";
            portal.style.width = "100vw";
            portal.style.height = "100vh";
            portal.style.borderRadius = "0px";
            portal.classList.add("expand");
          });
        });

        setTimeout(() => { window.location.href = href; }, 430);
        return;
      }
    }

    // Fallback smooth zoom-fade for topbar switcher / prev-next / drawer links
    try { sessionStorage.setItem(PORTAL_KEY, JSON.stringify({ bg: "#0c0c0e", src: "", ts: Date.now(), dir: "in" })); } catch (err) {}
    document.documentElement.classList.add("wt-zoom-out");
    setTimeout(() => { window.location.href = href; }, 250);
  }, true);

  // Restore cleanly if user presses browser Back/Forward (bfcache)
  window.addEventListener("pageshow", () => {
    navigating = false;
    cleanPortalState();
  });

  // Load shared right-edge companion drawer across Homepage + Lab pages (auto-skips rubber-gear.html)
  const srcBase = inLab ? "../assets/" : "assets/";
  const sc = document.createElement("script");
  sc.src = `${srcBase}g5-roamer.js?v=m34`;
  sc.defer = true;
  document.head.appendChild(sc);
})();
