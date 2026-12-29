// Silky-Smooth Anime Gear 5 Living Companion — Real 3D (Homepage) + 8-Frame Blender Sprite Loops (Lab pages)
(function () {
  if (window.__g5RoamInit) return;
  window.__g5RoamInit = true;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const path = location.pathname.replace(/\\/g, "/");
  if (window.self !== window.top) return; // Keep only one companion tab when opened inside window portal
  if (path.endsWith("/rubber-gear.html") || path.endsWith("rubber-gear.html")) return;

  const initRoamer = () => {
  const inLab = path.includes("/lab/");
  const ASSET_BASE = inLab ? "../assets/" : "assets/";
  const ARENA_URL = inLab ? "rubber-gear.html" : "lab/rubber-gear.html";
  const STORAGE_KEY = "g5_roam_enabled"; // Opt-in: asleep on first visit until visitor clicks Wake Guide, then stays active everywhere!

  const style = document.createElement("style");
  style.textContent = `
    .g5r-layer{position:fixed;inset:0;pointer-events:none;z-index:92;overflow:hidden;transition:opacity .5s ease}
    .g5r-gl{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:91;display:block;transition:opacity .55s ease}
    .g5r-wrap{position:fixed;left:0;top:0;pointer-events:auto;cursor:pointer;transform-origin:50% 80%;will-change:transform,opacity;user-select:none;-webkit-user-select:none;opacity:0;transition:opacity .65s ease}
    .g5r-wrap.vis{opacity:1}
    .g5r-sprite{position:relative;width:100%;aspect-ratio:1/1;background-repeat:no-repeat;background-size:800% 100%;pointer-events:none;filter:drop-shadow(0 10px 22px rgba(255,244,200,.24)) drop-shadow(0 14px 28px rgba(0,0,0,.32))}
    .g5r-aura{position:absolute;left:50%;top:50%;width:108%;height:108%;border-radius:50%;transform:translate(-50%,-50%);border:2px solid rgba(255,240,185,.55);box-shadow:0 0 24px rgba(255,232,162,.35);pointer-events:none;animation:g5rDrum 1.25s ease-out infinite}
    @keyframes g5rDrum{0%{transform:translate(-50%,-50%) scale(.62);opacity:.78}22%{transform:translate(-50%,-50%) scale(.82);opacity:.38}34%{transform:translate(-50%,-50%) scale(.68);opacity:.72}100%{transform:translate(-50%,-50%) scale(1.22);opacity:0}}
    .g5r-cloudbase{position:absolute;left:50%;bottom:4%;width:66%;height:18%;border-radius:999px;transform:translateX(-50%);background:radial-gradient(ellipse at center,rgba(255,255,255,.88) 0%,rgba(232,240,255,.52) 60%,rgba(255,255,255,0) 100%);pointer-events:none}
    .g5r-hit{position:fixed;pointer-events:auto;cursor:pointer;z-index:94;background:transparent;border:0;padding:0;outline:none}
    .g5r-puff{position:fixed;border-radius:50%;pointer-events:none;z-index:90;background:radial-gradient(circle,rgba(255,255,255,.88) 0%,rgba(232,240,255,.45) 55%,rgba(255,255,255,0) 100%);animation:g5rPuff .8s cubic-bezier(.16,.84,.44,1) forwards}
    @keyframes g5rPuff{0%{opacity:.85;transform:translate(-50%,-50%) scale(.3)}100%{opacity:0;transform:translate(-50%,-50%) scale(2.05)}}
    .g5r-ring{position:fixed;border-radius:50%;border:2px solid rgba(255,244,200,.85);pointer-events:none;z-index:90;animation:g5rRing .72s cubic-bezier(.16,.84,.44,1) forwards}
    @keyframes g5rRing{0%{opacity:.9;transform:translate(-50%,-50%) scale(.25)}100%{opacity:0;transform:translate(-50%,-50%) scale(2.4)}}
    .g5r-pop{position:fixed;pointer-events:none;z-index:96;font:800 15px/1 "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.04em;color:#fff7c8;text-shadow:0 2px 0 #10121b,0 0 12px rgba(255,214,102,.85);animation:g5rPop .78s cubic-bezier(.2,1.4,.35,1) forwards}
    @keyframes g5rPop{0%{opacity:0;transform:translate(-50%,-50%) scale(.35) rotate(-8deg)}22%{opacity:1;transform:translate(-50%,-95%) scale(1.16) rotate(4deg)}100%{opacity:0;transform:translate(-50%,-165%) scale(.86) rotate(-3deg)}}
    .g5r-star{position:fixed;pointer-events:none;z-index:95;width:10px;height:10px;background:#ffe98a;clip-path:polygon(50% 0%,62% 36%,100% 50%,62% 64%,50% 100%,38% 64%,0% 50%,38% 36%);animation:g5rStar .75s ease-out forwards}
    @keyframes g5rStar{0%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(0)}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.15) rotate(220deg)}}
    /* Whisper-sleek left-edge pull-tab drawer — hides cleanly off-edge so the website breathes 100%! */
    .g5r-drawer{position:fixed;left:0;right:auto;top:56%;z-index:97;display:flex;align-items:stretch;transform:translate3d(calc(-100% + 20px),-50%,0);transition:transform .34s cubic-bezier(.22,1.18,.32,1);touch-action:pan-y;user-select:none;-webkit-user-select:none;pointer-events:auto;will-change:transform}
    .g5r-drawer.dragging{transition:none}
    .g5r-drawer.open{transform:translate3d(0,-50%,0)}
    .g5r-handle{all:unset;box-sizing:border-box;cursor:grab;width:20px;min-height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border-radius:0 14px 14px 0;background:rgba(16,18,26,.78);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,232,152,.34);border-left:0;box-shadow:6px 0 24px rgba(0,0,0,.28),inset -1px 0 0 rgba(255,255,255,.16);color:rgba(255,238,184,.82);transition:width .2s ease,background .2s ease,border-color .2s ease}
    .g5r-handle:active{cursor:grabbing}
    .g5r-drawer:not(.open):hover .g5r-handle{background:rgba(20,24,36,.92);border-color:rgba(255,232,152,.72);color:#fff2be}
    .g5r-handle-bar{width:3px;height:26px;border-radius:999px;background:linear-gradient(180deg,rgba(255,242,190,.92),rgba(242,184,75,.68));box-shadow:0 0 10px rgba(255,224,122,.55);transition:background .25s ease,box-shadow .25s ease}
    .g5r-drawer.active .g5r-handle-bar{background:linear-gradient(180deg,#aaffd2,#28c77b);box-shadow:0 0 10px rgba(70,224,154,.65)}
    .g5r-handle-chev{display:block;width:10px;height:10px;transition:transform .28s cubic-bezier(.22,1.18,.32,1)}
    .g5r-drawer.open .g5r-handle-chev{transform:rotate(180deg)}
    .g5r-drawer.sleeping:not(.open) .g5r-handle{animation:g5rTabPulse 3.6s ease-in-out infinite}
    @keyframes g5rTabPulse{0%,100%{box-shadow:6px 0 22px rgba(0,0,0,.26),inset -1px 0 0 rgba(255,255,255,.16)}50%{box-shadow:8px 0 26px rgba(242,184,75,.28),inset -1px 0 0 rgba(255,240,185,.42)}}
    .g5r-tray{display:flex;align-items:center;gap:10px;padding:10px 10px 10px 14px;background:rgba(15,17,24,.90);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-top:1px solid rgba(255,232,152,.32);border-bottom:1px solid rgba(255,232,152,.32);box-shadow:14px 12px 34px rgba(0,0,0,.44);color:#f8f5ea;font:600 12px/1 "Plus Jakarta Sans",system-ui,sans-serif;white-space:nowrap}
    .g5r-tray-pic{width:38px;height:38px;border-radius:10px;overflow:hidden;flex-shrink:0;background:radial-gradient(circle at 40% 28%,#2f3954 0%,#121520 75%);border:1px solid rgba(255,232,152,.38);position:relative}
    .g5r-tray-pic img{position:absolute;left:50%;top:50%;width:118%;height:auto;max-width:none;transform:translate(-50%,-48%);filter:drop-shadow(0 2px 5px rgba(0,0,0,.55))}
    .g5r-tray-meta{display:flex;flex-direction:column;gap:3px;padding-right:2px}
    .g5r-tray-meta strong{font-size:12px;font-weight:700;letter-spacing:-.01em;color:#fffdf6}
    .g5r-tray-meta small{font-size:10px;font-weight:500;color:rgba(248,245,234,.58)}
    .g5r-btn{all:unset;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;height:30px;padding:0 12px;border-radius:999px;font-size:11.5px;font-weight:700;background:linear-gradient(135deg,#ffe286,#e6a828);color:#14120c;box-shadow:0 4px 14px rgba(242,184,75,.32);transition:transform .14s ease,filter .14s ease}
    .g5r-btn:hover{filter:brightness(1.06);transform:translateY(-1px)}
    .g5r-btn:active{transform:scale(.95)}
    .g5r-btn.sec{background:rgba(255,255,255,.10);color:#f8f5ea;box-shadow:none;border:1px solid rgba(255,255,255,.16);padding:0 10px}
    .g5r-btn.sec:hover{background:rgba(255,255,255,.18)}
    .g5r-btn.hide{background:rgba(255,255,255,.06);color:rgba(255,255,255,.72);box-shadow:none;border:1px solid rgba(255,255,255,.10);padding:0 9px;font-size:14px}
    .g5r-btn.hide:hover{background:rgba(200,40,32,.36);color:#fff;border-color:rgba(255,102,82,.55)}
    .g5r-tray a.g5r-btn{text-decoration:none}
    @media (max-width:780px){
      .g5r-drawer{top:62%;transform:translate3d(calc(-100% + 18px),-50%,0)}
      .g5r-drawer.open{transform:translate3d(0,-50%,0)}
      .g5r-handle{width:18px;min-height:74px;border-radius:0 12px 12px 0}
      .g5r-tray{padding:9px 9px 9px 12px;gap:8px}
      .g5r-tray-meta small{display:none}
    }
    /* Dynamic Steam-Puff Bridge emerging physically straight out of the character into the cloud/tip! */
    .g5r-tether{position:fixed;inset:0;pointer-events:none;z-index:97;opacity:0;transition:opacity .22s ease}
    .g5r-tether.show{opacity:1}
    .g5r-tether-p{position:fixed;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle at 38% 34%,#ffffff 0%,#f4f7ff 70%,#d5def2 100%);border:1.8px solid #bec9e2;box-shadow:0 4px 12px rgba(10,14,32,.22),inset 0 2px 3px rgba(255,255,255,.9);transition:transform .28s cubic-bezier(.22,1.4,.35,1),opacity .22s ease}
    /* Authentic Swirling Fluffy Steam-Cloud Tip Bubble (layered SVG lobes + spiral wisps!) */
    .g5r-tip{position:fixed;z-index:96;width:228px;min-height:76px;padding:16px 26px 18px;display:flex;align-items:center;justify-content:center;text-align:center;color:#181b28;font:700 11.5px/1.3 "Plus Jakarta Sans","Cairo",system-ui,sans-serif;cursor:pointer;pointer-events:auto;opacity:0;transform:scale(.14);transition:opacity .26s ease,transform .38s cubic-bezier(.2,1.38,.32,1);filter:drop-shadow(0 12px 24px rgba(10,14,32,.26)) drop-shadow(0 0 12px rgba(255,244,205,.38))}
    .g5r-tip.show{opacity:1;transform:scale(1);animation:g5cBob 3.6s ease-in-out infinite}
    .g5r-tip svg.g5t-bg{position:absolute;inset:-14px -18px -18px -18px;width:calc(100% + 36px);height:calc(100% + 32px);pointer-events:none;z-index:0;overflow:visible}
    .g5r-tip span.g5t-txt{position:relative;z-index:1;display:block}
    .g5r-tip.tail-l svg.g5t-bg{transform:scaleX(-1)}
    .g5r-tip.rtl{direction:rtl}
    @keyframes g5cBob{0%,100%{margin-top:0}50%{margin-top:-5px}}
    /* Authentic Sculpted Swirling Steam-Cloud Chat Dialog (blooms directly from the character!) */
    .g5r-cloud{position:fixed;z-index:98;width:min(352px,calc(100vw - 26px));max-height:min(460px,calc(100vh - 116px));padding:26px 24px 20px;display:flex;flex-direction:column;background:transparent;color:#151824;pointer-events:auto;opacity:0;transform:scale(.08);transition:opacity .24s ease,transform .42s cubic-bezier(.2,1.32,.30,1);font-family:"Plus Jakarta Sans","Cairo",system-ui,sans-serif;overflow:visible;filter:drop-shadow(0 20px 44px rgba(8,11,26,.34)) drop-shadow(0 0 18px rgba(255,243,200,.24))}
    .g5r-cloud.open{opacity:1;transform:scale(1);animation:g5cBob 4.6s ease-in-out infinite}
    .g5r-cloud.rtl{direction:rtl;text-align:right}
    .g5c-shell{position:absolute;inset:-18px -22px -26px -22px;width:calc(100% + 44px);height:calc(100% + 44px);pointer-events:none;z-index:0;overflow:visible}
    .g5r-cloud.tail-l{transform-origin:12% 92%}
    .g5r-cloud.tail-l .g5c-shell{transform:scaleX(-1)}
    .g5c-inner{position:relative;z-index:1;display:flex;flex-direction:column;min-height:0;flex:1;padding:2px 4px 0}
    .g5c-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 6px 8px;border-bottom:1.5px dashed rgba(30,38,68,.14)}
    .g5c-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:800;letter-spacing:-.01em;color:#151824}
    .g5c-dot{width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff6c8,#e89a00);box-shadow:0 0 0 3px rgba(242,184,75,.34)}
    .g5c-tools{display:flex;align-items:center;gap:5px}
    .g5c-lang,.g5c-close{all:unset;cursor:pointer;font-size:10.5px;font-weight:700;padding:4px 9px;border-radius:999px;background:rgba(218,226,246,.65);color:#171c2e;border:1px solid rgba(30,38,68,.10);transition:background .18s}
    .g5c-lang:hover,.g5c-close:hover{background:#ffeaa0}
    .g5c-close{width:22px;height:22px;padding:0;display:grid;place-items:center;font-size:14px}
    .g5c-msgs{flex:1;overflow-y:auto;padding:10px 4px 8px;display:flex;flex-direction:column;gap:8px;max-height:222px;scrollbar-width:thin}
    .g5c-msg{max-width:93%;padding:9px 13px;border-radius:18px;font-size:11.8px;line-height:1.45;word-wrap:break-word;box-shadow:0 3px 10px rgba(20,26,48,.06)}
    .g5c-msg.bot{align-self:flex-start;background:rgba(232,238,252,.82);color:#151824;border:1px solid rgba(182,196,228,.55);border-bottom-left-radius:6px}
    .g5r-cloud.rtl .g5c-msg.bot{border-bottom-left-radius:18px;border-bottom-right-radius:6px}
    .g5c-msg.usr{align-self:flex-end;background:linear-gradient(135deg,#1d2236,#10131e);color:#fffdf6;border-bottom-right-radius:6px}
    .g5r-cloud.rtl .g5c-msg.usr{border-bottom-right-radius:18px;border-bottom-left-radius:6px}
    .g5c-msg strong{color:#b01d16}
    .g5c-links{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}
    .g5c-link{display:inline-flex;align-items:center;gap:4px;font-size:10.3px;font-weight:700;padding:4px 9px;border-radius:999px;background:#fff;border:1.5px solid rgba(28,36,64,.16);color:#151824;text-decoration:none;cursor:pointer;transition:transform .14s,background .14s}
    .g5c-link:hover{background:#ffeaa0;transform:translateY(-1px)}
    .g5c-chips{display:flex;flex-wrap:wrap;gap:5px;padding:2px 2px 8px}
    .g5c-chip{all:unset;cursor:pointer;font-size:10.3px;font-weight:700;padding:4.5px 9px;border-radius:999px;background:rgba(255,235,168,.55);color:#3a2700;border:1px solid rgba(212,158,34,.38);transition:background .15s,transform .12s}
    .g5c-chip:hover{background:rgba(255,222,118,.88);transform:translateY(-1px)}
    .g5c-form{display:flex;align-items:center;gap:6px;padding:8px 2px 2px;border-top:1.5px dashed rgba(30,38,68,.14)}
    .g5c-in{flex:1;min-width:0;border:1.5px solid rgba(28,36,64,.18);border-radius:999px;background:rgba(255,255,255,.95);color:#121520;padding:7px 12px;font:600 11.5px/1.2 "Plus Jakarta Sans","Cairo",system-ui,sans-serif;outline:none}
    .g5c-in:focus{border-color:#c82820;box-shadow:0 0 0 3px rgba(200,40,32,.14)}
    .g5c-send{all:unset;cursor:pointer;width:31px;height:31px;border-radius:50%;background:linear-gradient(135deg,#1e2438,#10131e);color:#fff6c8;display:grid;place-items:center;font-size:13px;font-weight:800;flex-shrink:0;transition:transform .14s,background .16s}
    .g5c-send:hover{background:#c82820;transform:scale(1.08)}
    @media (max-width:600px){.g5r-cloud{left:14px !important;right:14px !important;bottom:76px !important;top:auto !important;width:auto;max-height:56vh;padding:22px 18px 16px}}
    /* Awwwards Fourth-Wall Scrollbar Rail & Glowing Drag Handle (visible ONLY during guided scroll!) */
    .g5r-rail{position:fixed;top:76px;bottom:48px;right:12px;width:4px;border-radius:999px;background:rgba(160,156,148,.34);z-index:93;opacity:0;transition:opacity .32s ease;pointer-events:none}
    .g5r-thumb{position:fixed;right:8px;width:12px;height:52px;border-radius:999px;background:linear-gradient(180deg,#ffe07a 0%,#c82820 100%);box-shadow:0 0 16px rgba(200,40,32,.60),0 0 0 2px rgba(255,252,240,.92);z-index:94;opacity:0;transform:translateY(-50%);transition:opacity .32s ease;pointer-events:none}
    .g5r-rail.on,.g5r-thumb.on{opacity:1}
  `;
  document.head.appendChild(style);

  const layer = document.createElement("div"); layer.className = "g5r-layer"; document.body.appendChild(layer);

  // Opt-in default: stay asleep until the visitor clicks to summon him; once enabled, persist across pages!
  let hidden = true;
  let booted = false;
  try { hidden = localStorage.getItem(STORAGE_KEY) !== "1"; } catch (e) {}
  let glCanvas = null, hitBtn = null;

  // Right-edge pull-tab drawer — starts tucked flush against the edge so the portfolio stays 100% open!
  const dock = document.createElement("aside");
  dock.className = "g5r-drawer";
  dock.setAttribute("aria-label", "Companion guide tab");
  let drawerOpen = false;
  const setDrawer = next => {
    drawerOpen = !!next;
    dock.style.transform = "";
    dock.classList.toggle("open", drawerOpen);
    const hBtn = dock.querySelector("#g5rHandle");
    if (hBtn) hBtn.setAttribute("aria-expanded", String(drawerOpen));
  };
  const wakeGuide = () => {
    hidden = false;
    try { localStorage.setItem(STORAGE_KEY, "1"); } catch (err) {}
    layer.style.display = "block";
    layer.style.opacity = "1";
    if (!booted) {
      booted = true;
      boot();
    } else {
      if (glCanvas) glCanvas.style.display = "block";
      if (hitBtn) hitBtn.style.display = "block";
    }
    syncDock();
    setDrawer(false);
    puffAt(52, innerHeight * 0.56, 78);
    burstStars(52, innerHeight * 0.56, 7);
  };
  const sleepGuide = () => {
    hidden = true;
    try { localStorage.setItem(STORAGE_KEY, "0"); } catch (err) {}
    closeCloud(false);
    clearTimeout(tipHideTm);
    tipEl.classList.remove("show");
    tetherEl.classList.remove("show");
    layer.style.opacity = "0";
    layer.style.display = "none";
    if (glCanvas) glCanvas.style.display = "none";
    if (hitBtn) hitBtn.style.display = "none";
    syncDock();
    setDrawer(false);
  };
  const syncDock = () => {
    dock.classList.toggle("active", !hidden);
    dock.classList.toggle("sleeping", hidden);
    const handleHtml = `<button type="button" class="g5r-handle" id="g5rHandle" aria-label="${drawerOpen ? "Tuck guide tab" : "Pull out guide"}" aria-expanded="${drawerOpen}"><svg class="g5r-handle-chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 2l4 4-4 4"/></svg><span class="g5r-handle-bar" aria-hidden="true"></span></button>`;
    const trayHtml = hidden
      ? `<div class="g5r-tray"><div class="g5r-tray-pic"><img src="${ASSET_BASE}g5-icon-3d.webp?v=6" alt="Guide preview" loading="lazy" decoding="async" /></div><div class="g5r-tray-meta"><strong>Guide</strong><small>Pull to summon</small></div><button type="button" class="g5r-btn" id="g5rTog">Summon</button></div>`
      : `<div class="g5r-tray"><div class="g5r-tray-pic"><img src="${ASSET_BASE}g5-icon-3d.webp?v=6" alt="Guide active" loading="lazy" decoding="async" /></div><button type="button" class="g5r-btn" id="g5rAsk">Ask</button><a class="g5r-btn sec" href="${ARENA_URL}">Arena &rarr;</a><button type="button" class="g5r-btn hide" id="g5rTog" title="Hide guide">&times;</button></div>`;
    dock.innerHTML = `${trayHtml}${handleHtml}`;
    const askBtn = dock.querySelector("#g5rAsk");
    if (askBtn) askBtn.onclick = e => { e.stopPropagation(); setDrawer(false); openCloud(); };
    const btn = dock.querySelector("#g5rTog");
    if (btn) btn.onclick = e => {
      e.stopPropagation();
      if (hidden) wakeGuide();
      else sleepGuide();
    };
    wireHandleDrag(dock.querySelector("#g5rHandle"));
  };
  function wireHandleDrag(handle) {
    if (!handle) return;
    let pid = null, startX = 0, baseShift = 0, moved = false, trayW = 200;
    handle.addEventListener("pointerdown", e => {
      pid = e.pointerId; startX = e.clientX; moved = false;
      trayW = Math.max(120, dock.getBoundingClientRect().width - (innerWidth <= 780 ? 18 : 20));
      baseShift = drawerOpen ? 0 : -trayW;
      dock.classList.add("dragging");
      try { handle.setPointerCapture(pid); } catch (err) {}
    });
    handle.addEventListener("pointermove", e => {
      if (pid === null || e.pointerId !== pid) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) moved = true;
      if (!moved) return;
      const shift = Math.min(0, Math.max(-trayW, baseShift + dx));
      dock.style.transform = `translate3d(${shift.toFixed(1)}px,-50%,0)`;
    });
    const finish = e => {
      if (pid === null || e.pointerId !== pid) return;
      const dx = e.clientX - startX;
      dock.classList.remove("dragging");
      dock.style.transform = "";
      try { handle.releasePointerCapture(pid); } catch (err) {}
      pid = null;
      if (!moved) { setDrawer(!drawerOpen); return; }
      if (!drawerOpen) {
        if (dx > 40) setDrawer(true);
        else setDrawer(false);
      } else {
        if (dx < -36) setDrawer(false);
        else setDrawer(true);
      }
    };
    handle.addEventListener("pointerup", finish);
    handle.addEventListener("pointercancel", finish);
  }
  document.addEventListener("click", e => {
    if (drawerOpen && !dock.contains(e.target)) setDrawer(false);
  });
  document.body.appendChild(dock);
  if (hidden) layer.style.display = "none";
  syncDock();

  // ===== Portfolio Speech-Cloud Assistant (100% Real Facts, EN/AR, Zero API Lag!) =====
  let chatOpen = false, lang = "en", greeted = false, tipHideTm = null;
  let anchorProvider = () => ({ sx: innerWidth - 110, sy: innerHeight * 0.52, sz: 120 });

  const pageLabel = () => {
    const h1 = document.querySelector(".hud-title h1");
    if (h1 && h1.textContent.trim()) return h1.textContent.trim();
    return document.title.replace(/—.*/, "").trim() || "this page";
  };

  const UI_TXT = {
    en: {
      title: "Guide Cloud",
      placeholder: "Ask about Mohammed, projects, CV…",
      langBtn: "عربي",
      welcome: inLab
        ? `Hey! I'm hanging out inside <strong>${pageLabel()}</strong>. Want the quick story on Mohammed's work, awards, sports, or CV?`
        : "Hey! I'm Mohammed's roaming guide. Ask me about his <strong>projects</strong>, <strong>3D lab</strong>, <strong>awards</strong>, <strong>sports</strong>, or <strong>CV</strong>!",
      tip: inLab ? `Need a guide? Tap me.` : "Need a quick tour? Tap me.",
      chips: [
        ["who", "Who is he?"],
        ["projects", "Projects"],
        ["lab", "3D Lab"],
        ["sports", "Sports & Life"],
        ["contact", "CV & Contact"],
        ["fun", "Do a flip!"],
      ],
    },
    ar: {
      title: "سحابة المساعد",
      placeholder: "اسأل عن محمد، المشاريع، الـ CV…",
      langBtn: "EN",
      welcome: inLab
        ? `أهلاً! أنا معاك جوه <strong>${pageLabel()}</strong>. تحب تعرف أكتر عن شغل محمد، جوائزه، هواياته، أو تحمّل الـ CV؟`
        : "أهلاً بيك! أنا المساعد الطاير بتاع محمد. اسألني عن <strong>مشاريعه</strong>، <strong>المعمل الـ 3D</strong>، <strong>الجوائز</strong>، <strong>الرياضة</strong>، أو <strong>الـ CV</strong>!",
      tip: inLab ? "عايز جولة سريعة؟ دوس عليّ." : "عايز أعرفك على محمد؟ دوس عليّ.",
      chips: [
        ["who", "مين محمد؟"],
        ["projects", "المشاريع"],
        ["lab", "المعمل"],
        ["sports", "الرياضة والهوايات"],
        ["contact", "الـ CV والتواصل"],
        ["fun", "اعمل شقلبة!"],
      ],
    },
  };

  const toHomeHash = h => inLab ? `../index.html#${h}` : `#${h}`;
  const toCv = f => inLab ? `../cv/${f}` : `cv/${f}`;

  function getReply(raw) {
    const q = (raw || "").toLowerCase().trim();
    const isAr = lang === "ar" || /[\u0600-\u06FF]/.test(q);
    const has = re => re.test(q);

    // Fun interactive banter -> actually makes him spin & puff!
    if (has(/flip|spin|jump|bounce|trick|dance|شقلب|لف|نط|اقفز|اضحك|hello|hi\b|hey\b|اهلا|أهلا|سلام|ازيك|إزيك/)) {
      if (has(/flip|spin|jump|bounce|trick|dance|شقلب|لف|نط|اقفز/)) {
        triggerFunAction();
        return {
          text: isAr
            ? "يلااا بينا! <strong>BOING!</strong> لو عايز تحارب وتطير وترمى برق في الهوا، خش حلبة <strong>Rubber Gear</strong>!"
            : "WOOHOO! <strong>BOING!</strong> Want to actually fly, go giant, and hurl sky bolts? Jump into the <strong>Rubber Gear</strong> arena!",
          links: [{ label: isAr ? "العب الحلبة ↗" : "Play Arena ↗", href: ARENA_URL }],
        };
      }
      return {
        text: isAr
          ? "أهلاً بيك! قولّي تحب تعرف إيه: مشاريع محمد، شغله في الـ AI والـ 3D، هواياته، ولا تحمل الـ CV؟"
          : "Hey there! What should we check out first — Mohammed's projects, AI & 3D lab, sports, or his CV?",
        links: [{ label: isAr ? "المشاريع" : "Projects", href: toHomeHash("work") }, { label: isAr ? "المعمل" : "3D Lab", href: toHomeHash("lab") }],
      };
    }

    // Specific projects
    if (has(/genta|shark|rag|جينتا|شارك/)) {
      return {
        text: isAr
          ? "<strong>Genta AI</strong> (المركز الأول في <strong>GIU SharkTech</strong> مايو 2026): منصة AI محلية بتوجه الطلبات بين أكتر من موديل مع <strong>RAG</strong> وحساب عائد الاستخدام، واتعرضت على نواب رؤساء من e& وOrange Egypt وIbnsina Pharma."
          : "<strong>Genta</strong> won <strong>1st Place at GIU SharkTech (May 2026)</strong>. It's a local-first AI orchestration platform with multi-model routing, BYOK privacy, RAG pipelines, and an ROI Mirror — pitched to VPs from e&, Orange Egypt, and Ibnsina Pharma.",
        links: [
          { label: isAr ? "عرض RAG" : "RAG Lab ↗", href: inLab ? "rag-constellation.html" : "lab/rag-constellation.html" },
          { label: isAr ? "كل المشاريع" : "All Work", href: toHomeHash("work") },
        ],
      };
    }
    if (has(/superpay|e&|pos|terminal|سوبر|دفع|باي/)) {
      return {
        text: isAr
          ? "<strong>SuperPay by e&</strong>: محمد اشتغل متدرب تطوير منتجات بعد فوزه بالمركز الأول في تحدي e& Fintech Accelerator، وبنى موقع <strong>3D تفاعلي</strong> لماكينة الدفع بيشتغل مع السكرول وعربي/إنجليزي."
          : "<strong>SuperPay by e&</strong>: Mohammed interned in product development after a 1st-place pitch for the e& Fintech Accelerator, and built a live scroll-driven <strong>3D POS terminal showcase</strong> with EN/AR & dark/light modes.",
        links: [{ label: isAr ? "افتح الموقع ↗" : "Live 3D Site ↗", href: "https://superpay-showcase.mohammedwaleedfatthy.chatgpt.site/", ext: true }],
      };
    }
    if (has(/mawareth|inherit|legal|finyology|مواريث|ميراث|قانون/)) {
      return {
        text: isAr
          ? "<strong>Mawareth</strong>: منصة قانونية-تقنية بتحول قوانين المواريث المصرية لخطوات رقمية واضحة. كسبت <strong>المركز الأول وأحسن مشروع ريادي</strong> في GIU First Poster Conference واتقدمت في CBE FinYology 2026."
          : "<strong>Mawareth</strong> turns Egyptian inheritance law into clear executable workflows with escrow & SaaS tiers. Won <strong>1st Place & Best Entrepreneur Project</strong> at GIU First Poster Conference and submitted to CBE FinYology 2026.",
        links: [{ label: isAr ? "المشاريع" : "View Work", href: toHomeHash("work") }],
      };
    }
    if (has(/kiddo|cereal|mascot|كيدو|منتجات/)) {
      return {
        text: isAr
          ? "<strong>Kiddo Arabia</strong>: متجر لايف عربي/إنجليزي لـ <strong>17 منتج</strong> موجودين في Carrefour وSpinneys وTalabat وBreadfast، وفيه شخصيات وألعاب صغيرة وكتب تلوين ووصفات!"
          : "<strong>Kiddo Arabia</strong> is a live bilingual storefront for <strong>17 breakfast products</strong> stocked at Carrefour, Spinneys, Talabat, and Breadfast — complete with mascots, mini-games, coloring books, and recipes.",
        links: [{ label: "kiddo-kid.com ↗", href: "https://kiddo-kid.com/", ext: true }],
      };
    }
    if (has(/s2c|nouna|4u|food|طعام|نونا/)) {
      return {
        text: isAr
          ? "<strong>S2C Food Group</strong>: موقع شركاتي لايف عربي/إنجليزي بيجمع براندات Nouna وKiddo و4U في المنطقة مع SEO متكامل وبدون أخطاء."
          : "<strong>S2C Food Group</strong> is a live bilingual corporate website uniting Nouna, Kiddo, and 4U across MENA, built with clean HTML/CSS/JS, Schema.org JSON-LD, and hreflang SEO.",
        links: [{ label: "s2cfood.com ↗", href: "https://s2cfood.com/", ext: true }],
      };
    }
    if (has(/taskeen|hr|maf|carrefour|price|phish|spark|تسكين|كارفور|اسعار|تصيد/)) {
      return {
        text: isAr
          ? "من أبرز الأنظمة كمان: <strong>Taskeen HR</strong> (SaaS للحضور والعمولات وصلاحيات الأدوار)، و<strong>MAF Flex</strong> (فكرة بنك رقمي فائزة في كارفور مصر)، وموديل <strong>توقع أسعار السيارات المستعملة</strong> (R² = 0.8446)، وكاشف رسائل التصيد بـ <strong>PySpark</strong>."
          : "Also in Mohammed's track record: <strong>Taskeen HR</strong> (full-stack HR SaaS), <strong>MAF Flex</strong> (winning digital-banking concept at Carrefour Egypt), a <strong>Used Car Price Predictor</strong> (Gradient Boosting, R² = 0.8446), and <strong>Phishing Detection</strong> with PySpark MLlib.",
        links: [{ label: isAr ? "شوف الأرشيف" : "See Work & Archive", href: toHomeHash("work") }],
      };
    }

    // Topic: Projects overview (checked BEFORE generic "mohammed" bio match so "ايه مشاريع محمد؟" hits Projects!)
    if (has(/project|work|build|ship|award|win|portfolio|مشروع|مشاريع|شغل|اعمال|أعمال|جائزة|جوائز|فاز/)) {
      return {
        text: isAr
          ? "أقوى 6 مشاريع لايف: <strong>Genta AI</strong> (المركز الأول SharkTech)، و<strong>SuperPay by e&</strong> (واجهة 3D للدفع)، و<strong>Mawareth</strong> (المركز الأول Poster Conference)، و<strong>Kiddo Arabia</strong> (17 منتج)، و<strong>S2C Food Group</strong>، و<strong>Taskeen HR</strong>. اسألني عن أي مشروع بالتفصيل!"
          : "Top 6 featured builds: <strong>Genta</strong> (1st Place SharkTech), <strong>SuperPay by e&</strong> (3D POS showcase), <strong>Mawareth</strong> (1st Place Poster Conference), <strong>Kiddo Arabia</strong> (17 products), <strong>S2C Food Group</strong>, and <strong>Taskeen HR</strong>. Ask me about any one of them!",
        links: [
          { label: isAr ? "افتح قسم المشاريع" : "Jump to Work", href: toHomeHash("work") },
          { label: "SuperPay 3D ↗", href: "https://superpay-showcase.mohammedwaleedfatthy.chatgpt.site/", ext: true },
        ],
      };
    }

    // Topic: Lab / 3D / Skills / Tech
    if (has(/lab|3d|shader|webgl|blender|skill|tech|python|js|game|exp|معمل|ثلاثي|شيدر|مهارة|مهارات|برمجة|بايثون|لعبة|العاب|ألعاب/)) {
      return {
        text: isAr
          ? "في قسم <strong>المعمل التفاعلي</strong> فيه <strong>30 تجربة حية</strong> مبنية من الصفر: شيدرز <strong>WebGL</strong>، وفيزياء، وأدوات 3D، وألعاب قابلة للعب زي <strong>Rubber Gear</strong> (حلبة قتال 3D بطيران وبرق!) و<strong>Drift Circuit</strong> و<strong>Elements</strong> و<strong>Aero Tunnel</strong>."
          : "The Creative Lab packs <strong>30 interactive experiments</strong> built from scratch — WebGL shaders, Blender 3D rigs, physics toys, and playable games including <strong>Rubber Gear</strong> (this character's 3D arena!), <strong>Drift Circuit</strong>, <strong>Elements</strong>, and <strong>Aero Tunnel</strong>.",
        links: [
          { label: isAr ? "افتح المعمل" : "Explore Lab", href: toHomeHash("lab") },
          { label: isAr ? "العب Rubber Gear" : "Play Rubber Gear", href: ARENA_URL },
        ],
      };
    }

    // Topic: Sports / Hobbies / Life / Leadership
    if (has(/sport|box|basket|foot|soccer|f1|moto|race|lead|group|hobb|free|clock|رياضة|بوكس|ملاكم|باسكت|سلة|كورة|قدم|سباق|هواي|جروب|قائد|حياة/)) {
      return {
        text: isAr
          ? "بعيد عن الكود: محمد لسه بيتمرّن <strong>Boxing</strong> (توقيت وهدوء تحت الضغط)، ولعب <strong>Basketball</strong> و<strong>Football</strong>، ومهووس بعالم <strong>الموتورسبورت</strong> وصناعة الألعاب، وكان <strong>ماسك جروب الطلاب في جامعة GIU</strong>."
          : "Off the clock: Mohammed actively trains <strong>Boxing</strong> (timing & grit), played <strong>Basketball</strong> & <strong>Football</strong>, obsesses over <strong>motorsport</strong> & game craft, and <strong>led the GIU student group</strong> on campus!",
        links: [{ label: isAr ? "شوف قسم الهوايات" : "Beyond the Code", href: toHomeHash("worlds") }],
      };
    }

    // Topic: CV / Contact / Hire / Email / Phone
    if (has(/cv|resume|contact|email|mail|phone|call|linkedin|hire|reach|سيرة|تواصل|ايميل|إيميل|تليفون|رقم|لينكد|وظف|شغلني|تحميل/)) {
      return {
        text: isAr
          ? "ممتاز! تقدر تحمل الـ CV من تحت أو تبعت لمحمد مباشرة:<br>• <strong>Email:</strong> mohammedwaleedfatthy@gmail.com<br>• <strong>Phone:</strong> +49 1520 6747922"
          : "Easy! Grab a 1-page CV or reach Mohammed directly:<br>• <strong>Email:</strong> mohammedwaleedfatthy@gmail.com<br>• <strong>Phone:</strong> +49 1520 6747922",
        links: [
          { label: "Tech CV PDF", href: toCv("MohammedWaleed_CV_Tech_2027.pdf"), dl: true },
          { label: "Creative CV PDF", href: toCv("MohammedWaleed_CV_CreativeTech_2027.pdf"), dl: true },
          { label: isAr ? "إيميل ↗" : "Email ↗", href: "mailto:mohammedwaleedfatthy@gmail.com" },
          { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/mohammed-waleed-657a60344/", ext: true },
        ],
      };
    }

    // Topic: Who / About / Education / Location / Availability
    if (has(/who|about|bio|mohammed|avail|intern|germany|geisling|reloc|feb|2027|giu|study|where|location|مين|عن|محمد|دراسة|المانيا|ألمانيا|متاح|تدريب|فين|جامعة|هنا/)) {
      return {
        text: isAr
          ? "محمد وليد فتحي طالب <strong>Business Informatics في GIU</strong>، مقيم في <strong>Geislingen an der Steige</strong> بألمانيا (بين أولم وشتوتجارت). بيبني أنظمة <strong>AI وFintech وتجارب 3D</strong> من الصفر، و<strong>متاح في فبراير 2027</strong> لتدريب الفصل التامن ومستعد للانتقال في أي مكان بأوروبا!"
          : "<strong>Mohammed Waleed Fatthy</strong> is a Business Informatics student at <strong>GIU</strong>, based in <strong>Geislingen, Germany</strong> (between Ulm and Stuttgart). He builds AI systems, fintech products, and interactive 3D web experiences end to end. <strong>Available Feb 2027</strong> for his Semester 8 internship across Europe!",
        links: [
          { label: isAr ? "تحميل Tech CV" : "Tech CV PDF", href: toCv("MohammedWaleed_CV_Tech_2027.pdf"), dl: true },
          { label: isAr ? "تواصل معه" : "Contact", href: toHomeHash("contact") },
        ],
      };
    }

    // Smart helpful fallback
    return {
      text: isAr
        ? "سؤال حلو! أنا جاهز أساعدك تعرف عن: <strong>مشاريع محمد</strong> (زي Genta وSuperPay وMawareth وKiddo)، أو <strong>المعمل الـ 3D</strong>، أو <strong>الرياضة</strong>، أو <strong>الـ CV والتواصل</strong>. اختار من الأزرار تحت!"
        : "Good question! Try asking about Mohammed's <strong>projects</strong> (Genta, SuperPay, Mawareth, Kiddo, S2C, Taskeen), his <strong>3D Lab</strong>, <strong>sports & leadership</strong>, or <strong>CV & availability</strong> — or tap a quick button below!",
      links: [
        { label: isAr ? "المشاريع" : "Projects", href: toHomeHash("work") },
        { label: isAr ? "الـ CV" : "Download CV", href: toCv("MohammedWaleed_CV_Tech_2027.pdf"), dl: true },
      ],
    };
  }

  // Build sculpted anime swirling steam-cloud tip bubble & full interactive cloud dialog
  const TIP_SVG = `
    <svg class="g5t-bg" viewBox="0 0 280 124" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="g5tGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="68%" stop-color="#f7f9ff"/>
          <stop offset="100%" stop-color="#dde5f5"/>
        </linearGradient>
      </defs>
      <!-- Outer billowing ink-softened cloud body (true scalloped steam shape!) -->
      <path d="M44,82 C16,80 6,58 22,40 C26,18 56,10 78,22 C94,4 134,2 156,18 C182,4 222,8 236,30 C264,32 276,58 256,78 C246,94 218,98 194,90 C172,102 126,104 98,92 C72,100 50,94 44,82 Z" fill="url(#g5tGrad)" stroke="#c5cfe6" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Signature swirling steam curls at left & right flanks -->
      <path d="M24,46 C8,42 2,26 14,18 C22,12 31,20 26,28 C23,32 17,30 18,25" fill="none" stroke="#eef2fc" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M24,46 C8,42 2,26 14,18 C22,12 31,20 26,28 C23,32 17,30 18,25" fill="none" stroke="#bcc7e2" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M254,48 C268,40 276,26 266,18 C258,12 248,20 253,27" fill="none" stroke="#eef2fc" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M254,48 C268,40 276,26 266,18 C258,12 248,20 253,27" fill="none" stroke="#bcc7e2" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Crisp inner underside curl (live dynamic steam puffs bridge straight from the character!) -->
      <path d="M68,84 C88,92 114,90 130,82" fill="none" stroke="#cfd8ec" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M168,84 C192,90 218,86 232,76" fill="none" stroke="#cfd8ec" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`;

  const CLOUD_SVG = `
    <svg class="g5c-shell" viewBox="0 0 400 480" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="g5cGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="72%" stop-color="#f8faff"/>
          <stop offset="100%" stop-color="#dce4f4"/>
        </linearGradient>
      </defs>
      <!-- Full sculpted billowing anime steam-cloud frame with scalloped lobes on ALL 4 edges! -->
      <path d="M46,66 C20,58 10,32 34,20 C48,4 82,4 104,18 C126,2 168,2 192,16 C216,0 264,0 288,16 C318,4 358,10 366,34 C394,40 400,72 384,96 C400,122 400,162 386,188 C402,216 402,262 386,292 C400,324 398,366 378,392 C386,422 362,448 332,440 C306,462 256,464 226,448 C196,466 146,464 120,446 C86,460 44,446 32,418 C6,406 2,368 20,342 C4,312 4,268 18,240 C2,208 2,164 18,136 C4,108 14,76 46,66 Z" fill="url(#g5cGrad)" stroke="#c2cce3" stroke-width="2.6" stroke-linejoin="round"/>
      <!-- Soft inner steam swell & cool bottom shadow lines (gives unmistakable painted cel-cloud volume!) -->
      <path d="M60,34 C94,18 136,18 164,28 M234,24 C268,14 316,18 342,36" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".92"/>
      <path d="M66,434 C98,448 136,446 164,432 M224,438 C258,452 298,448 326,432" fill="none" stroke="#c8d3eb" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Iconic swirling steam-scarf curls blossoming off top-left & top-right corners! -->
      <path d="M36,48 C10,44 -2,20 14,8 C28,-2 44,12 36,24 C30,32 20,28 22,19" fill="none" stroke="#f2f6ff" stroke-width="10" stroke-linecap="round"/>
      <path d="M36,48 C10,44 -2,20 14,8 C28,-2 44,12 36,24 C30,32 20,28 22,19" fill="none" stroke="#b9c6e2" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M366,52 C388,42 402,22 388,9 C376,-1 359,11 366,23 C370,30 378,28 378,20" fill="none" stroke="#f2f6ff" stroke-width="9" stroke-linecap="round"/>
      <path d="M366,52 C388,42 402,22 388,9 C376,-1 359,11 366,23 C370,30 378,28 378,20" fill="none" stroke="#b9c6e2" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`;

  // Live 3-puff steam bridge physically emerging straight from the character to the open bubble/cloud!
  const tetherEl = document.createElement("div");
  tetherEl.className = "g5r-tether";
  tetherEl.setAttribute("aria-hidden", "true");
  const tetherPuffs = [19, 13, 8.5].map(sz => {
    const d = document.createElement("div");
    d.className = "g5r-tether-p";
    d.style.width = `${sz}px`; d.style.height = `${sz}px`;
    tetherEl.appendChild(d);
    return d;
  });
  document.body.appendChild(tetherEl);

  const tipEl = document.createElement("div");
  tipEl.className = "g5r-tip";
  tipEl.setAttribute("role", "button");
  tipEl.setAttribute("tabindex", "0");
  tipEl.innerHTML = `${TIP_SVG}<span class="g5t-txt" id="g5tTxt"></span>`;
  const tipTxtEl = tipEl.querySelector("#g5tTxt");
  document.body.appendChild(tipEl);

  const cloudEl = document.createElement("section");
  cloudEl.className = "g5r-cloud";
  cloudEl.setAttribute("aria-label", "Portfolio guide cloud");
  cloudEl.style.display = "none";
  cloudEl.innerHTML = `
    ${CLOUD_SVG}
    <div class="g5c-inner">
      <div class="g5c-head">
        <div class="g5c-title"><span class="g5c-dot"></span><span id="g5cTitle">Guide Cloud</span></div>
        <div class="g5c-tools">
          <button type="button" class="g5c-lang" id="g5cLang">عربي</button>
          <button type="button" class="g5c-close" id="g5cClose" aria-label="Close">&times;</button>
        </div>
      </div>
      <div class="g5c-msgs" id="g5cMsgs"></div>
      <div class="g5c-chips" id="g5cChips"></div>
      <form class="g5c-form" id="g5cForm">
        <input type="text" class="g5c-in" id="g5cIn" autocomplete="off" />
        <button type="submit" class="g5c-send" aria-label="Send">&uarr;</button>
      </form>
    </div>
  `;
  document.body.appendChild(cloudEl);

  const msgsEl = cloudEl.querySelector("#g5cMsgs");
  const chipsEl = cloudEl.querySelector("#g5cChips");
  const inEl = cloudEl.querySelector("#g5cIn");
  const titleEl = cloudEl.querySelector("#g5cTitle");
  const langBtn = cloudEl.querySelector("#g5cLang");

  function appendMsg(role, html, links = []) {
    const div = document.createElement("div");
    div.className = `g5c-msg ${role}`;
    div.innerHTML = html;
    if (links.length) {
      const row = document.createElement("div"); row.className = "g5c-links";
      links.forEach(lk => {
        const a = document.createElement("a");
        a.className = "g5c-link"; a.textContent = lk.label; a.href = lk.href;
        if (lk.ext) { a.target = "_blank"; a.rel = "noopener"; }
        if (lk.dl) a.setAttribute("download", "");
        a.addEventListener("click", ev => {
          if (!lk.ext && !lk.dl && lk.href.startsWith("#")) {
            const target = document.querySelector(lk.href);
            if (target) {
              ev.preventDefault();
              closeCloud(false);
              pullScrollTo(target);
              return;
            }
            closeCloud(false);
          }
        });
        row.appendChild(a);
      });
      div.appendChild(row);
    }
    msgsEl.appendChild(div);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function renderCloudChrome() {
    const u = UI_TXT[lang];
    titleEl.textContent = u.title;
    langBtn.textContent = u.langBtn;
    inEl.placeholder = u.placeholder;
    tipTxtEl.textContent = u.tip;
    tipEl.classList.toggle("rtl", lang === "ar");
    cloudEl.classList.toggle("rtl", lang === "ar");
    chipsEl.innerHTML = "";
    u.chips.forEach(([key, label]) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "g5c-chip"; b.textContent = label;
      b.onclick = () => askGuide(label, key);
      chipsEl.appendChild(b);
    });
  }

  function askGuide(labelText, topicKey = null) {
    appendMsg("usr", labelText);
    const mapKey = { who: "who", projects: "projects", lab: "lab", sports: "sports", contact: "contact", fun: "flip" };
    const r = getReply(topicKey ? mapKey[topicKey] : labelText);
    setTimeout(() => appendMsg("bot", r.text, r.links || []), 120);
  }

  function updateTether(el, headX, headY, active) {
    if (!active || hidden) {
      tetherEl.classList.remove("show");
      return;
    }
    const bw = el.offsetWidth, bh = el.offsetHeight;
    if (bw < 20 || bh < 20) { tetherEl.classList.remove("show"); return; }
    // Untransformed layout box (accurate even mid-scale bloom animation!)
    const bl = parseFloat(getComputedStyle(el).left) || el.offsetLeft;
    const bt = parseFloat(getComputedStyle(el).top) || el.offsetTop;
    const br = bl + bw, bb = bt + bh;
    // Anchor exit on the bubble edge nearest to the character's head/shoulder
    const ex = Math.max(bl + 26, Math.min(br - 26, headX));
    const ey = Math.max(bt + 24, Math.min(bb - 18, headY));
    const dx = headX - ex, dy = headY - ey;
    const dist = Math.hypot(dx, dy);
    if (dist < 10) { tetherEl.classList.remove("show"); return; }
    // Aim transform-origin directly at the character so the cloud physically pops OUT of him!
    const ox = Math.max(-90, Math.min(bw + 90, headX - bl));
    const oy = Math.max(-90, Math.min(bh + 90, headY - bt));
    el.style.transformOrigin = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;
    const nowS = performance.now() * 0.004;
    const fracs = [0.22, 0.50, 0.78];
    const sizes = [19, 13, 8.5];
    tetherPuffs.forEach((p, i) => {
      const f = fracs[i];
      const bx = ex + dx * f;
      const by = ey + dy * f + Math.sin(nowS + i * 1.4) * 2.2 - Math.sin(f * Math.PI) * 8;
      p.style.left = `${bx.toFixed(1)}px`;
      p.style.top = `${by.toFixed(1)}px`;
      p.style.width = `${sizes[i]}px`;
      p.style.height = `${sizes[i]}px`;
      p.style.opacity = "1";
    });
    tetherEl.classList.add("show");
  }

  function positionBubbles() {
    const a = anchorProvider();
    const vw = innerWidth, vh = innerHeight;
    const rightSide = a.sx > vw * 0.5;
    const headX = a.sx + (rightSide ? -a.sz * 0.16 : a.sz * 0.16);
    const headY = a.sy - a.sz * 0.22;
    let activeEl = null;

    // Tip bubble floats cleanly beside/above his head with dynamic steam trail from him!
    if (tipEl.classList.contains("show") && !chatOpen) {
      const tw = tipEl.offsetWidth || 228, th = tipEl.offsetHeight || 76;
      const gapX = Math.max(24, a.sz * 0.24);
      let tx = rightSide ? a.sx - tw - gapX : a.sx + gapX;
      tx = Math.max(16, Math.min(vw - tw - 16, tx));
      let ty = headY - th - 26;
      if (ty < 66) ty = Math.max(66, Math.min(vh - th - 76, a.sy - th * 0.55));
      tipEl.style.left = `${tx.toFixed(1)}px`;
      tipEl.style.top = `${ty.toFixed(1)}px`;
      tipEl.classList.toggle("tail-l", !rightSide);
      activeEl = tipEl;
    }
    // Interactive Cloud sits CLEANLY BESIDE him on desktop, above controls on mobile — ALWAYS tethered to him!
    if (chatOpen) {
      if (vw > 600) {
        const cw = cloudEl.offsetWidth || 352, ch = cloudEl.offsetHeight || 410;
        const bodyHalf = Math.max(58, a.sz * 0.54);
        const puffPad = 42;
        let cx = rightSide ? a.sx - cw - bodyHalf - puffPad : a.sx + bodyHalf + puffPad;
        cx = Math.max(24, Math.min(vw - cw - 24, cx));
        let cy = Math.max(76, Math.min(vh - ch - 36, a.sy - ch * 0.62));
        cloudEl.style.left = `${cx.toFixed(1)}px`;
        cloudEl.style.top = `${cy.toFixed(1)}px`;
      }
      cloudEl.classList.toggle("tail-l", !rightSide);
      activeEl = cloudEl;
    }
    updateTether(activeEl || cloudEl, headX, headY, Boolean(activeEl));
  }

  function showTip(ms = 7000) {
    if (hidden || chatOpen) return;
    tipEl.classList.add("show");
    positionBubbles();
    clearTimeout(tipHideTm);
    tipHideTm = setTimeout(() => tipEl.classList.remove("show"), ms);
  }

  let triggerFunAction = () => {};
  function openCloud() {
    if (hidden) return;
    clearTimeout(tipHideTm); tipEl.classList.remove("show");
    chatOpen = true;
    cloudEl.style.display = "flex";
    if (!greeted) {
      greeted = true;
      appendMsg("bot", UI_TXT[lang].welcome);
    }
    positionBubbles();
    requestAnimationFrame(() => cloudEl.classList.add("open"));
    setTimeout(() => { positionBubbles(); inEl.focus({ preventScroll: true }); }, 120);
  }
  function closeCloud(silent = false) {
    if (!chatOpen && !silent) return;
    chatOpen = false;
    cloudEl.classList.remove("open");
    tetherEl.classList.remove("show");
    setTimeout(() => { if (!chatOpen) cloudEl.style.display = "none"; }, 260);
  }

  renderCloudChrome();
  tipEl.addEventListener("click", e => { e.stopPropagation(); openCloud(); });
  cloudEl.querySelector("#g5cClose").onclick = () => closeCloud();
  langBtn.onclick = () => {
    lang = lang === "en" ? "ar" : "en";
    renderCloudChrome();
    msgsEl.innerHTML = "";
    appendMsg("bot", UI_TXT[lang].welcome);
  };
  cloudEl.querySelector("#g5cForm").onsubmit = e => {
    e.preventDefault();
    const val = inEl.value.trim();
    if (!val) return;
    inEl.value = "";
    askGuide(val);
  };
  document.addEventListener("keydown", e => { if (e.key === "Escape" && chatOpen) closeCloud(); });
  document.addEventListener("click", e => {
    if (chatOpen && !cloudEl.contains(e.target) && !dock.contains(e.target) && !e.target.closest(".g5r-wrap,.g5r-hit,.g5r-tip")) closeCloud();
  });

  // ===== Awwwards Fourth-Wall Scrollbar-Handle Drag (clamps onto glowing right-edge handle!) =====
  const railEl = document.createElement("div"); railEl.className = "g5r-rail";
  const thumbEl = document.createElement("div"); thumbEl.className = "g5r-thumb";
  document.body.appendChild(railEl); document.body.appendChild(thumbEl);
  let pullState = null; // { startY, targetY, t, dur, arrived, lastPuff, thumbY }
  function pullScrollTo(targetEl) {
    if (!targetEl) return;
    if (hidden) { targetEl.scrollIntoView({ behavior: "smooth" }); return; }
    const startY = scrollY;
    const rawTarget = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, targetEl.getBoundingClientRect().top + scrollY - 12));
    const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    pullState = { startY, targetY: rawTarget, t: 0, dur: 2.75, arrived: false, lastPuff: 0, thumbY: 102 + (startY / maxS) * (innerHeight - 178) };
    thumbEl.style.top = `${pullState.thumbY}px`;
    railEl.classList.add("on"); thumbEl.classList.add("on");
  }
  window.__g5PullTo = sel => pullScrollTo(document.querySelector(sel));
  function stepPullScroll(dt) {
    if (!pullState) return null;
    pullState.t += dt;
    const u = Math.min(1, pullState.t / pullState.dur);
    // Unbroken silky easeInOutCubic S-curve (zero pauses, zero jerks!)
    const eased = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    const curS = pullState.startY + (pullState.targetY - pullState.startY) * eased;
    window.scrollTo({ top: curS, behavior: "instant" });
    const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const sFrac = Math.max(0, Math.min(1, curS / maxS));
    pullState.thumbY = 102 + sFrac * (innerHeight - 178);
    thumbEl.style.top = `${pullState.thumbY.toFixed(1)}px`;
    if (pullState.t - pullState.lastPuff > 0.24 && u > 0.06 && u < 0.90) {
      pullState.lastPuff = pullState.t;
      puffAt(innerWidth - 26, pullState.thumbY - 14, 22);
    }
    if (u >= 0.94 && !pullState.arrived) {
      pullState.arrived = true;
      drumRing(innerWidth - 14, pullState.thumbY, 56);
    }
    if (u >= 1) {
      window.scrollTo({ top: pullState.targetY, behavior: "instant" });
      railEl.classList.remove("on"); thumbEl.classList.remove("on");
      pullState = null;
      return null;
    }
    return u;
  }

  function puffAt(x, y, sz = 46) {
    if (hidden) return;
    const p = document.createElement("div"); p.className = "g5r-puff";
    p.style.left = `${x}px`; p.style.top = `${y}px`; p.style.width = `${sz}px`; p.style.height = `${sz}px`;
    layer.appendChild(p); setTimeout(() => p.remove(), 820);
  }
  function drumRing(x, y, sz = 78) {
    if (hidden) return;
    const r = document.createElement("div"); r.className = "g5r-ring";
    r.style.left = `${x}px`; r.style.top = `${y}px`; r.style.width = `${sz}px`; r.style.height = `${sz}px`;
    layer.appendChild(r); setTimeout(() => r.remove(), 760);
  }
  function popWord(x, y, words) {
    if (hidden) return;
    const el = document.createElement("div"); el.className = "g5r-pop";
    el.textContent = words[Math.floor(Math.random() * words.length)];
    el.style.left = `${x}px`; el.style.top = `${y}px`;
    layer.appendChild(el); setTimeout(() => el.remove(), 800);
  }
  function burstStars(x, y, n = 7) {
    if (hidden) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("div");
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.35, d = 34 + Math.random() * 44;
      s.className = "g5r-star"; s.style.left = `${x}px`; s.style.top = `${y}px`;
      s.style.setProperty("--dx", `${Math.cos(a) * d}px`); s.style.setProperty("--dy", `${Math.sin(a) * d}px`);
      layer.appendChild(s); setTimeout(() => s.remove(), 780);
    }
  }
  const WORDS = ["BOING!", "HAHA!", "WHOOSH!", "ZAP!", "POW!"];
  const smooth = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  // Scroll spring momentum so he feels genuinely wired to the page!
  let lastScroll = scrollY, scrollVel = 0;
  addEventListener("scroll", () => {
    const dy = scrollY - lastScroll; lastScroll = scrollY;
    scrollVel = Math.max(-80, Math.min(80, scrollVel + dy * 0.35));
  }, { passive: true });

  // ===== TIER B: True 8-Frame Seamless Looping Blender Sprite Roamer (0 WebGL contexts — silky on ALL 29 Labs!) =====
  function startAnimatedStripRoamer() {
    const RUN_URL = `${ASSET_BASE}g5-strip-run.png?v=m12`;
    const IDLE_URL = `${ASSET_BASE}g5-strip-idle.png?v=m12`;
    [RUN_URL, IDLE_URL].forEach(u => { const i = new Image(); i.src = u; });

    const wrap = document.createElement("div"); wrap.className = "g5r-wrap";
    const aura = document.createElement("div"); aura.className = "g5r-aura";
    const cloud = document.createElement("div"); cloud.className = "g5r-cloudbase";
    const sp = document.createElement("div"); sp.className = "g5r-sprite";
    sp.style.backgroundImage = `url(${RUN_URL})`;
    wrap.appendChild(aura); wrap.appendChild(cloud); wrap.appendChild(sp);
    layer.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add("vis"));

    let x = innerWidth * 0.85, y = innerHeight * 0.55, tx = x, ty = y;
    let sz = 112, szT = 112, mode = "perch", timer = 0, flip = -1, t = 0, animT = 0;
    let puffCd = 0, drumCd = 0, sq = 1, sqV = 0, rot = 0, vx = 0, vy = 0;
    let curStrip = "idle";

    function setStrip(name) {
      if (curStrip === name) return;
      curStrip = name;
      sp.style.backgroundImage = `url(${name === "run" ? RUN_URL : IDLE_URL})`;
    }

    function pickNext(force = null) {
      const vw = innerWidth, vh = innerHeight;
      const choices = ["sky-arc", "giant-glide", "perch-r", "perch-l", "tiny-sprint", "bounce"];
      mode = force || choices[Math.floor(Math.random() * choices.length)];
      if (mode === "sky-arc" || mode === "giant-glide") {
        const big = mode === "giant-glide";
        szT = big ? Math.min(165, Math.max(132, vw * 0.12)) : 80 + Math.random() * 26;
        const fromL = Math.random() < 0.5;
        x = fromL ? -szT : vw + szT;
        y = vh * (0.18 + Math.random() * 0.45);
        tx = fromL ? vw + szT : -szT;
        ty = vh * (0.22 + Math.random() * 0.42);
        vx = (fromL ? 1 : -1) * (big ? 165 : 220);
        // Strip naturally runs LEFT, so moving RIGHT mirrors (-1)!
        flip = fromL ? -1 : 1;
        setStrip("run"); cloud.style.opacity = "0.9"; timer = 6.2;
      } else if (mode === "perch-r" || mode === "perch-l") {
        szT = Math.random() < 0.45 ? 104 : 84;
        // Avoid covering Lab .controls panel! Perch cheerfully on top of it or in open upper margin.
        const ctrl = inLab ? document.querySelector(".controls") : null;
        const cRect = ctrl ? ctrl.getBoundingClientRect() : null;
        if (mode === "perch-r") {
          tx = vw - szT - 26;
          ty = (cRect && cRect.width > 40) ? Math.max(72, cRect.top - szT * 1.16 - 14) : vh * (0.28 + Math.random() * 0.30);
          flip = 1;
        } else {
          const hud = inLab ? document.querySelector(".hud-title") : null;
          const hRect = hud ? hud.getBoundingClientRect() : null;
          tx = 24;
          ty = (hRect && hRect.height > 20) ? Math.max(78, hRect.top - szT * 0.92) : vh * (0.30 + Math.random() * 0.34);
          flip = -1;
        }
        setStrip("idle"); cloud.style.opacity = "1"; timer = 4.6 + Math.random() * 2.2;
      } else if (mode === "bounce") {
        szT = 92 + Math.random() * 28;
        x = vw * (0.22 + Math.random() * 0.56); y = -szT * 0.8;
        vx = (Math.random() - 0.5) * 180; vy = 40; flip = vx >= 0 ? -1 : 1;
        setStrip("run"); cloud.style.opacity = "0.4"; timer = 5.0;
      } else {
        szT = 66 + Math.random() * 14;
        tx = Math.random() < 0.5 ? 28 : vw - szT - 28;
        ty = vh - szT - 42;
        flip = tx > x ? -1 : 1;
        setStrip("run"); cloud.style.opacity = "0.85"; timer = 5.4;
      }
      sqV += 0.14;
    }

    wrap.addEventListener("click", e => {
      e.stopPropagation();
      const cx = x + sz * 0.5, cy = y + sz * 0.5;
      puffAt(cx, cy, sz * 0.75); drumRing(cx, cy, sz * 1.08); burstStars(cx, cy, 7);
      if (!chatOpen) openCloud();
      else { sqV = 0.36; popWord(cx, cy - 26, WORDS); }
    });
    triggerFunAction = () => {
      const cx = x + sz * 0.5, cy = y + sz * 0.5;
      puffAt(cx, cy, sz * 0.9); drumRing(cx, cy, sz * 1.2); burstStars(cx, cy, 9); popWord(cx, cy - 28, WORDS);
      sqV = 0.44; rot += 360;
    };
    anchorProvider = () => ({ sx: x + sz * 0.5, sy: y + sz * 0.5, sz });
    setTimeout(() => showTip(6800), 2200);

    pickNext("perch-r");
    let last = performance.now();
    function tick(now) {
      requestAnimationFrame(tick);
      if (hidden || document.hidden) { last = now; return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      t += dt; if (!chatOpen) timer -= dt; puffCd -= dt; drumCd -= dt;
      scrollVel *= 0.88;

      if (chatOpen) {
        // Hover calmly right beside the speech cloud while chatting!
        const ctrl = inLab ? document.querySelector(".controls") : null;
        const cRect = ctrl ? ctrl.getBoundingClientRect() : null;
        const cTx = innerWidth - sz - 24;
        const cTy = (cRect && cRect.width > 40) ? Math.max(72, cRect.top - sz * 1.16 - 14) : innerHeight * 0.50;
        x += (cTx - x) * Math.min(1, dt * 4.5);
        y += (cTy - y) * Math.min(1, dt * 4.5) + Math.sin(t * 2.5) * 0.35;
        szT = 94; flip = 1; setStrip("idle"); rot += (0 - rot) * Math.min(1, dt * 7);
        cloud.style.opacity = "1";
      } else if (mode === "sky-arc" || mode === "giant-glide") {
        x += vx * dt;
        y += (ty - y) * dt * 0.7 + Math.sin(t * 3.8) * 34 * dt;
        rot = (vx >= 0 ? 14 : -14) + Math.sin(t * 5.2) * 4;
        if (puffCd <= 0) { puffCd = mode === "giant-glide" ? 0.11 : 0.18; puffAt(x + sz * 0.5 - flip * sz * 0.25, y + sz * 0.78, sz * 0.42); }
        if ((vx > 0 && x > innerWidth + sz * 1.1) || (vx < 0 && x < -sz * 1.1)) timer = 0;
      } else if (mode === "bounce") {
        vy += 760 * dt; x += vx * dt; y += vy * dt; rot = Math.sin(t * 9) * 14;
        if (y > innerHeight - sz * 0.92) {
          y = innerHeight - sz * 0.92; vy = -Math.max(300, Math.abs(vy) * 0.78); sqV = -0.32;
          puffAt(x + sz * 0.5, innerHeight - 10, 56); drumRing(x + sz * 0.5, innerHeight - 24, 68);
        }
        if (x < 12 || x > innerWidth - sz - 12) { vx *= -1; flip = vx >= 0 ? -1 : 1; }
      } else if (mode === "blast") {
        vy += 420 * dt; x += vx * dt; y += vy * dt; rot += dt * 440;
        if (puffCd <= 0) { puffCd = 0.08; puffAt(x + sz * 0.5, y + sz * 0.5, 44); }
      } else {
        // Silky spring glide to perch/corner + rhythmic floating hover + soft scroll lag!
        const easeK = Math.min(1, dt * 2.8);
        const dx = tx - x;
        x += dx * easeK;
        y += (ty - y) * easeK + Math.sin(t * 2.4) * 0.55 - scrollVel * 0.08;
        y = Math.max(8, Math.min(innerHeight - sz - 8, y));
        if (Math.abs(dx) > 18) { setStrip("run"); flip = dx > 0 ? -1 : 1; rot = dx > 0 ? 8 : -8; }
        else { setStrip("idle"); rot = Math.sin(t * 2.1) * 3.5; }
        if (drumCd <= 0 && Math.abs(dx) < 30) { drumCd = 2.6; drumRing(x + sz * 0.5, y + sz * 0.48, sz * 1.05); }
      }

      // Seamless 8-frame Blender Mixamo loop!
      const fps = curStrip === "run" ? 13.5 : 8.0;
      animT += dt * fps;
      const frame = Math.floor(animT) % 8;
      sp.style.backgroundPosition = `${(frame / 7) * 100}% 0%`;

      sz += (szT - sz) * Math.min(1, dt * 4.5);
      sq += sqV; sqV = (sqV + (1 - sq) * 0.22) * 0.78;
      const sx = flip * (1 / Math.sqrt(Math.max(0.48, sq)));
      const sy = Math.max(0.48, sq);
      wrap.style.width = `${sz.toFixed(1)}px`;
      wrap.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${rot.toFixed(1)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
      positionBubbles();

      if (!chatOpen && timer <= 0) pickNext();
    }
    requestAnimationFrame(tick);
  }

  // ===== TIER A: Real Lightweight 3D Gear 5 Spirit on Homepage (`index.html` — 0 existing WebGL!) =====
  async function startReal3DCameo() {
    try {
      const THREE = await import("https://esm.sh/three@0.170.0");
      const { GLTFLoader } = await import("https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js");

      glCanvas = document.createElement("canvas");
      glCanvas.className = "g5r-gl"; glCanvas.style.opacity = "0";
      if (hidden) glCanvas.style.display = "none";
      document.body.appendChild(glCanvas);

      hitBtn = document.createElement("button");
      hitBtn.type = "button"; hitBtn.className = "g5r-hit"; hitBtn.setAttribute("aria-label", "Interact with Gear 5 spirit");
      if (hidden) hitBtn.style.display = "none";
      document.body.appendChild(hitBtn);

      const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
      renderer.setSize(innerWidth, innerHeight);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, 0.1, 40);
      camera.position.set(0, 0, 12.2);

      const key = new THREE.DirectionalLight(0xfff4df, 1.9); key.position.set(3, 5, 6); scene.add(key);
      const fill = new THREE.DirectionalLight(0xaad0ff, 0.95); fill.position.set(-4, 2, 4); scene.add(fill);
      const rim = new THREE.DirectionalLight(0xffe9a8, 1.25); rim.position.set(0, 3, -5); scene.add(rim);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x3b4056, 0.86));

      const loader = new GLTFLoader();
      const gltf = await new Promise((res, rej) => loader.load(`${ASSET_BASE}g5-cameo.glb?v=m10`, res, undefined, rej));
      const root = gltf.scene;
      const holder = new THREE.Group();
      root.position.y = -0.98;
      holder.add(root);

      // Soft sculpted floating cloud cushion & anime drum-beat aura ring orbiting his feet!
      const cloudMat = new THREE.MeshStandardMaterial({ color: 0xeaf0ff, roughness: 0.92, metalness: 0.0, emissive: 0xc8d6f0, emissiveIntensity: 0.10, transparent: true, opacity: 0.72 });
      const cloudBase = new THREE.Group(); cloudBase.position.y = -1.03;
      const puffGeo = new THREE.SphereGeometry(0.24, 14, 10);
      for (let i = 0; i < 5; i++) {
        const pf = new THREE.Mesh(puffGeo, cloudMat);
        pf.scale.set(1.12, 0.42, 0.88);
        pf.position.set((i - 2) * 0.20, Math.abs(i - 2) * -0.03, Math.sin(i * 1.9) * 0.12);
        cloudBase.add(pf);
      }
      holder.add(cloudBase);

      // Spinning anime moon-run cloud-wheel rings shown when flying fast!
      const wheelMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.0, side: THREE.DoubleSide });
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 8, 28), wheelMat);
      wheel.position.set(0, -0.58, -0.08); holder.add(wheel);

      // Rhythmic Drums heartbeat ring behind chest!
      const beatMat = new THREE.MeshBasicMaterial({ color: 0xffeeb4, transparent: true, opacity: 0.0, side: THREE.DoubleSide });
      const beatRing = new THREE.Mesh(new THREE.RingGeometry(0.82, 0.90, 48), beatMat);
      beatRing.position.set(0, 0.06, -0.35); holder.add(beatRing);

      scene.add(holder);
      requestAnimationFrame(() => { glCanvas.style.opacity = "1"; });

      const blinkT = [], jawT = [];
      root.traverse(o => {
        if (o.isMesh && o.morphTargetDictionary && o.morphTargetInfluences) {
          if ("Blink" in o.morphTargetDictionary) { blinkT.push({ m: o, i: o.morphTargetDictionary["Blink"] }); o.visible = false; }
          if ("JawOpen" in o.morphTargetDictionary) jawT.push({ m: o, i: o.morphTargetDictionary["JawOpen"] });
        }
      });
      const findB = nm => { let f = null; root.traverse(o => { if (o.isBone && o.name.replace(":", "") === nm) f = o; }); return f; };
      const bHead = findB("mixamorigHead");
      const bRArm = findB("mixamorigRightArm"), bRFore = findB("mixamorigRightForeArm"), bRHand = findB("mixamorigRightHand");
      const bLArm = findB("mixamorigLeftArm"), bLFore = findB("mixamorigLeftForeArm"), bLHand = findB("mixamorigLeftHand");
      const _vA = new THREE.Vector3(), _vB = new THREE.Vector3(), _curD = new THREE.Vector3(), _aimD = new THREE.Vector3(), _pq = new THREE.Quaternion(), _wq = new THREE.Quaternion(), _sq = new THREE.Quaternion();
      const aimBoneWorld = (bone, child, worldDir, w) => {
        if (!bone || !child || w <= 0.01) return;
        bone.updateWorldMatrix(true, false); child.updateWorldMatrix(true, false);
        bone.getWorldPosition(_vA); child.getWorldPosition(_vB);
        _curD.subVectors(_vB, _vA); if (_curD.lengthSq() < 1e-6) return;
        _curD.normalize(); _aimD.copy(worldDir).normalize();
        _wq.setFromUnitVectors(_curD, _aimD); _sq.identity().slerp(_wq, Math.min(1, w));
        bone.getWorldQuaternion(_pq); _pq.premultiply(_sq);
        if (bone.parent) { bone.parent.getWorldQuaternion(_wq).invert(); _pq.premultiply(_wq); }
        bone.quaternion.copy(_pq); bone.updateWorldMatrix(false, true);
      };
      const solveGrabArm = (arm, fore, hand, targetWorld, w, rollSign = 1) => {
        if (!arm || !fore || !hand) return;
        if (w <= 0.02) { fore.scale.set(1, 1, 1); hand.scale.set(1, 1, 1); return; }
        arm.updateWorldMatrix(true, false);
        arm.getWorldPosition(_vA);
        const dir = targetWorld.clone().sub(_vA);
        const dist = dir.length();
        dir.normalize();
        const elbowDir = dir.clone().add(new THREE.Vector3(rollSign * 0.20, -0.05, -0.18)).normalize();
        aimBoneWorld(arm, fore, elbowDir, w);
        aimBoneWorld(fore, hand, dir, w);
        // Gentle max 1.24x stretch — zero distorted arms, zero pinched wrist seam!
        const stretch = Math.max(1.0, Math.min(1.24, dist / 0.44)) * w + (1 - w);
        const hs = 1.0 + 0.10 * w;
        fore.scale.set(1, stretch, 1);
        hand.scale.set(hs, hs / stretch, hs);
        _q.setFromAxisAngle(_ax.set(1, 0, 0), -0.34 * w);
        hand.quaternion.multiply(_q);
      };

      const mixer = new THREE.AnimationMixer(root);
      const acts = {};
      for (const c of gltf.animations) acts[c.name] = mixer.clipAction(c);
      let curAct = "Idle";
      if (acts[curAct]) acts[curAct].play();
      const playAct = nm => {
        if (curAct === nm || !acts[nm]) return;
        if (acts[curAct]) acts[curAct].fadeOut(0.26);
        acts[nm].reset().fadeIn(0.26).play(); curAct = nm;
      };

      const viewH = () => 2 * Math.tan(THREE.MathUtils.degToRad(34 * 0.5)) * 12.2;
      const viewW = () => viewH() * (innerWidth / innerHeight);

      let px = 4.6, py = -0.8, tx = 4.6, ty = -0.8, vx = 0, vy = 0;
      let yaw = -0.05, yawT = -0.05, tiltX = 0, rollZ = 0;
      let scT = 0.64, sc = 0.64, scV = 0, mode = "perch", timer = 0, t = 0, puffCd = 0;
      let blinkCd = 1.6, blinkPh = -1, curBlink = 0, mx = 0, my = 0, spinT = 0;

      addEventListener("pointermove", e => { mx = (e.clientX / innerWidth - 0.5) * 2; my = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });
      addEventListener("resize", () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

      const toScreen = (wx, wy) => ({ sx: (wx / viewW() + 0.5) * innerWidth, sy: (0.5 - wy / viewH()) * innerHeight });

      function pickMode(force = null) {
        const hw = viewW() * 0.5, hh = viewH() * 0.5;
        const choices = ["perch-r", "perch-l", "sky-fly", "giant-fly", "bounce", "tiny-walk"];
        mode = force || choices[Math.floor(Math.random() * choices.length)];
        if (mode === "sky-fly" || mode === "giant-fly") {
          const big = mode === "giant-fly";
          scT = big ? 1.05 : 0.54 + Math.random() * 0.16;
          const fromL = Math.random() < 0.5;
          px = fromL ? -hw - 1.9 : hw + 1.9;
          py = (Math.random() - 0.35) * hh * 1.1;
          vx = (fromL ? 1 : -1) * (big ? 2.8 : 3.6);
          vy = (Math.random() - 0.5) * 0.45;
          yawT = fromL ? 1.05 : -1.05;
          playAct("Running"); timer = 7.5;
        } else if (mode === "perch-r" || mode === "perch-l") {
          scT = Math.random() < 0.42 ? 0.78 : 0.62;
          const isR = mode === "perch-r";
          tx = isR ? hw - scT * 1.55 : -hw + scT * 1.55;
          ty = (Math.random() - 0.55) * hh * 0.65;
          yawT = isR ? -0.08 : 0.42;
          playAct("Idle"); timer = 5.4 + Math.random() * 2.4;
        } else if (mode === "bounce") {
          scT = 0.66 + Math.random() * 0.20;
          px = (Math.random() < 0.5 ? -1 : 1) * hw * 0.62; py = hh + 1.6;
          vx = (px < 0 ? 1 : -1) * 2.2; vy = 0; yawT = vx > 0 ? 0.55 : -0.55;
          playAct("Idle"); timer = 6.2;
        } else {
          scT = 0.44 + Math.random() * 0.10;
          tx = (Math.random() < 0.5 ? -1 : 1) * (hw - 1.4);
          ty = -hh + 0.92;
          yawT = tx > px ? 0.72 : -0.72;
          playAct("Walking"); timer = 6.5;
        }
        scV += 0.16;
      }

      hitBtn.addEventListener("click", e => {
        e.stopPropagation();
        const s = toScreen(px, py);
        puffAt(s.sx, s.sy, 72); drumRing(s.sx, s.sy, 98); burstStars(s.sx, s.sy, 7);
        if (!chatOpen) openCloud();
        else { scV = 0.22; spinT = 0.65; blinkPh = 0; popWord(s.sx, s.sy - 36, WORDS); }
      });
      triggerFunAction = () => {
        const s = toScreen(px, py);
        puffAt(s.sx, s.sy, 88); drumRing(s.sx, s.sy, 118); burstStars(s.sx, s.sy, 9); popWord(s.sx, s.sy - 36, WORDS);
        scV = 0.28; spinT = 0.9; blinkPh = 0;
      };
      anchorProvider = () => {
        const s = toScreen(px, py);
        return { sx: s.sx, sy: s.sy, sz: Math.max(76, sc * (innerHeight / viewH()) * 2.0) };
      };
      setTimeout(() => showTip(7200), 2600);

      pickMode("perch-r");
      const _q = new THREE.Quaternion(), _ax = new THREE.Vector3();
      let last = performance.now();
      function loop(now) {
        requestAnimationFrame(loop);
        if (hidden || document.hidden) { last = now; return; }
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        t += dt; if (!chatOpen) timer -= dt; puffCd -= dt; scrollVel *= 0.88;
        const hw = viewW() * 0.5, hh = viewH() * 0.5;

        let isFlying = false;
        const pullU = stepPullScroll(dt);
        if (pullU !== null) {
          // Awwwards Fourth-Wall Grab: clings directly beside the RIGHT-edge scrollbar handle & rides it straight down!
          isFlying = true;
          const thY = pullState ? pullState.thumbY : innerHeight * 0.5;
          const thumbWY = (0.5 - thY / innerHeight) * viewH();
          const toPerch = pullU > 0.90 ? (pullU - 0.90) / 0.10 : 0;
          const se = toPerch * toPerch * (3 - 2 * toPerch);
          const tgtX = THREE.MathUtils.lerp(hw - 0.90, hw - 1.05, se);
          const tgtY = THREE.MathUtils.lerp(thumbWY - 0.16, -0.35, se);
          px += (tgtX - px) * Math.min(1, dt * 14.0);
          py += (tgtY - py) * Math.min(1, dt * 14.0);
          scT = THREE.MathUtils.lerp(0.68, 0.64, se);
          tiltX = THREE.MathUtils.lerp(0.10, 0.0, se);
          rollZ = 0.0;
          yawT = pullU < 0.88 ? 1.24 : -0.06; // faces directly toward the glowing scrollbar thumb!
          wheelMat.opacity = 0;
          playAct("Idle");
        } else if (chatOpen) {
          // Hover peacefully near the right margin beside his speech cloud & face the visitor!
          scT = 0.70;
          const cxT = hw - scT * 1.12;
          const cyT = -0.35 + Math.sin(t * 2.2) * 0.08;
          px += (cxT - px) * Math.min(1, dt * 4.2);
          py += (cyT - py) * Math.min(1, dt * 4.2);
          tiltX *= 0.84; rollZ = Math.sin(t * 2.0) * 0.04;
          yawT = 0.08 + mx * 0.24;
          playAct("Idle");
        } else if (mode === "sky-fly" || mode === "giant-fly") {
          isFlying = true;
          px += vx * dt; py += (vy + Math.sin(t * 3.8) * 0.55) * dt;
          tiltX = 0.44; rollZ = Math.sin(t * 4.5) * 0.12;
          if (puffCd <= 0) {
            puffCd = mode === "giant-fly" ? 0.13 : 0.20;
            const s = toScreen(px - Math.sign(vx) * sc * 0.45, py - sc * 0.35);
            puffAt(s.sx, s.sy, mode === "giant-fly" ? 58 : 34);
          }
          if ((vx > 0 && px > hw + 2.4) || (vx < 0 && px < -hw - 2.4)) timer = 0;
        } else if (mode === "bounce") {
          isFlying = true;
          vy -= 9.5 * dt; px += vx * dt; py += vy * dt; tiltX = 0.14; rollZ = vx * 0.05;
          if (py < -hh + sc * 0.88) {
            py = -hh + sc * 0.88; vy = Math.max(4.6, Math.abs(vy) * 0.80); scV = -0.22;
            const s = toScreen(px, -hh + 0.15); puffAt(s.sx, s.sy, 62); drumRing(s.sx, s.sy, 76);
          }
          if (px < -hw + 0.7 || px > hw - 0.7) { vx *= -1; yawT = vx >= 0 ? 0.65 : -0.65; }
        } else if (mode === "blast") {
          isFlying = true;
          vy -= 4.2 * dt; px += vx * dt; py += vy * dt; yaw += dt * 15;
          if (puffCd <= 0) { puffCd = 0.08; const s = toScreen(px, py); puffAt(s.sx, s.sy, 44); }
        } else {
          // Silky eased spring perch along safe margins (NEVER abruptly jumps!)
          const k = Math.min(1, dt * 2.4);
          const dx = tx - px;
          px += dx * k;
          py += (ty - py) * k + Math.sin(t * 2.2) * 0.012 + scrollVel * 0.0025;
          py = Math.max(-hh + 0.9, Math.min(hh - 0.9, py));
          tiltX *= 0.86; rollZ = Math.sin(t * 2.1) * 0.06;
          if (Math.abs(dx) > 0.35) { playAct("Running"); isFlying = true; yawT = dx > 0 ? 0.85 : -0.85; }
          else { playAct("Idle"); yawT = (px > 0 ? 0.05 : 0.38) + mx * 0.28; }
        }

        // Smooth moon-run wheel spiral & heartbeat drum pulse (hidden during screen-grab pull for crisp silhouette!)
        wheelMat.opacity += (((isFlying && pullU === null) ? 0.68 : 0.0) - wheelMat.opacity) * 0.16;
        wheel.rotation.x = t * 18.0;
        const beat = (t * 1.15) % 1.0;
        beatRing.scale.setScalar(0.75 + beat * 0.95);
        beatMat.opacity = Math.max(0, (1 - beat) * (isFlying ? 0.55 : 0.32));
        cloudBase.visible = !isFlying || mode === "perch-r" || mode === "perch-l";

        if (spinT > 0) { spinT = Math.max(0, spinT - dt); yaw += dt * 16; }
        else { let dy = yawT - yaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2; yaw += dy * Math.min(1, dt * (pullU !== null ? 16.0 : 6.5)); }
        scV += (scT - sc) * 0.18; scV *= 0.72; sc = Math.max(0.32, sc + scV);

        blinkCd -= dt;
        if (blinkCd <= 0 && blinkPh < 0) { blinkPh = 0; blinkCd = 1.9 + Math.random() * 2.1; }
        let tb = 0;
        if (blinkPh >= 0) {
          blinkPh += dt;
          if (blinkPh < 0.065) tb = blinkPh / 0.065;
          else if (blinkPh < 0.115) tb = 1.0;
          else if (blinkPh < 0.23) tb = 1 - (blinkPh - 0.115) / 0.115;
          else blinkPh = -1;
        }
        curBlink += (tb - curBlink) * 0.45;
        const jv = 0.26 + Math.abs(Math.sin(t * 5.2)) * 0.54;
        blinkT.forEach(o => { o.m.morphTargetInfluences[o.i] = curBlink; o.m.visible = curBlink > 0.04; });
        jawT.forEach(o => { o.m.morphTargetInfluences[o.i] = jv; });

        mixer.update(dt);
        holder.position.set(px, py, 0);
        holder.rotation.set(tiltX, yaw, rollZ, "YXZ");
        holder.scale.setScalar(sc);
        if (bHead && pullU === null) {
          _q.setFromAxisAngle(_ax.set(0, 1, 0), mx * 0.36); bHead.quaternion.multiply(_q);
          _q.setFromAxisAngle(_ax.set(1, 0, 0), my * 0.20); bHead.quaternion.multiply(_q);
        }
        // Lock BOTH hands directly onto the EXACT moving glowing scrollbar thumb on the right edge!
        if (pullU !== null && pullU < 0.90) {
          const grabW = pullU < 0.08 ? pullU / 0.08 : (pullU > 0.84 ? Math.max(0, (0.90 - pullU) / 0.06) : 1.0);
          const thY = pullState ? pullState.thumbY : innerHeight * 0.5;
          const thumbWY = (0.5 - thY / innerHeight) * viewH();
          const handleX = hw - (14 / innerWidth) * viewW();
          holder.updateMatrixWorld(true);
          solveGrabArm(bRArm, bRFore, bRHand, new THREE.Vector3(handleX, thumbWY - 0.08, 0.14), grabW, +1);
          solveGrabArm(bLArm, bLFore, bLHand, new THREE.Vector3(handleX, thumbWY + 0.12, 0.06), grabW, -1);
        } else {
          if (bRFore) bRFore.scale.set(1, 1, 1); if (bRHand) bRHand.scale.set(1, 1, 1);
          if (bLFore) bLFore.scale.set(1, 1, 1); if (bLHand) bLHand.scale.set(1, 1, 1);
        }

        const scr = toScreen(px, py);
        const hpx = Math.max(70, sc * (innerHeight / viewH()) * 2.0);
        const wpx = hpx * 0.75;
        hitBtn.style.left = `${scr.sx - wpx * 0.5}px`; hitBtn.style.top = `${scr.sy - hpx * 0.5}px`;
        hitBtn.style.width = `${wpx}px`; hitBtn.style.height = `${hpx}px`;

        renderer.render(scene, camera);
        positionBubbles();
        if (!chatOpen && timer <= 0) pickMode();
      }
      requestAnimationFrame(loop);
    } catch (err) {
      if (glCanvas) glCanvas.remove();
      if (hitBtn) hitBtn.remove();
      startAnimatedStripRoamer();
    }
  }

  const boot = () => { if (!inLab) startReal3DCameo(); else startAnimatedStripRoamer(); };
  // Only auto-start on load if the visitor already opted in by clicking Wake Guide earlier!
  if (!hidden) {
    const startEnabled = () => { if (!booted && !hidden) { booted = true; boot(); } };
    if (document.readyState === "complete") setTimeout(startEnabled, 1000);
    else addEventListener("load", () => setTimeout(startEnabled, 1000), { once: true });
  }
  };
  if (document.body) initRoamer();
  else document.addEventListener("DOMContentLoaded", initRoamer, { once: true });
})();
