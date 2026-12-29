// True In-Place Expanding Studio Window Portal (Clean Matte Curtain -> Properly Laid-Out Live <iframe>) + Companion Loader
(function () {
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const inLab = location.pathname.includes("/lab/");
  const inFrame = window.self !== window.top;

  // Inject portal window styles (crisp matte studio frame, zero blurry stretched image poster!)
  const css = document.createElement("style");
  css.id = "wt-portal-style";
  css.textContent = `
    .wt-backdrop{position:fixed;inset:0;z-index:99980;background:rgba(6,6,8,0);pointer-events:none;transition:background 440ms cubic-bezier(.16,1,.3,1)}
    .wt-backdrop.open{background:rgba(6,6,8,.82);pointer-events:auto}
    .wt-win{position:fixed;z-index:99981;overflow:hidden;background:#0d0d10;box-shadow:0 44px 110px rgba(0,0,0,.72),0 0 0 1px rgba(255,255,255,.12);will-change:left,top,width,height,border-radius,opacity;pointer-events:auto}
    .wt-stage-veil{position:absolute;inset:0;z-index:2;background:#0d0d10;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;pointer-events:none;transition:opacity 240ms cubic-bezier(.22,1,.36,1)}
    .wt-stage-veil.fade{opacity:0}
    .wt-stage-title{font:700 clamp(22px,3.2vw,34px)/1 "Barlow Condensed","Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#f5f4f0;opacity:.92}
    .wt-stage-bar{position:relative;width:min(180px,44vw);height:1.5px;border-radius:999px;background:rgba(255,255,255,.14);overflow:hidden}
    .wt-stage-bar i{position:absolute;inset:0;background:#f5f4f0;transform-origin:left center;transform:scaleX(.08);transition:transform 420ms cubic-bezier(.22,1,.36,1)}
    .wt-stage-bar.loading i{animation:wtSweep 1.15s cubic-bezier(.45,0,.55,1) infinite}
    @keyframes wtSweep{0%{transform:translateX(-100%) scaleX(.42)}100%{transform:translateX(240%) scaleX(.42)}}
    .wt-win iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#0d0d10;z-index:1;opacity:0;transform:scale(.992);transition:opacity 260ms cubic-bezier(.22,1,.36,1),transform 360ms cubic-bezier(.16,1,.3,1)}
    .wt-win iframe.ready{opacity:1;transform:scale(1)}
    html.wt-under body{overflow:hidden !important}
    @media (prefers-reduced-motion:reduce){.wt-backdrop,.wt-win,.wt-win iframe,.wt-stage-veil{transition:none !important}.wt-stage-bar.loading i{animation:none !important}}
  `;
  document.head.appendChild(css);

  // Only Homepage hosts the seamless live iframe window portal; inside a lab iframe, just listen for back navigation!
  if (!inLab && !inFrame) {
    let activeWin = null;
    let savedCardRect = null;
    let savedCardRad = "16px";
    let origUrl = location.pathname + location.search + location.hash;
    let closing = false;
    let backdrop = null;
    const prefetched = new Set();

    // Intent prefetch (hover, touch, keyboard focus) so clicking ANY Lab or World card opens instantaneously
    function prefetchDoc(href) {
      if (!href || !href.startsWith("lab/") || href.startsWith("http") || prefetched.has(href)) return;
      prefetched.add(href);
      const lk = document.createElement("link");
      lk.rel = "prefetch";
      lk.as = "document";
      lk.href = href;
      document.head.appendChild(lk);
    }
    ["pointerenter", "touchstart", "focusin"].forEach(evName => {
      document.addEventListener(evName, e => {
        const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
        if (a) prefetchDoc(a.getAttribute("href"));
      }, { capture: true, passive: true });
    });

    // Post-load idle Lab bundle warmer (~850 KB raw / ~220 KB gzipped for ALL 31 Lab HTMLs + shared chrome; NEVER touches 45 MB GLBs!)
    function startIdleBundlePreload() {
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (conn && (conn.saveData || /(^|-)2g$/i.test(conn.effectiveType || ""))) return;

      const core = [
        "lab/lab.css?v=20261228n5",
        "lab/lab-nav.js?v=20261228n4",
        "assets/char-life.js?v=6",
      ];
      const pages = [];
      document.querySelectorAll('a[href^="lab/"]').forEach(a => {
        const h = a.getAttribute("href");
        if (h && !h.startsWith("http") && !pages.includes(h) && !prefetched.has(h)) pages.push(h);
      });
      const queue = [...core, ...pages];
      let idx = 0, active = 0;

      const pump = () => {
        if (document.documentElement.classList.contains("wt-under")) return;
        while (active < 3 && idx < queue.length) {
          const url = queue[idx++];
          prefetched.add(url);
          active++;
          fetch(url, { priority: "low", credentials: "same-origin" })
            .catch(() => {})
            .finally(() => {
              active--;
              if (idx < queue.length) setTimeout(pump, 100);
            });
        }
      };
      pump();
    }
    const scheduleWarm = () => {
      if ("requestIdleCallback" in window) requestIdleCallback(() => setTimeout(startIdleBundlePreload, 1800), { timeout: 4500 });
      else setTimeout(startIdleBundlePreload, 2600);
    };
    if (document.readyState === "complete") scheduleWarm();
    else addEventListener("load", scheduleWarm, { once: true });

    function getVisual(anchor) {
      const host = anchor.closest(".lab-card, .wg-item, .we-item") || anchor;
      const frame = host.querySelector(".lab-frame, .wg-media, .we-media") || host;
      const rect = frame.getBoundingClientRect();
      const cs = getComputedStyle(frame);
      const rad = cs.borderTopLeftRadius || "16px";
      const lbl = host.querySelector("h3, strong");
      return { rect, rad, title: lbl ? lbl.textContent.trim() : "", frame };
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

      // Real live study iframe staged underneath the matte veil (no blurry stretched card snapshot!)
      const frame = document.createElement("iframe");
      frame.src = href;
      frame.title = vis.title || "Interactive study";
      frame.setAttribute("allow", "fullscreen; autoplay");
      frame.setAttribute("allowfullscreen", "");

      // Minimal matte studio staging curtain (title + razor-thin progress line only while loading)
      const veil = document.createElement("div");
      veil.className = "wt-stage-veil";
      const titleEl = document.createElement("div");
      titleEl.className = "wt-stage-title";
      titleEl.textContent = vis.title || "Study";
      const bar = document.createElement("div");
      bar.className = "wt-stage-bar loading";
      bar.appendChild(document.createElement("i"));
      veil.appendChild(titleEl);
      veil.appendChild(bar);

      win.appendChild(frame);
      win.appendChild(veil);
      document.body.appendChild(win);
      document.documentElement.classList.add("wt-under");
      activeWin = { win, frame, veil, bar, backdrop, sourceFrame: vis.frame };

      // Keep source card slot clean while the studio window lifts out
      if (vis.frame) vis.frame.style.visibility = "hidden";

      let revealed = false;
      const revealLive = () => {
        if (revealed || !activeWin) return;
        revealed = true;
        bar.classList.remove("loading");
        const fill = bar.firstChild;
        if (fill) fill.style.transform = "scaleX(1)";
        // Reveal ONLY once the embedded scene has finished load + painted two layout frames
        frame.classList.add("ready");
        veil.classList.add("fade");
        setTimeout(() => { if (veil && veil.parentNode) veil.style.display = "none"; }, 280);
      };

      frame.addEventListener("load", () => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setTimeout(revealLive, 60);
          });
        });
      }, { once: true });
      setTimeout(revealLive, 3200);

      // Expand cleanly from exact card rect -> full viewport matte window
      const dur = REDUCED ? 0 : 480;
      const ease = "cubic-bezier(.16,1,.3,1)";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          backdrop.classList.add("open");
          win.style.transition = `left ${dur}ms ${ease},top ${dur}ms ${ease},width ${dur}ms ${ease},height ${dur}ms ${ease},border-radius ${dur}ms ${ease}`;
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
      const { win, backdrop: bd, veil, sourceFrame } = activeWin;
      let target = savedCardRect;
      if (sourceFrame && sourceFrame.isConnected) {
        const nr = sourceFrame.getBoundingClientRect();
        if (nr.width >= 32 && nr.height >= 32) {
          target = { left: nr.left, top: nr.top, width: nr.width, height: nr.height };
        }
      }
      if (veil) {
        veil.style.display = "flex";
        veil.classList.remove("fade");
      }
      const dur = REDUCED ? 0 : 380;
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
          win.style.transform = "scale(.90)";
        }
        win.style.opacity = "0";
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

    // Intercept lab & world card clicks -> open clean expanding studio window portal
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
    sc.src = `${srcBase}g5-roamer.js?v=m36`;
    sc.defer = true;
    document.head.appendChild(sc);
  }
})();
