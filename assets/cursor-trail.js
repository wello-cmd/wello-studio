/*
 * wello.studio — Physics-Eased Velocity Ribbon Cursor Trail
 * Desktop fine-pointer only. Renders a tapered calligraphic ribbon trail on a fixed
 * 60fps canvas (never a plain circle ring) and yields cleanly to hover pills over cards.
 */
(function () {
  "use strict";
  if (typeof matchMedia !== "function") return;
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.self !== window.top) return;

  const NODE_COUNT = 22;
  const cvs = document.createElement("canvas");
  cvs.id = "cursorTrailCanvas";
  cvs.setAttribute("aria-hidden", "true");
  document.body.appendChild(cvs);

  const ctx = cvs.getContext("2d");
  if (!ctx) return;

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let vw = window.innerWidth;
  let vh = window.innerHeight;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth;
    vh = window.innerHeight;
    cvs.width = Math.round(vw * dpr);
    cvs.height = Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const nodes = Array.from({ length: NODE_COUNT }, () => ({ x: -200, y: -200 }));
  let targetX = -200;
  let targetY = -200;
  let lastMoveAt = -9999;
  let initialized = false;
  let suppressAlpha = 1; // smoothly ducks out when hovering cards so View/Play pill stays crisp
  let hoveringCard = false;
  let speedSm = 0;

  window.addEventListener("pointermove", e => {
    if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    targetX = e.clientX;
    targetY = e.clientY;
    lastMoveAt = performance.now();
    if (!initialized) {
      initialized = true;
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes[i].x = targetX;
        nodes[i].y = targetY;
      }
    }
    const overCard = e.target && e.target.closest && e.target.closest(".we-media, .lab-card, .wg-item, .archive-row");
    hoveringCard = Boolean(overCard);
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    lastMoveAt = -9999;
    hoveringCard = false;
  });

  function drawRibbon(alpha, isLight) {
    if (alpha < 0.015) return;

    const baseR = isLight ? 180 : 210;
    const baseG = isLight ? 35 : 44;
    const baseB = isLight ? 28 : 34;

    // Build smooth left/right ribbon offset edges around the chained spring nodes
    const leftX = new Float32Array(NODE_COUNT);
    const leftY = new Float32Array(NODE_COUNT);
    const rightX = new Float32Array(NODE_COUNT);
    const rightY = new Float32Array(NODE_COUNT);

    // Peak width responds organically to cursor speed (razor-fine when slow, expressive when swept)
    const maxW = Math.min(7.2, 2.2 + speedSm * 0.14) * alpha;

    for (let i = 0; i < NODE_COUNT; i++) {
      const prev = nodes[Math.max(0, i - 1)];
      const next = nodes[Math.min(NODE_COUNT - 1, i + 1)];
      let dx = next.x - prev.x;
      let dy = next.y - prev.y;
      const len = Math.hypot(dx, dy) || 1;
      // Unit normal perpendicular to motion vector
      const nx = -dy / len;
      const ny = dx / len;

      // Taper profile: sleek teardrop head (i=0) swelling gently at i~3, dissolving to 0 at tail
      const t = i / (NODE_COUNT - 1);
      const profile = Math.pow(1 - t, 1.38) * Math.min(1, t * 8.5 + 0.36);
      const half = Math.max(0, maxW * profile);

      leftX[i] = nodes[i].x + nx * half;
      leftY[i] = nodes[i].y + ny * half;
      rightX[i] = nodes[i].x - nx * half;
      rightY[i] = nodes[i].y - ny * half;
    }

    // Check total arc span so resting dots never paint a blob
    const head = nodes[0];
    const tail = nodes[NODE_COUNT - 1];
    const span = Math.hypot(head.x - tail.x, head.y - tail.y);
    if (span < 2.2) return;

    const grad = ctx.createLinearGradient(head.x, head.y, tail.x, tail.y);
    grad.addColorStop(0, `rgba(${baseR},${baseG},${baseB},${(0.88 * alpha).toFixed(3)})`);
    grad.addColorStop(0.28, `rgba(${baseR},${baseG},${baseB},${(0.62 * alpha).toFixed(3)})`);
    grad.addColorStop(0.72, `rgba(${baseR},${baseG},${baseB},${(0.18 * alpha).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${baseR},${baseG},${baseB},0)`);

    ctx.beginPath();
    ctx.moveTo(leftX[0], leftY[0]);
    for (let i = 1; i < NODE_COUNT - 1; i++) {
      const mx = (leftX[i] + leftX[i + 1]) * 0.5;
      const my = (leftY[i] + leftY[i + 1]) * 0.5;
      ctx.quadraticCurveTo(leftX[i], leftY[i], mx, my);
    }
    ctx.lineTo(tail.x, tail.y);
    for (let i = NODE_COUNT - 2; i >= 1; i--) {
      const mx = (rightX[i] + rightX[i - 1]) * 0.5;
      const my = (rightY[i] + rightY[i - 1]) * 0.5;
      ctx.quadraticCurveTo(rightX[i], rightY[i], mx, my);
    }
    ctx.quadraticCurveTo(rightX[0], rightY[0], leftX[0], leftY[0]);
    ctx.closePath();

    ctx.fillStyle = grad;
    ctx.fill();

    // Subtle crisp leading-edge highlight streak (NOT a hollow ring circle!)
    if (span > 12) {
      ctx.beginPath();
      ctx.moveTo(head.x, head.y);
      ctx.quadraticCurveTo(nodes[2].x, nodes[2].y, nodes[4].x, nodes[4].y);
      ctx.strokeStyle = isLight
        ? `rgba(255,255,255,${(0.45 * alpha).toFixed(3)})`
        : `rgba(255,220,214,${(0.58 * alpha).toFixed(3)})`;
      ctx.lineWidth = Math.max(0.9, Math.min(1.8, maxW * 0.24));
      ctx.lineCap = "round";
      ctx.stroke();
    }
  }

  let prevT = performance.now();
  function frame(now) {
    const dt = Math.min(40, Math.max(4, now - prevT)) / 16.667;
    prevT = now;

    ctx.clearRect(0, 0, vw, vh);

    if (initialized) {
      // Smooth spring-lag head + cascading node chain
      const headLerp = 1 - Math.pow(1 - 0.42, dt);
      const nx0 = nodes[0].x + (targetX - nodes[0].x) * headLerp;
      const ny0 = nodes[0].y + (targetY - nodes[0].y) * headLerp;
      const rawSpeed = Math.hypot(nx0 - nodes[0].x, ny0 - nodes[0].y) / Math.max(0.4, dt);
      speedSm += (rawSpeed - speedSm) * 0.22;
      nodes[0].x = nx0;
      nodes[0].y = ny0;

      const chainLerp = 1 - Math.pow(1 - 0.46, dt);
      for (let i = 1; i < NODE_COUNT; i++) {
        nodes[i].x += (nodes[i - 1].x - nodes[i].x) * chainLerp;
        nodes[i].y += (nodes[i - 1].y - nodes[i].y) * chainLerp;
      }

      const idleMs = now - lastMoveAt;
      const idleFade = idleMs < 110 ? 1 : Math.max(0, 1 - (idleMs - 110) / 360);
      const cardTarget = hoveringCard ? 0.12 : 1;
      suppressAlpha += (cardTarget - suppressAlpha) * 0.18;

      const portalOpen = document.documentElement.classList.contains("wt-under");
      const alpha = portalOpen ? 0 : idleFade * suppressAlpha;
      const isLight = document.documentElement.classList.contains("theme-light");
      drawRibbon(alpha, isLight);
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
