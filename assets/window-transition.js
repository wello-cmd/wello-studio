// True In-Place Expanding-Window Portal Transition (Live <iframe> Zoom, Zero Page Flash!) + Companion Loader
(function () {
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const inLab = location.pathname.includes("/lab/");
  const inFrame = window.self !== window.top;

  // Inject portal window styles (GPU-only transform / opacity / clip-path -> locked 60fps!)
  const css = document.createElement("style");
  css.id = "wt-portal-style";
  css.textContent = `
    .wt-backdrop{position:fixed;inset:0;z-index:99980;background:rgba(6,6,8,.0);pointer-events:none;transition:background 460ms cubic-bezier(.16,1,.3,1)}
    .wt-backdrop.open{background:rgba(6,6,8,.72);pointer-events:auto}
    .wt-win{position:fixed;z-index:99981;overflow:hidden;background:#0e0e11;box-shadow:0 42px 110px rgba(0,0,0,.68),0 0 0 1px rgba(255,255,255,.14);transform-origin:center center;will-change:left,top,width,height,border-radius,opacity,transform;pointer-events:auto}
    .wt-win-poster{position:absolute;inset:0;z-index:2;background:#121318;pointer-events:none;transition:opacity 380ms cubic-bezier(.22,1,.36,1)}
    .wt-win-poster img{width:100%;height:100%;object-fit:cover;object-position:50% 24%;display:block;transform:scale(1.01)}
    .wt-win-poster.fade{opacity:0}
    .wt-win-loader{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);z-index:3;padding:7px 14px;border-radius:999px;background:rgba(12,12,15,.72);border:1px solid rgba(255,255,255,.12);color:rgba(245,244,240,.88);font:600 11.5px/1 "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.01em;backdrop-filter:blur(12px);pointer-events:none;transition:opacity 240ms ease}
    .wt-win-loader.hide{opacity:0}
    .wt-win iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#0c0c0e;z-index:1;opacity:0;transition:opacity 320ms ease}
    .wt-win iframe.ready{opacity:1}
    html.wt-under body{overflow:hidden !important}
    @media (prefers-reduced-motion:reduce){.wt-backdrop,.wt-win{transition:none !important}}
  `;
  document.head.appendChild(css);

  // Only Homepage hosts the seamless live iframe window portal; inside a lab iframe, just listen for back navigation!
  if (!inLab && !inFrame) {
    let activeWin = null;
    let savedCardRect = null;
    let savedCardRad = "18px";
    let savedHref = "";
    let origUrl = location.pathname + location.search + location.hash;
    let closing = false;
    let backdrop = null;

    function getVisual(anchor) {
      const host = anchor.closest(".lab-card, .wg-item, .we-item") || anchor;
      const frame = host.querySelector(".lab-frame, .wg-media, .we-media") || host;
      const rect = frame.getBoundingClientRect();
      const img = frame.querySelector("img");
      let src = "";
      if (img && img.currentSrc && img.complete && img.naturalWidth > 0) {
        src = img.currentSrc;
      } else {
        const cvs = frame.querySelector("canvas");
        if (cvs && cvs.width > 0 && cvs.height > 0) {
          try {
            const u = cvs.toDataURL("image/jpeg", 0.78);
            if (u && u.length > 200) src = u;
          } catch (e) {}
        }
      }
      const cs = getComputedStyle(frame);
      const bg = (cs.backgroundColor && cs.backgroundColor !== "rgba(0, 0, 0, 0)") ? cs.backgroundColor : "#121318";
      const rad = cs.borderTopLeftRadius || "18px";
      const lbl = host.querySelector("h3, strong");
      return { rect, src, bg, rad, title: lbl ? lbl.textContent.trim() : "", frame };
    }

    function openPortal(anchor, href, pushHist = true) {
      if (activeWin || closing) return;
      const vis = getVisual(anchor);
      const r = vis.rect;
      if (r.width < 32 || r.height < 32) {
        window.location.href = href;
        return;
      }
      savedCardRect = { left: r.left, top: r.top, width: r.width, height: r.height };
      savedCardRad = vis.rad;
      savedHref = href;
      origUrl = location.pathname + location.search + location.hash;

      backdrop = document.createElement("div");
      backdrop.className = "wt-backdrop";
      document.body.appendChild(backdrop);

      const win = document.createElement("div");
      win.className = "wt-win";
      win.style.left = `${r.left}px`;
      win.style.top = `${r.top}px`;
      win.style.width = `${r.width}px`;
      win.style.height = `${r.height}px`;
      win.style.borderRadius = vis.rad;
      win.style.background = vis.bg;

      // Live preloading iframe right inside the expanding window!
      const frame = document.createElement("iframe");
      frame.src = href;
      frame.title = vis.title || "Interactive study";
      frame.setAttribute("allow", "fullscreen; autoplay");
      frame.setAttribute("allowfullscreen", "");

      // Instant crisp poster frame (zero black flash while iframe initializes!)
      const poster = document.createElement("div");
      poster.className = "wt-win-poster";
      poster.style.background = vis.bg;
      if (vis.src) {
        const im = document.createElement("img");
        im.src = vis.src; im.alt = "";
        poster.appendChild(im);
      }
      const loader = document.createElement("div");
      loader.className = "wt-win-loader";
      loader.textContent = vis.title ? `Opening ${vis.title}` : "Opening study";

      win.appendChild(frame);
      win.appendChild(poster);
      win.appendChild(loader);
      document.body.appendChild(win);
      document.documentElement.classList.add("wt-under");
      activeWin = { win, frame, poster, loader, backdrop, anchor, sourceFrame: vis.frame };

      // Hide source card image cleanly while window is lifted out (seamless object permanence!)
      if (vis.frame) vis.frame.style.visibility = "hidden";

      let revealed = false;
      const revealLive = () => {
        if (revealed || !activeWin) return;
        revealed = true;
        frame.classList.add("ready");
        loader.classList.add("hide");
        setTimeout(() => { if (activeWin) poster.classList.add("fade"); }, 90);
      };
      frame.addEventListener("load", () => {
        setTimeout(revealLive, 180);
      }, { once: true });
      setTimeout(revealLive, 2600);

      // Expand smoothly from exact card rect -> full viewport window!
      const dur = REDUCED ? 0 : 540;
      const ease = "cubic-bezier(.16,1,.3,1)";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          backdrop.classList.add("open");
          win.style.transition = `left ${dur}ms ${ease},top ${dur}ms ${ease},width ${dur}ms ${ease},height ${dur}ms ${ease},border-radius ${dur}ms ${ease},box-shadow ${dur}ms ${ease}`;
          win.style.left = "0px";
          win.style.top = "0px";
          win.style.width = "100vw";
          win.style.height = "100dvh";
          win.style.borderRadius = "0px";
        });
      });

      if (pushHist) {
        const cleanUrl = (location.hostname !== "localhost" && location.hostname !== "127.0.0.1" && href.endsWith(".html"))
          ? href.slice(0, -5)
          : href;
        try { history.pushState({ wtPortal: href }, "", cleanUrl); } catch (err) {}
      }
    }

    function closePortal(fromPop = false) {
      if (!activeWin || closing) return;
      closing = true;
      const { win, backdrop: bd, poster, loader, sourceFrame } = activeWin;
      // Re-measure card rect in case user scrolled/resized
      let target = savedCardRect;
      if (sourceFrame && sourceFrame.isConnected) {
        const nr = sourceFrame.getBoundingClientRect();
        if (nr.width >= 32 && nr.height >= 32) {
          target = { left: nr.left, top: nr.top, width: nr.width, height: nr.height };
        }
      }
      loader.classList.add("hide");
      poster.classList.remove("fade");
      const dur = REDUCED ? 0 : 440;
      const ease = "cubic-bezier(.22,1,.36,1)";
      requestAnimationFrame(() => {
        bd.classList.remove("open");
        win.style.transition = `left ${dur}ms ${ease},top ${dur}ms ${ease},width ${dur}ms ${ease},height ${dur}ms ${ease},border-radius ${dur}ms ${ease},opacity ${dur}ms ease`;
        if (target) {
          win.style.left = `${target.left}px`;
          win.style.top = `${target.top}px`;
          win.style.width = `${target.width}px`;
          win.style.height = `${target.height}px`;
          win.style.borderRadius = savedCardRad;
        } else {
          win.style.transform = "scale(.88)";
        }
        win.style.opacity = "0.18";
      });
      setTimeout(() => {
        if (sourceFrame) sourceFrame.style.visibility = "";
        win.remove();
        bd.remove();
        document.documentElement.classList.remove("wt-under");
        activeWin = null;
        closing = false;
      }, dur + 30);

      if (!fromPop) {
        try { history.replaceState(null, "", origUrl); } catch (err) {}
      }
    }

    // Intercept lab & world card clicks -> open live expanding window portal!
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("lab/") || href.startsWith("http")) return;
      e.preventDefault();
      e.stopPropagation();
      openPortal(a, href, true);
    }, true);

    window.addEventListener("popstate", () => {
      if (activeWin) closePortal(true);
    });
    window.addEventListener("message", ev => {
      if (ev.data && ev.data.type === "wt-close") closePortal(false);
    });
    window.addEventListener("keydown", ev => {
      if (ev.key === "Escape" && activeWin) closePortal(false);
    });
    window.__wtClosePortal = () => closePortal(false);
  } else if (inLab && inFrame) {
    // Inside the live expanding window: clicking ← Portfolio / Lab shrinks the window back down!
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (a.classList.contains("lab-back") || a.classList.contains("lmob-lab") || href.startsWith("../index.html") || href === "../") {
        e.preventDefault();
        e.stopPropagation();
        window.parent.postMessage({ type: "wt-close" }, "*");
      }
    }, true);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !document.querySelector(".lsw-panel.open,.hud-title.hud-open") && !document.documentElement.classList.contains("ctrl-sheet-open")) {
        window.parent.postMessage({ type: "wt-close" }, "*");
      }
    });
  }

  // Load shared left-edge companion drawer across Homepage + standalone Lab pages (skip inside iframe!)
  if (!inFrame) {
    const srcBase = inLab ? "../assets/" : "assets/";
    const sc = document.createElement("script");
    sc.src = `${srcBase}g5-roamer.js?v=m35`;
    sc.defer = true;
    document.head.appendChild(sc);
  }
})();
