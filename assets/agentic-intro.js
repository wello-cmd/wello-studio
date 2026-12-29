/*
 * wello.studio — Two-Cursor Collaborative Drafting Intro
 * Standalone, zero-dependency (~2.35s) architectural canvas + clip-path reveal.
 * Homepage only. Plays once per browser session; exposes window.__replayBuildIntro().
 */
(function () {
  "use strict";

  // Homepage only.
  if (location.pathname.includes("/lab/")) return;

  const STORAGE_KEY = "wello_build_seen";
  const STYLE_ID = "wbi-draft-style";
  const ROOT_ID = "wbiDraftIntro";
  const DURATION = 2350;

  // Timeline checkpoints (ms)
  const T_HDR_START = 0;
  const T_HDR_END = 410;
  const T_GRID_SOLID = 390;
  const T_FRAMES_START = 450;
  const T_HERO_END = 1040;
  const T_CTRL_END = 700;
  const T_WORK_START = 730;
  const T_WORK_END = 930;
  const T_LAB_START = 960;
  const T_LAB_END = 1150;
  const T_WIRE_START = 1150;
  const T_WIRE_END = 1480;
  const T_SNAP_END = 1560;
  const T_REVEAL_START = 1600;
  const T_PORTAL_MID = 1720;
  const T_FADE_START = 1940;

  const REDUCED_MQ =
    typeof matchMedia === "function"
      ? matchMedia("(prefers-reduced-motion: reduce)")
      : { matches: false };

  let activeInstance = null;

  function clamp01(v) {
    return v <= 0 ? 0 : v >= 1 ? 1 : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function seg(ms, start, end) {
    return clamp01((ms - start) / (end - start));
  }

  function easeOutCubic(t) {
    const u = 1 - clamp01(t);
    return 1 - u * u * u;
  }

  function easeInOutCubic(t) {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  function easeOutQuart(t) {
    const u = 1 - clamp01(t);
    return 1 - u * u * u * u;
  }

  function easeOutExpoish(t) {
    const u = 1 - clamp01(t);
    return 1 - Math.pow(u, 3.25);
  }

  function cubicPt(p0, p1, p2, p3, t) {
    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;
    return {
      x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
      y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
    };
  }

  function fnum(n) {
    return Math.round(n * 100) / 100;
  }

  function roundedRectPath(x, y, w, h, r) {
    if (w <= 0.5 || h <= 0.5) return "";
    const rr = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
    return (
      `M ${fnum(x + rr)} ${fnum(y)} ` +
      `H ${fnum(x + w - rr)} ` +
      `A ${fnum(rr)} ${fnum(rr)} 0 0 1 ${fnum(x + w)} ${fnum(y + rr)} ` +
      `V ${fnum(y + h - rr)} ` +
      `A ${fnum(rr)} ${fnum(rr)} 0 0 1 ${fnum(x + w - rr)} ${fnum(y + h)} ` +
      `H ${fnum(x + rr)} ` +
      `A ${fnum(rr)} ${fnum(rr)} 0 0 1 ${fnum(x)} ${fnum(y + h - rr)} ` +
      `V ${fnum(y + rr)} ` +
      `A ${fnum(rr)} ${fnum(rr)} 0 0 1 ${fnum(x + rr)} ${fnum(y)} Z`
    );
  }

  function supportsEvenOddClipPath() {
    try {
      return (
        typeof CSS !== "undefined" &&
        typeof CSS.supports === "function" &&
        CSS.supports("clip-path", 'path(evenodd, "M 0 0 H 10 V 10 H 0 Z")')
      );
    } catch (_) {
      return false;
    }
  }

  function hasSeen() {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function markSeen() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch (_) {
      // Ignore storage errors in restricted contexts.
    }
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .wbi-root {
        position: fixed;
        inset: 0;
        z-index: 100050;
        overflow: hidden;
        pointer-events: auto;
        user-select: none;
        -webkit-user-select: none;
        font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
        color: #f4f3ef;
        contain: layout style size;
        transition: opacity 180ms ease;
      }
      .wbi-root.wbi-skipping {
        opacity: 0 !important;
        pointer-events: none !important;
      }
      .wbi-root.wbi-passthrough {
        pointer-events: none !important;
      }

      .wbi-canvas {
        position: absolute;
        inset: 0;
        background: #0c0d10;
        will-change: clip-path, opacity;
      }

      /* Subtle matte architectural drafting grid (zero gradients or glows) */
      .wbi-grid-minor {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
        background-size: 64px 64px;
        opacity: 0.9;
      }
      @media (max-width: 640px) {
        .wbi-grid-minor {
          background-size: 44px 44px;
        }
      }

      /* Dashed structural guides that snap solid at T_GRID_SOLID */
      .wbi-guides {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: visible;
      }
      .wbi-guide-line {
        stroke: rgba(255, 255, 255, 0.14);
        stroke-width: 1;
        stroke-dasharray: 5 5;
        transition: stroke 160ms ease, stroke-dasharray 1ms linear;
      }
      .wbi-guides.is-solid .wbi-guide-line {
        stroke: rgba(255, 255, 255, 0.11);
        stroke-dasharray: none;
      }

      /* Crisp corner registration + marks */
      .wbi-reg {
        position: absolute;
        width: 13px;
        height: 13px;
        pointer-events: none;
        opacity: 0.34;
        transition: opacity 200ms ease;
      }
      .wbi-reg::before,
      .wbi-reg::after {
        content: "";
        position: absolute;
        background: rgba(255, 255, 255, 0.72);
      }
      .wbi-reg::before {
        left: 6px;
        top: 0;
        width: 1px;
        height: 13px;
      }
      .wbi-reg::after {
        top: 6px;
        left: 0;
        height: 1px;
        width: 13px;
      }
      .wbi-reg-tl { left: 10px; top: 10px; }
      .wbi-reg-tr { right: 10px; top: 10px; }
      .wbi-reg-bl { left: 10px; bottom: 10px; }
      .wbi-reg-br { right: 10px; bottom: 10px; }

      .wbi-coord-stamp {
        position: absolute;
        font: 500 9.5px/1 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
        letter-spacing: 0.08em;
        color: rgba(255, 255, 255, 0.32);
        font-variant-numeric: tabular-nums;
        text-transform: uppercase;
        pointer-events: none;
        white-space: nowrap;
      }
      .wbi-coord-bl { left: 28px; bottom: 12px; }
      .wbi-coord-br { right: 28px; bottom: 12px; }

      /* Center crosshair tick where both cursors snap together */
      .wbi-center-tick {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 24px;
        height: 24px;
        transform: translate(-50%, -50%) scale(0.86);
        opacity: 0;
        pointer-events: none;
        transition: opacity 180ms ease, transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
      }
      .wbi-center-tick.is-visible {
        opacity: 0.52;
        transform: translate(-50%, -50%) scale(1);
      }
      .wbi-center-tick.is-locked {
        opacity: 0.92;
        transform: translate(-50%, -50%) scale(1);
      }
      .wbi-center-tick::before,
      .wbi-center-tick::after {
        content: "";
        position: absolute;
        background: #f4f3ef;
      }
      .wbi-center-tick::before {
        left: 50%;
        top: 0;
        width: 1px;
        height: 100%;
        transform: translateX(-0.5px);
      }
      .wbi-center-tick::after {
        top: 50%;
        left: 0;
        height: 1px;
        width: 100%;
        transform: translateY(-0.5px);
      }
      .wbi-center-tick i {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 8px;
        height: 8px;
        border: 1px solid rgba(255, 255, 255, 0.85);
        background: #0c0d10;
        transform: translate(-50%, -50%);
      }

      /* Wireframe blueprint frames */
      .wbi-box {
        position: absolute;
        box-sizing: border-box;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.015);
        opacity: 0;
        overflow: visible;
        pointer-events: none;
        transition: border-color 180ms ease, background-color 180ms ease;
      }
      .wbi-box.is-header {
        background: rgba(14, 15, 19, 0.92);
        border-top: 0;
        border-left: 0;
        border-right: 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      }
      .wbi-box.is-active-m {
        border-color: #c82820;
        background: rgba(200, 40, 32, 0.035);
      }
      .wbi-box.is-active-g {
        border-color: #e8a828;
        background: rgba(232, 168, 40, 0.035);
      }
      .wbi-box.is-header.is-active-m {
        border-bottom-color: #c82820;
      }
      .wbi-box.is-settled {
        border-color: rgba(255, 255, 255, 0.2);
        background: rgba(255, 255, 255, 0.014);
      }

      /* Corner square handles */
      .wbi-handle {
        position: absolute;
        width: 5px;
        height: 5px;
        background: #0c0d10;
        border: 1px solid rgba(255, 255, 255, 0.45);
        box-sizing: border-box;
        pointer-events: none;
        transition: border-color 160ms ease, opacity 160ms ease;
      }
      .wbi-box.is-active-m .wbi-handle { border-color: #c82820; }
      .wbi-box.is-active-g .wbi-handle { border-color: #e8a828; }
      .wbi-box.is-settled .wbi-handle { border-color: rgba(255, 255, 255, 0.34); }
      .wbi-h-tl { left: -3px; top: -3px; }
      .wbi-h-tr { right: -3px; top: -3px; }
      .wbi-h-bl { left: -3px; bottom: -3px; }
      .wbi-h-br { right: -3px; bottom: -3px; }

      /* Monospace frame tags and live dimension readouts */
      .wbi-tag {
        position: absolute;
        left: 0;
        top: -17px;
        font: 600 9.5px/1 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: rgba(244, 243, 239, 0.56);
        white-space: nowrap;
        pointer-events: none;
        transition: color 160ms ease;
      }
      .wbi-box.is-active-m .wbi-tag { color: #e25b54; }
      .wbi-box.is-active-g .wbi-tag { color: #e8a828; }
      .wbi-box.is-header .wbi-tag {
        left: 14px;
        top: auto;
        bottom: -17px;
      }

      .wbi-dim {
        position: absolute;
        left: 50%;
        bottom: -21px;
        transform: translateX(-50%);
        padding: 2px 6px;
        border-radius: 3px;
        background: #14161c;
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: rgba(244, 243, 239, 0.88);
        font: 600 9.5px/1.1 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
        letter-spacing: 0.04em;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        pointer-events: none;
      }
      .wbi-box.is-active-m .wbi-dim {
        border-color: rgba(200, 40, 32, 0.72);
        color: #f4f3ef;
      }
      .wbi-box.is-active-g .wbi-dim {
        border-color: rgba(232, 168, 40, 0.72);
        color: #f4f3ef;
      }
      .wbi-box.is-header .wbi-dim {
        bottom: -21px;
      }

      /* Interior wireframe skeleton content */
      .wbi-wire {
        position: absolute;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
        opacity: 0;
      }
      .wbi-wbar {
        position: absolute;
        background: rgba(255, 255, 255, 0.12);
        border-radius: 2px;
        transform-origin: left center;
      }
      .wbi-wbar.is-strong {
        background: rgba(255, 255, 255, 0.22);
      }
      .wbi-wbar.is-accent {
        background: rgba(200, 40, 32, 0.72);
      }
      .wbi-wbar.is-gold {
        background: rgba(232, 168, 40, 0.72);
      }
      .wbi-wpill {
        position: absolute;
        border: 1px solid rgba(255, 255, 255, 0.24);
        border-radius: 999px;
        box-sizing: border-box;
      }
      .wbi-wpill.is-accent {
        border-color: rgba(200, 40, 32, 0.78);
        background: rgba(200, 40, 32, 0.16);
      }
      .wbi-wcard {
        position: absolute;
        border: 1px solid rgba(255, 255, 255, 0.13);
        background: rgba(255, 255, 255, 0.02);
        border-radius: 4px;
        box-sizing: border-box;
        overflow: hidden;
      }
      .wbi-wsvg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .wbi-wlabel {
        position: absolute;
        font: 600 9px/1 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
        letter-spacing: 0.09em;
        color: rgba(244, 243, 239, 0.48);
        text-transform: uppercase;
        white-space: nowrap;
      }

      /* Animated multiplayer builder cursors */
      .wbi-cursor {
        position: absolute;
        left: 0;
        top: 0;
        z-index: 12;
        pointer-events: none;
        will-change: transform, opacity;
        transform: translate3d(-120px, -120px, 0);
      }
      .wbi-cursor-arrow {
        display: block;
        width: 18px;
        height: 20px;
      }
      .wbi-cursor-pill {
        position: absolute;
        left: 14px;
        top: 15px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 3px 10px 3px 3px;
        border-radius: 999px;
        font: 600 11.5px/1 "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
        letter-spacing: -0.01em;
        white-space: nowrap;
        box-shadow: 0 5px 14px rgba(0, 0, 0, 0.46);
        transform: translate3d(0, 0, 0);
        transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      .wbi-cursor-pill.is-m {
        background: #c82820;
        color: #ffffff;
        border: 1px solid rgba(255, 255, 255, 0.16);
      }
      .wbi-cursor-pill.is-g {
        background: #e8a828;
        color: #14110a;
        border: 1px solid rgba(20, 17, 10, 0.18);
        font-weight: 700;
      }
      .wbi-cursor.flip-left .wbi-cursor-pill {
        transform: translate3d(calc(-100% - 22px), -44px, 0);
      }
      .wbi-cursor.flip-edge-x .wbi-cursor-pill {
        transform: translate3d(calc(-100% - 20px), 0, 0);
      }
      .wbi-cursor.flip-edge-y .wbi-cursor-pill {
        transform: translate3d(0, -44px, 0);
      }
      .wbi-cursor.flip-edge-x.flip-edge-y .wbi-cursor-pill {
        transform: translate3d(calc(-100% - 20px), -44px, 0);
      }
      .wbi-avatar {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        overflow: hidden;
        flex: 0 0 20px;
        position: relative;
        box-sizing: border-box;
      }
      .wbi-avatar.is-m {
        background: #7f1813;
        border: 1px solid rgba(255, 255, 255, 0.45);
      }
      .wbi-avatar.is-g {
        background: #0d1d3b;
        border: 1px solid rgba(16, 14, 10, 0.28);
      }
      .wbi-avatar img {
        width: 100%;
        height: 100%;
        display: block;
        object-fit: cover;
      }
      .wbi-avatar.is-m img {
        object-position: 50% 18%;
      }
      .wbi-avatar.is-g img {
        object-position: 50% 50%;
      }
      @media (max-width: 640px) {
        .wbi-cursor-pill {
          left: 12px;
          top: 13px;
          gap: 5px;
          padding: 2px 8px 2px 2px;
          font-size: 10.5px;
        }
        .wbi-avatar {
          width: 17px;
          height: 17px;
          flex-basis: 17px;
        }
        .wbi-tag {
          font-size: 8.5px;
          top: -14px;
        }
        .wbi-dim {
          font-size: 8.5px;
        }
        .wbi-coord-stamp {
          font-size: 8.5px;
        }
      }

      /* Crisp expanding portal rim (unclipped sibling of wbi-canvas) */
      .wbi-portal-rim {
        position: absolute;
        left: 0;
        top: 0;
        border: 1px solid rgba(255, 255, 255, 0.28);
        box-sizing: border-box;
        pointer-events: none;
        opacity: 0;
        z-index: 15;
        will-change: left, top, width, height, border-radius, opacity;
      }

      /* Instant Skip button */
      .wbi-skip {
        position: fixed;
        top: 16px;
        right: 16px;
        z-index: 20;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 7px 13px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(16, 17, 22, 0.94);
        color: rgba(244, 243, 239, 0.9);
        font: 600 11.5px/1 "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
        letter-spacing: 0.01em;
        cursor: pointer;
        pointer-events: auto;
        transition: background-color 140ms ease, border-color 140ms ease, opacity 180ms ease;
      }
      .wbi-skip:hover,
      .wbi-skip:focus-visible {
        background: rgba(28, 30, 38, 0.98);
        border-color: rgba(255, 255, 255, 0.42);
        outline: none;
      }
      .wbi-skip kbd {
        font: 600 9px/1 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
        padding: 2px 4px;
        border-radius: 3px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        color: rgba(244, 243, 239, 0.56);
      }
      @media (max-width: 640px) {
        .wbi-skip {
          top: 16px;
          right: 16px;
          padding: 6px 11px;
          font-size: 11px;
        }
        .wbi-skip kbd {
          display: none;
        }
      }
      .wbi-skip.is-hidden {
        opacity: 0;
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);
  }

  function computeLayout(vw, vh) {
    const mobile = vw <= 640;
    const headerH = mobile ? 52 : 58;
    const header = { x: 0, y: 0, w: vw, h: headerH };

    if (mobile) {
      const mx = 18;
      const gap = 22;
      const topY = headerH + 38;
      const botPad = 34;
      const contentW = Math.max(240, vw - mx * 2);
      const availH = Math.max(360, vh - topY - botPad);

      const heroH = Math.round(availH * 0.41);
      const ctrlH = Math.round(availH * 0.21);
      const rowH = Math.max(120, availH - heroH - ctrlH - gap * 2);
      const colGap = 14;
      const workW = Math.round((contentW - colGap) * 0.53);
      const labW = contentW - colGap - workW;

      const hero = { x: mx, y: topY, w: contentW, h: heroH };
      const ctrl = { x: mx, y: hero.y + heroH + gap, w: contentW, h: ctrlH };
      const work = { x: mx, y: ctrl.y + ctrlH + gap, w: workW, h: rowH };
      const lab = { x: mx + workW + colGap, y: work.y, w: labW, h: rowH };

      return { mobile, vw, vh, header, hero, ctrl, work, lab, cx: vw * 0.5, cy: vh * 0.5 };
    }

    const contentW = Math.max(540, Math.min(vw - 88, 1200));
    const mx = Math.round((vw - contentW) * 0.5);
    const gap = 24;
    const topY = headerH + 42;
    const botPad = 42;
    const availH = Math.max(360, vh - topY - botPad);

    const topRowH = Math.round(availH * 0.57);
    const botRowH = Math.max(140, availH - topRowH - gap);

    const heroW = Math.round((contentW - gap) * 0.56);
    const ctrlW = contentW - gap - heroW;

    const workW = Math.round((contentW - gap) * 0.58);
    const labW = contentW - gap - workW;

    const hero = { x: mx, y: topY, w: heroW, h: topRowH };
    const ctrl = { x: mx + heroW + gap, y: topY, w: ctrlW, h: topRowH };
    const work = { x: mx, y: topY + topRowH + gap, w: workW, h: botRowH };
    const lab = { x: mx + workW + gap, y: work.y, w: labW, h: botRowH };

    return { mobile, vw, vh, header, hero, ctrl, work, lab, cx: vw * 0.5, cy: vh * 0.5 };
  }

  function makeBox(tagText, extraClass) {
    const el = document.createElement("div");
    el.className = "wbi-box" + (extraClass ? " " + extraClass : "");
    el.innerHTML =
      `<span class="wbi-handle wbi-h-tl"></span>` +
      `<span class="wbi-handle wbi-h-tr"></span>` +
      `<span class="wbi-handle wbi-h-bl"></span>` +
      `<span class="wbi-handle wbi-h-br"></span>` +
      `<span class="wbi-tag">${tagText}</span>` +
      `<span class="wbi-dim">0 × 0</span>` +
      `<div class="wbi-wire"></div>`;
    return {
      el,
      tag: el.querySelector(".wbi-tag"),
      dim: el.querySelector(".wbi-dim"),
      wire: el.querySelector(".wbi-wire"),
    };
  }

  function populateWires(boxes, layout) {
    const m = layout.mobile;

    // Header wireframe
    boxes.header.wire.innerHTML = `
      <span class="wbi-wbar is-strong" style="left:${m ? 14 : 28}px;top:50%;width:${m ? 72 : 108}px;height:10px;transform:translateY(-50%);"></span>
      ${
        m
          ? ""
          : `<span class="wbi-wbar" style="left:calc(50% - 104px);top:50%;width:34px;height:7px;transform:translateY(-50%);"></span>
             <span class="wbi-wbar" style="left:calc(50% - 54px);top:50%;width:40px;height:7px;transform:translateY(-50%);"></span>
             <span class="wbi-wbar" style="left:calc(50% + 2px);top:50%;width:28px;height:7px;transform:translateY(-50%);"></span>
             <span class="wbi-wbar" style="left:calc(50% + 46px);top:50%;width:44px;height:7px;transform:translateY(-50%);"></span>`
      }
      <span class="wbi-wpill" style="right:${m ? 92 : 122}px;top:50%;width:${m ? 48 : 74}px;height:${m ? 22 : 24}px;transform:translateY(-50%);"></span>
      <span class="wbi-wbar is-accent" style="right:${m ? 150 : 94}px;top:50%;width:12px;height:2px;transform:translateY(-50%);"></span>
    `;

    // Hero portrait frame wireframe
    const hw = layout.hero.w;
    const hh = layout.hero.h;
    boxes.hero.wire.innerHTML = `
      <svg class="wbi-wsvg" viewBox="0 0 ${hw} ${hh}" preserveAspectRatio="none" aria-hidden="true">
        <line x1="${hw * 0.333}" y1="0" x2="${hw * 0.333}" y2="${hh}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <line x1="${hw * 0.666}" y1="0" x2="${hw * 0.666}" y2="${hh}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <line x1="0" y1="${hh * 0.333}" x2="${hw}" y2="${hh * 0.333}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <line x1="0" y1="${hh * 0.666}" x2="${hw}" y2="${hh * 0.666}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <circle cx="${hw * 0.5}" cy="${hh * 0.34}" r="${Math.min(hw, hh) * 0.14}" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        <path d="M ${hw * 0.32} ${hh * 0.88} Q ${hw * 0.5} ${hh * 0.48} ${hw * 0.68} ${hh * 0.88}" fill="none" stroke="rgba(200,40,32,0.48)" stroke-width="1.2"/>
        <line x1="${hw * 0.5 - 12}" y1="${hh * 0.34}" x2="${hw * 0.5 + 12}" y2="${hh * 0.34}" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
        <line x1="${hw * 0.5}" y1="${hh * 0.34 - 12}" x2="${hw * 0.5}" y2="${hh * 0.34 + 12}" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
      </svg>
      <span class="wbi-wlabel" style="left:12px;top:12px;">PORTRAIT / 2K</span>
      <div class="wbi-wcard" style="left:12px;bottom:12px;width:${m ? 98 : 126}px;height:${m ? 38 : 46}px;">
        <span class="wbi-wbar is-accent" style="left:8px;top:9px;width:28px;height:3px;"></span>
        <span class="wbi-wbar is-strong" style="left:8px;top:19px;width:${m ? 68 : 92}px;height:5px;"></span>
        <span class="wbi-wbar" style="left:8px;top:29px;width:${m ? 48 : 66}px;height:4px;"></span>
      </div>
      <span class="wbi-wpill" style="right:${m ? 80 : 98}px;bottom:14px;width:${m ? 58 : 74}px;height:22px;"></span>
      <span class="wbi-wpill is-accent" style="right:12px;bottom:14px;width:${m ? 62 : 78}px;height:22px;"></span>
    `;

    // Nameplate & Controls frame wireframe
    boxes.ctrl.wire.innerHTML = `
      <span class="wbi-wlabel" style="left:${m ? 14 : 24}px;top:${m ? 14 : 24}px;">wello.studio</span>
      <span class="wbi-wbar is-strong" style="left:${m ? 14 : 24}px;top:${m ? 34 : 52}px;width:${m ? 58 : 68}%;height:${m ? 12 : 20}px;"></span>
      <span class="wbi-wbar is-strong" style="left:${m ? 14 : 24}px;top:${m ? 52 : 80}px;width:${m ? 42 : 52}%;height:${m ? 12 : 20}px;"></span>
      <span class="wbi-wbar is-gold" style="left:${m ? 14 : 24}px;top:${m ? 72 : 114}px;width:${m ? 42 : 64}px;height:2px;"></span>
      <span class="wbi-wbar" style="left:${m ? 14 : 24}px;top:${m ? 82 : 130}px;width:${m ? 74 : 78}%;height:${m ? 5 : 7}px;"></span>
      ${
        m
          ? ""
          : `<span class="wbi-wbar" style="left:24px;top:146px;width:62%;height:7px;"></span>
             <span class="wbi-wbar" style="left:24px;top:162px;width:48%;height:7px;"></span>`
      }
      <span class="wbi-wpill is-accent" style="left:${m ? 14 : 24}px;bottom:${m ? 14 : 24}px;width:${m ? 92 : 112}px;height:${m ? 26 : 32}px;"></span>
      <span class="wbi-wpill" style="left:${m ? 114 : 146}px;bottom:${m ? 14 : 24}px;width:${m ? 78 : 96}px;height:${m ? 26 : 32}px;"></span>
    `;

    // Selected Work bento box wireframe
    const cardCount = m ? 2 : 3;
    const padW = m ? 10 : 18;
    const topWork = m ? 32 : 44;
    const cardGap = m ? 8 : 12;
    const availCardW = layout.work.w - padW * 2 - cardGap * (cardCount - 1);
    const singleW = Math.max(24, availCardW / cardCount);
    const cardH = Math.max(40, layout.work.h - topWork - (m ? 12 : 18));
    let workCardsHtml = "";
    for (let i = 0; i < cardCount; i++) {
      const cx = padW + i * (singleW + cardGap);
      workCardsHtml += `
        <div class="wbi-wcard" style="left:${cx}px;top:${topWork}px;width:${singleW}px;height:${cardH}px;">
          <span class="wbi-wbar" style="left:0;top:0;width:100%;height:${Math.round(cardH * 0.56)}px;border-radius:0;background:rgba(255,255,255,0.045);"></span>
          <span class="wbi-wbar is-strong" style="left:8px;bottom:${m ? 16 : 22}px;width:58%;height:${m ? 4 : 6}px;"></span>
          <span class="wbi-wbar" style="left:8px;bottom:${m ? 8 : 11}px;width:38%;height:${m ? 3 : 4}px;"></span>
        </div>`;
    }
    boxes.work.wire.innerHTML = `
      <span class="wbi-wlabel" style="left:${padW}px;top:${m ? 12 : 18}px;">Selected Work</span>
      <span class="wbi-wbar is-accent" style="right:${padW}px;top:${m ? 15 : 21}px;width:${m ? 16 : 26}px;height:2px;"></span>
      ${workCardsHtml}
    `;

    // 3D Lab bento box wireframe
    const lw = layout.lab.w;
    const lh = layout.lab.h;
    const lp = m ? 10 : 18;
    const lTop = m ? 32 : 44;
    const lg = m ? 8 : 10;
    const tileW = Math.max(24, (lw - lp * 2 - lg) * 0.5);
    const tileH = Math.max(26, (lh - lTop - (m ? 12 : 18) - lg) * 0.5);
    let labTilesHtml = "";
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const tx = lp + c * (tileW + lg);
        const ty = lTop + r * (tileH + lg);
        const accent = r === 0 && c === 0;
        labTilesHtml += `
          <div class="wbi-wcard" style="left:${tx}px;top:${ty}px;width:${tileW}px;height:${tileH}px;${accent ? "border-color:rgba(232,168,40,0.42);" : ""}">
            <svg class="wbi-wsvg" viewBox="0 0 100 70" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              ${
                accent
                  ? `<polygon points="50,12 72,24 72,46 50,58 28,46 28,24" fill="none" stroke="rgba(232,168,40,0.62)" stroke-width="1.3"/>
                     <polyline points="28,24 50,36 72,24" fill="none" stroke="rgba(232,168,40,0.42)" stroke-width="1"/>
                     <line x1="50" y1="36" x2="50" y2="58" stroke="rgba(232,168,40,0.42)" stroke-width="1"/>`
                  : `<circle cx="50" cy="35" r="15" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.1" stroke-dasharray="3 3"/>
                     <line x1="28" y1="35" x2="72" y2="35" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>`
              }
            </svg>
          </div>`;
      }
    }
    boxes.lab.wire.innerHTML = `
      <span class="wbi-wlabel" style="left:${lp}px;top:${m ? 12 : 18}px;">3D Lab</span>
      <span class="wbi-wbar is-gold" style="right:${lp}px;top:${m ? 15 : 21}px;width:${m ? 16 : 24}px;height:2px;"></span>
      ${labTilesHtml}
    `;
  }

  function makeGuidesSvg(layout) {
    const { vw, vh, header, hero, ctrl, work, lab } = layout;
    const hLines = [header.h, hero.y, hero.y + hero.h, work.y, work.y + work.h];
    const vLines = [hero.x, ctrl.x, hero.x + hero.w, lab.x + lab.w];
    const lines = [];
    for (const y of hLines) {
      lines.push(`<line class="wbi-guide-line" x1="0" y1="${y}" x2="${vw}" y2="${y}"/>`);
    }
    for (const x of vLines) {
      lines.push(`<line class="wbi-guide-line" x1="${x}" y1="0" x2="${x}" y2="${vh}"/>`);
    }
    return lines.join("");
  }

  function makeCursor(kind, label, color, imgSrc) {
    const el = document.createElement("div");
    el.className = "wbi-cursor";
    const avatarCls = kind === "m" ? "wbi-avatar is-m" : "wbi-avatar is-g";
    const pillCls = kind === "m" ? "wbi-cursor-pill is-m" : "wbi-cursor-pill is-g";
    el.innerHTML = `
      <svg class="wbi-cursor-arrow" viewBox="0 0 18 20" fill="none" aria-hidden="true">
        <path d="M1.4 1.3L16.2 8.7L9.3 10.6L6.6 17.6L1.4 1.3Z" fill="${color}" stroke="#0c0d10" stroke-width="1.35" stroke-linejoin="round"/>
      </svg>
      <div class="${pillCls}">
        <span class="${avatarCls}">
          <img src="${imgSrc}" alt="" decoding="async" loading="eager" draggable="false" />
        </span>
        <span>${label}</span>
      </div>`;
    return el;
  }

  function setBoxRect(box, x, y, w, h, showDim, settledLabel) {
    const rw = Math.max(0, w);
    const rh = Math.max(0, h);
    box.el.style.left = `${x}px`;
    box.el.style.top = `${y}px`;
    box.el.style.width = `${rw}px`;
    box.el.style.height = `${rh}px`;
    if (showDim) {
      box.dim.style.opacity = "1";
      box.dim.textContent = settledLabel || `${Math.round(rw)} × ${Math.round(rh)}`;
    } else {
      box.dim.style.opacity = "0";
    }
  }

  function positionCursor(el, x, y, vw, vh, forceFlipLeft) {
    el.style.transform = `translate3d(${fnum(x)}px, ${fnum(y)}px, 0)`;
    if (forceFlipLeft) {
      el.classList.add("flip-left");
      el.classList.remove("flip-edge-x", "flip-edge-y");
    } else {
      el.classList.remove("flip-left");
      const nearRight = x > vw - 142;
      const nearBottom = y > vh - 58;
      el.classList.toggle("flip-edge-x", nearRight);
      el.classList.toggle("flip-edge-y", nearBottom);
    }
  }

  function startIntro(force) {
    if (location.pathname.includes("/lab/")) return;
    if (!force && (REDUCED_MQ.matches || hasSeen())) return;
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", () => startIntro(force), { once: true });
      return;
    }

    if (activeInstance) {
      activeInstance.destroy(true);
      activeInstance = null;
    }

    markSeen();
    injectStyles();

    const old = document.getElementById(ROOT_ID);
    if (old) old.remove();

    const root = document.createElement("div");
    root.id = ROOT_ID;
    root.className = "wbi-root";
    root.setAttribute("role", "presentation");

    const canvas = document.createElement("div");
    canvas.className = "wbi-canvas";

    const gridMinor = document.createElement("div");
    gridMinor.className = "wbi-grid-minor";

    const guidesSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    guidesSvg.setAttribute("class", "wbi-guides");
    guidesSvg.setAttribute("aria-hidden", "true");

    const centerTick = document.createElement("div");
    centerTick.className = "wbi-center-tick";
    centerTick.innerHTML = "<i></i>";

    const regMarks = ["tl", "tr", "bl", "br"].map((c) => {
      const m = document.createElement("span");
      m.className = `wbi-reg wbi-reg-${c}`;
      return m;
    });

    const coordBL = document.createElement("span");
    coordBL.className = "wbi-coord-stamp wbi-coord-bl";
    const coordBR = document.createElement("span");
    coordBR.className = "wbi-coord-stamp wbi-coord-br";
    coordBL.textContent = "wello.studio · layout spec";

    const boxes = {
      header: makeBox("HEADER", "is-header"),
      hero: makeBox("HERO"),
      ctrl: makeBox("NAMEPLATE & CONTROLS"),
      work: makeBox("WORK"),
      lab: makeBox("LAB"),
    };

    const cursorM = makeCursor("m", "Mohammed", "#c82820", "assets/hero-ferrari-light.webp");
    const cursorG = makeCursor("g", "Guide", "#e8a828", "assets/g5-icon-3d.webp?v=6");

    const portalRim = document.createElement("div");
    portalRim.className = "wbi-portal-rim";

    const skipBtn = document.createElement("button");
    skipBtn.type = "button";
    skipBtn.className = "wbi-skip";
    skipBtn.setAttribute("aria-label", "Skip intro animation");
    skipBtn.innerHTML = `<span>Skip</span><kbd>ESC</kbd>`;

    canvas.appendChild(gridMinor);
    canvas.appendChild(guidesSvg);
    regMarks.forEach((m) => canvas.appendChild(m));
    canvas.appendChild(coordBL);
    canvas.appendChild(coordBR);
    canvas.appendChild(boxes.header.el);
    canvas.appendChild(boxes.hero.el);
    canvas.appendChild(boxes.ctrl.el);
    canvas.appendChild(boxes.work.el);
    canvas.appendChild(boxes.lab.el);
    canvas.appendChild(centerTick);
    canvas.appendChild(cursorM);
    canvas.appendChild(cursorG);

    root.appendChild(canvas);
    root.appendChild(portalRim);
    root.appendChild(skipBtn);
    document.body.appendChild(root);

    let layout = computeLayout(window.innerWidth, window.innerHeight);
    let canClipHole = supportsEvenOddClipPath();
    let rafId = 0;
    let skipTimer = 0;
    let safetyTimer = 0;
    let finished = false;
    let skipping = false;
    let startTime = 0;
    let scrollArmAt = 0;
    let initialScrollY = window.scrollY || 0;

    function applyLayout() {
      layout = computeLayout(window.innerWidth, window.innerHeight);
      guidesSvg.setAttribute("viewBox", `0 0 ${layout.vw} ${layout.vh}`);
      guidesSvg.innerHTML = makeGuidesSvg(layout);
      coordBR.textContent = `${Math.round(layout.vw)} × ${Math.round(layout.vh)}`;
      populateWires(boxes, layout);
    }

    applyLayout();

    function setBoxState(box, state) {
      box.el.classList.toggle("is-active-m", state === "m");
      box.el.classList.toggle("is-active-g", state === "g");
      box.el.classList.toggle("is-settled", state === "settled");
    }

    function applyRevealAperture(elapsed) {
      if (elapsed < T_REVEAL_START) {
        canvas.style.clipPath = "none";
        canvas.style.opacity = "1";
        portalRim.style.opacity = "0";
        return;
      }

      root.classList.add("wbi-passthrough");
      skipBtn.classList.add("is-hidden");

      const vw = layout.vw;
      const vh = layout.vh;

      // Two-stage aperture:
      //   1.60s–1.72s: crisp center window opens cleanly into inset(32% 28% 32% 28% round 22px)
      //   1.72s–2.35s: peels outward straight to inset(-4% -4% -4% -4% round 0px)
      let topPct, rightPct, botPct, leftPct, radPx;
      if (elapsed < T_PORTAL_MID) {
        const p1 = easeOutCubic(seg(elapsed, T_REVEAL_START, T_PORTAL_MID));
        topPct = lerp(49.5, 32, p1);
        botPct = lerp(49.5, 32, p1);
        leftPct = lerp(49.5, 28, p1);
        rightPct = lerp(49.5, 28, p1);
        radPx = lerp(12, 22, p1);
      } else {
        const p2 = easeOutExpoish(seg(elapsed, T_PORTAL_MID, DURATION));
        topPct = lerp(32, -4, p2);
        botPct = lerp(32, -4, p2);
        leftPct = lerp(28, -4, p2);
        rightPct = lerp(28, -4, p2);
        radPx = lerp(22, 0, p2);
      }

      const fadeT = easeInOutCubic(seg(elapsed, T_FADE_START, DURATION));
      const canvasAlpha = 1 - fadeT;

      const x = (leftPct / 100) * vw;
      const y = (topPct / 100) * vh;
      const w = vw - ((leftPct + rightPct) / 100) * vw;
      const h = vh - ((topPct + botPct) / 100) * vh;

      if (canClipHole) {
        if (x <= -1 && y <= -1 && x + w >= vw + 1 && y + h >= vh + 1) {
          canvas.style.clipPath = "none";
          canvas.style.opacity = "0";
        } else {
          const outer = `M 0 0 H ${fnum(vw)} V ${fnum(vh)} H 0 Z`;
          const inner = roundedRectPath(x, y, w, h, radPx);
          canvas.style.clipPath = `path(evenodd, "${outer} ${inner}")`;
          canvas.style.opacity = String(fnum(canvasAlpha));
        }
      } else {
        // Fallback when path(evenodd) is unavailable.
        const pAll = easeOutQuart(seg(elapsed, T_REVEAL_START, DURATION));
        canvas.style.transform = `scale(${fnum(1 + pAll * 0.04)})`;
        canvas.style.opacity = String(fnum(1 - pAll));
      }

      const rimFade =
        elapsed < T_PORTAL_MID
          ? easeOutCubic(seg(elapsed, T_REVEAL_START, T_PORTAL_MID))
          : 1 - easeOutCubic(seg(elapsed, T_PORTAL_MID, DURATION - 40));

      portalRim.style.left = `${fnum(x)}px`;
      portalRim.style.top = `${fnum(y)}px`;
      portalRim.style.width = `${fnum(Math.max(0, w))}px`;
      portalRim.style.height = `${fnum(Math.max(0, h))}px`;
      portalRim.style.borderRadius = `${fnum(radPx)}px`;
      portalRim.style.opacity = String(fnum(clamp01(rimFade)));
    }

    function render(now) {
      if (finished || skipping) return;
      if (!startTime) startTime = now;
      const ms = now - startTime;
      const { vw, vh, header, hero, ctrl, work, lab, cx, cy } = layout;

      // 1. Guides fade in subtly then snap crisp solid at ~0.39s
      const guideAlpha = easeOutCubic(seg(ms, 0, 220));
      guidesSvg.style.opacity = String(fnum(guideAlpha));
      guidesSvg.classList.toggle("is-solid", ms >= T_GRID_SOLID);

      // 2. Header bar wireframe (0.00s – 0.41s), expanding symmetrically from center
      const pHdrEnter = easeOutCubic(seg(ms, 0, 120));
      const pHdrDraw = easeInOutCubic(seg(ms, 80, T_HDR_END));
      const hdrW = header.w * pHdrDraw;
      const hdrX = (vw - hdrW) * 0.5;
      boxes.header.el.style.opacity = pHdrDraw > 0.01 ? "1" : "0";
      setBoxRect(boxes.header, hdrX, 0, hdrW, header.h, ms >= 90 && ms < T_HDR_END + 140);
      setBoxState(boxes.header, ms < T_HDR_END ? "m" : "settled");

      // 3. Hero portrait frame (Mohammed: 0.45s – 1.04s)
      const pHero = easeOutQuart(seg(ms, T_FRAMES_START, T_HERO_END));
      if (ms >= T_FRAMES_START) {
        boxes.hero.el.style.opacity = "1";
        setBoxRect(
          boxes.hero,
          hero.x,
          hero.y,
          hero.w * pHero,
          hero.h * pHero,
          ms < T_HERO_END + 120
        );
        setBoxState(boxes.hero, ms < T_HERO_END ? "m" : "settled");
      } else {
        boxes.hero.el.style.opacity = "0";
      }

      // 4. Nameplate & Controls frame (Guide: 0.45s – 0.70s)
      const pCtrl = easeOutQuart(seg(ms, T_FRAMES_START, T_CTRL_END));
      if (ms >= T_FRAMES_START) {
        boxes.ctrl.el.style.opacity = "1";
        setBoxRect(
          boxes.ctrl,
          ctrl.x,
          ctrl.y,
          ctrl.w * pCtrl,
          ctrl.h * pCtrl,
          ms < T_CTRL_END + 90
        );
        setBoxState(boxes.ctrl, ms < T_CTRL_END ? "g" : "settled");
      } else {
        boxes.ctrl.el.style.opacity = "0";
      }

      // 5. Selected Work bento box (Guide: 0.73s – 0.93s)
      const pWork = easeOutQuart(seg(ms, T_WORK_START, T_WORK_END));
      if (ms >= T_WORK_START) {
        boxes.work.el.style.opacity = "1";
        setBoxRect(
          boxes.work,
          work.x,
          work.y,
          work.w * pWork,
          work.h * pWork,
          ms < T_WORK_END + 90
        );
        setBoxState(boxes.work, ms < T_WORK_END ? "g" : "settled");
      } else {
        boxes.work.el.style.opacity = "0";
      }

      // 6. 3D Lab bento box (Guide: 0.96s – 1.15s)
      const pLab = easeOutQuart(seg(ms, T_LAB_START, T_LAB_END));
      if (ms >= T_LAB_START) {
        boxes.lab.el.style.opacity = "1";
        setBoxRect(
          boxes.lab,
          lab.x,
          lab.y,
          lab.w * pLab,
          lab.h * pLab,
          ms < T_LAB_END + 110
        );
        setBoxState(boxes.lab, ms < T_LAB_END ? "g" : "settled");
      } else {
        boxes.lab.el.style.opacity = "0";
      }

      // 7. Interior crisp wireframe preview lines (1.15s – 1.48s)
      const pHdrW = easeOutCubic(seg(ms, T_WIRE_START, T_WIRE_START + 200));
      const pHeroW = easeOutCubic(seg(ms, T_WIRE_START + 30, T_WIRE_START + 270));
      const pCtrlW = easeOutCubic(seg(ms, T_WIRE_START + 60, T_WIRE_START + 290));
      const pWorkW = easeOutCubic(seg(ms, T_WIRE_START + 95, T_WIRE_END));
      const pLabW = easeOutCubic(seg(ms, T_WIRE_START + 125, T_WIRE_END));
      boxes.header.wire.style.opacity = String(fnum(pHdrW));
      boxes.hero.wire.style.opacity = String(fnum(pHeroW));
      boxes.ctrl.wire.style.opacity = String(fnum(pCtrlW));
      boxes.work.wire.style.opacity = String(fnum(pWorkW));
      boxes.lab.wire.style.opacity = String(fnum(pLabW));

      // Center snap crosshair tick (1.28s – 1.60s)
      centerTick.classList.toggle("is-visible", ms >= 1240 && ms < 1490);
      centerTick.classList.toggle("is-locked", ms >= 1490);

      // 8. Cursor A ("Mohammed") smooth Bezier choreography
      let mx = -120;
      let my = -120;
      let flipM = false;
      if (ms < 80) {
        const pt = cubicPt(
          { x: -42, y: Math.round(vh * 0.24) },
          { x: vw * 0.14, y: Math.round(vh * 0.12) },
          { x: vw * 0.34, y: header.h + 26 },
          { x: vw * 0.5, y: header.h },
          pHdrEnter
        );
        mx = pt.x;
        my = pt.y;
      } else if (ms < T_HDR_END) {
        mx = hdrX;
        my = header.h;
      } else if (ms < T_FRAMES_START) {
        const t = easeInOutCubic(seg(ms, T_HDR_END, T_FRAMES_START));
        const pt = cubicPt(
          { x: 0, y: header.h },
          { x: hero.x * 0.4, y: header.h + 18 },
          { x: hero.x - 10, y: hero.y - 8 },
          { x: hero.x, y: hero.y },
          t
        );
        mx = pt.x;
        my = pt.y;
      } else if (ms < T_HERO_END) {
        mx = hero.x + hero.w * pHero;
        my = hero.y + hero.h * pHero;
      } else if (ms < T_WIRE_START) {
        const t = easeOutCubic(seg(ms, T_HERO_END, T_WIRE_START));
        mx = lerp(hero.x + hero.w, hero.x + hero.w + 4, t);
        my = lerp(hero.y + hero.h, hero.y + hero.h + 4, t);
      } else {
        const t = easeInOutCubic(seg(ms, T_WIRE_START, T_SNAP_END));
        const pt = cubicPt(
          { x: hero.x + hero.w + 4, y: hero.y + hero.h + 4 },
          { x: cx - 72, y: cy - 88 },
          { x: cx - 22, y: cy - 28 },
          { x: cx - 4, y: cy - 4 },
          t
        );
        mx = pt.x;
        my = pt.y;
        flipM = t > 0.35;
      }

      // 9. Cursor B ("Guide") smooth Bezier choreography
      let gx = vw + 120;
      let gy = -120;
      if (ms < 80) {
        const pt = cubicPt(
          { x: vw + 42, y: Math.round(vh * 0.2) },
          { x: vw * 0.86, y: Math.round(vh * 0.1) },
          { x: vw * 0.66, y: header.h + 22 },
          { x: vw * 0.5, y: header.h },
          pHdrEnter
        );
        gx = pt.x;
        gy = pt.y;
      } else if (ms < T_HDR_END) {
        gx = hdrX + hdrW;
        gy = header.h;
      } else if (ms < T_FRAMES_START) {
        const t = easeInOutCubic(seg(ms, T_HDR_END, T_FRAMES_START));
        const pt = cubicPt(
          { x: vw, y: header.h },
          { x: vw * 0.92, y: header.h + 16 },
          { x: ctrl.x + 12, y: ctrl.y - 14 },
          { x: ctrl.x, y: ctrl.y },
          t
        );
        gx = pt.x;
        gy = pt.y;
      } else if (ms < T_CTRL_END) {
        gx = ctrl.x + ctrl.w * pCtrl;
        gy = ctrl.y + ctrl.h * pCtrl;
      } else if (ms < T_WORK_START) {
        const t = easeInOutCubic(seg(ms, T_CTRL_END, T_WORK_START));
        const pt = cubicPt(
          { x: ctrl.x + ctrl.w, y: ctrl.y + ctrl.h },
          { x: ctrl.x + ctrl.w * 0.5, y: ctrl.y + ctrl.h + 28 },
          { x: work.x + 36, y: work.y - 22 },
          { x: work.x, y: work.y },
          t
        );
        gx = pt.x;
        gy = pt.y;
      } else if (ms < T_WORK_END) {
        gx = work.x + work.w * pWork;
        gy = work.y + work.h * pWork;
      } else if (ms < T_LAB_START) {
        const t = easeInOutCubic(seg(ms, T_WORK_END, T_LAB_START));
        const pt = cubicPt(
          { x: work.x + work.w, y: work.y + work.h },
          { x: work.x + work.w + 18, y: lab.y + lab.h * 0.5 },
          { x: lab.x - 6, y: lab.y - 10 },
          { x: lab.x, y: lab.y },
          t
        );
        gx = pt.x;
        gy = pt.y;
      } else if (ms < T_LAB_END) {
        gx = lab.x + lab.w * pLab;
        gy = lab.y + lab.h * pLab;
      } else {
        const t = easeInOutCubic(seg(ms, T_LAB_END, T_SNAP_END));
        const pt = cubicPt(
          { x: lab.x + lab.w, y: lab.y + lab.h },
          { x: cx + 96, y: cy + 84 },
          { x: cx + 28, y: cy + 28 },
          { x: cx + 4, y: cy + 4 },
          t
        );
        gx = pt.x;
        gy = pt.y;
      }

      positionCursor(cursorM, mx, my, vw, vh, flipM);
      positionCursor(cursorG, gx, gy, vw, vh, false);

      // 10. Expanding clip-path portal reveal (1.60s – 2.35s)
      applyRevealAperture(ms);

      if (ms >= DURATION) {
        destroy(false);
        return;
      }

      rafId = requestAnimationFrame(render);
    }

    function onResize() {
      if (finished || skipping) return;
      applyLayout();
    }

    function onKeyDown(e) {
      if (e.key === "Escape" || e.key === " " || e.key === "ArrowDown" || e.key === "PageDown") {
        skip();
      }
    }

    function onScrollLike() {
      skip();
    }

    function onWindowScroll() {
      if (performance.now() < scrollArmAt) return;
      if (Math.abs((window.scrollY || 0) - initialScrollY) > 4) {
        skip();
      }
    }

    function onRootClick() {
      skip();
    }

    function unbind() {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onScrollLike);
      window.removeEventListener("touchmove", onScrollLike);
      window.removeEventListener("scroll", onWindowScroll);
      root.removeEventListener("click", onRootClick);
      skipBtn.removeEventListener("click", onSkipClick);
    }

    function onSkipClick(e) {
      e.stopPropagation();
      skip();
    }

    function skip() {
      if (finished || skipping) return;
      skipping = true;
      cancelAnimationFrame(rafId);
      clearTimeout(safetyTimer);
      unbind();
      root.classList.add("wbi-skipping");
      skipTimer = window.setTimeout(() => destroy(false), 190);
    }

    function destroy(immediate) {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(rafId);
      clearTimeout(skipTimer);
      clearTimeout(safetyTimer);
      unbind();
      if (root.parentNode) root.parentNode.removeChild(root);
      if (activeInstance && activeInstance.root === root) {
        activeInstance = null;
      }
      if (!immediate) {
        root.style.clipPath = "none";
      }
    }

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onScrollLike, { passive: true });
    window.addEventListener("touchmove", onScrollLike, { passive: true });
    window.addEventListener("scroll", onWindowScroll, { passive: true });
    root.addEventListener("click", onRootClick);
    skipBtn.addEventListener("click", onSkipClick);

    scrollArmAt = performance.now() + 140;
    safetyTimer = window.setTimeout(() => destroy(false), DURATION + 1200);

    activeInstance = { root, destroy };
    rafId = requestAnimationFrame(render);
  }

  // Expose replay hook on homepage regardless of sessionStorage / reduced motion.
  window.__replayBuildIntro = () => startIntro(true);

  if (document.body) {
    startIntro(false);
  } else {
    document.addEventListener("DOMContentLoaded", () => startIntro(false), { once: true });
  }
})();
